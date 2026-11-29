import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { checkRateLimit } from "@/lib/rateLimit";
import {
  buildPortfolioSystemPrompt,
  getLocalFallbackReply,
} from "@/lib/chatContext";

const chatMessageSchema = z.object({
  role: z.enum(["user", "assistant"]),
  content: z.string().trim().min(1).max(2000),
});

const chatRequestSchema = z.object({
  messages: z.array(chatMessageSchema).min(1).max(16),
});

interface GeminiCandidatePart {
  text?: string;
}

interface GeminiResponse {
  candidates?: Array<{
    content?: {
      parts?: GeminiCandidatePart[];
    };
  }>;
}

export async function POST(req: NextRequest) {
  try {
    // 1. Identify client IP for rate limiting
    const forwardedFor = req.headers.get("x-forwarded-for");
    const realIp = req.headers.get("x-real-ip");
    const clientIp = forwardedFor
      ? forwardedFor.split(",")[0].trim()
      : realIp || "127.0.0.1";

    // 2. Enforce separate chat rate limit (15 messages per 10 minutes per IP)
    const rateLimit = await checkRateLimit(clientIp, {
      prefix: "chat",
      maxRequests: 15,
      windowMs: 10 * 60 * 1000,
    });

    if (!rateLimit.success) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Terlalu banyak pesan dalam waktu singkat. Tunggu beberapa menit atau hubungi saya langsung lewat Email / LinkedIn.",
        },
        {
          status: 429,
          headers: {
            "Retry-After": Math.ceil(
              Math.max(1000, rateLimit.reset - Date.now()) / 1000
            ).toString(),
          },
        }
      );
    }

    // 3. Validate payload
    const body = await req.json();
    const parsed = chatRequestSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error: "Format pesan tidak valid. Pastikan pertanyaan tidak kosong.",
        },
        { status: 400 }
      );
    }

    // Keep only the last 10 turns to stay token-efficient on free tier
    const recentMessages = parsed.data.messages.slice(-10);
    const latestMessage = recentMessages[recentMessages.length - 1];

    if (!latestMessage || latestMessage.role !== "user") {
      return NextResponse.json(
        { ok: false, error: "Pesan terakhir harus berasal dari pengguna." },
        { status: 400 }
      );
    }

    if (latestMessage.content.length > 500) {
      return NextResponse.json(
        {
          ok: false,
          error: "Pesan terlalu panjang (maksimal 500 karakter).",
        },
        { status: 400 }
      );
    }

    // 4. Call Google Gemini REST API if GEMINI_API_KEY is configured
    const apiKey = process.env.GEMINI_API_KEY?.trim();
    const model = process.env.GEMINI_MODEL?.trim() || "gemini-2.5-flash";

    if (!apiKey) {
      return NextResponse.json({
        ok: true,
        reply: getLocalFallbackReply(latestMessage.content),
        mode: "fallback",
      });
    }

    try {
      const geminiContents = recentMessages.map((msg) => ({
        role: msg.role === "assistant" ? "model" : "user",
        parts: [{ text: msg.content }],
      }));

      const geminiRes = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-goog-api-key": apiKey,
          },
          body: JSON.stringify({
            system_instruction: {
              parts: [{ text: buildPortfolioSystemPrompt() }],
            },
            contents: geminiContents,
            generationConfig: {
              temperature: 0.4,
              maxOutputTokens: 600,
            },
          }),
          signal: AbortSignal.timeout(15000),
        }
      );

      if (!geminiRes.ok) {
        const errText = await geminiRes.text().catch(() => "");
        console.warn(
          `Gemini API returned ${geminiRes.status}: ${errText.slice(0, 200)}`
        );
        return NextResponse.json({
          ok: true,
          reply: getLocalFallbackReply(latestMessage.content),
          mode: "fallback",
        });
      }

      const data = (await geminiRes.json()) as GeminiResponse;
      const replyText = data.candidates?.[0]?.content?.parts
        ?.map((p) => p.text || "")
        .join("")
        .trim();

      if (!replyText) {
        return NextResponse.json({
          ok: true,
          reply: getLocalFallbackReply(latestMessage.content),
          mode: "fallback",
        });
      }

      return NextResponse.json({
        ok: true,
        reply: replyText,
        mode: "gemini",
      });
    } catch (err) {
      console.warn("Gemini API request failed, using local fallback:", err);
      return NextResponse.json({
        ok: true,
        reply: getLocalFallbackReply(latestMessage.content),
        mode: "fallback",
      });
    }
  } catch (err) {
    console.error("API /api/chat error:", err);
    return NextResponse.json(
      {
        ok: false,
        error: "Terjadi kesalahan saat memproses pesan. Silakan coba lagi.",
      },
      { status: 500 }
    );
  }
}
