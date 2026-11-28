import { NextRequest, NextResponse } from "next/server";
import { contactFormSchema } from "@/lib/schema";
import { checkRateLimit } from "@/lib/rateLimit";
import { sendContactEmail } from "@/lib/email";

export async function POST(req: NextRequest) {
  try {
    // 1. Get client IP from headers
    const forwardedFor = req.headers.get("x-forwarded-for");
    const realIp = req.headers.get("x-real-ip");
    const clientIp = forwardedFor
      ? forwardedFor.split(",")[0].trim()
      : realIp || "127.0.0.1";

    // 2. Rate limiting check
    const rateLimit = await checkRateLimit(clientIp);
    if (!rateLimit.success) {
      return NextResponse.json(
        {
          ok: false,
          error: "Too many messages sent. Please wait a few minutes before trying again.",
        },
        {
          status: 429,
          headers: {
            "Retry-After": Math.ceil((rateLimit.reset - Date.now()) / 1000).toString(),
          },
        }
      );
    }

    // 3. Parse and validate JSON body
    const body = await req.json();
    const parseResult = contactFormSchema.safeParse(body);

    if (!parseResult.success) {
      const firstError = parseResult.error.errors[0]?.message || "Invalid input data.";
      return NextResponse.json(
        {
          ok: false,
          error: firstError,
        },
        { status: 400 }
      );
    }

    const { name, email, message, website_hp } = parseResult.data;

    // 4. Honeypot check (silently drop bot submissions)
    if (website_hp && website_hp.length > 0) {
      return NextResponse.json(
        {
          ok: true,
          message: "Message received.",
        },
        { status: 200 }
      );
    }

    // 5. Send email via service
    const emailResult = await sendContactEmail({ name, email, message });

    if (!emailResult.success) {
      return NextResponse.json(
        {
          ok: false,
          error: "Unable to send your message at this time. Please try emailing directly.",
        },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        message: "Your message has been sent successfully! Thank you for reaching out.",
      },
      { status: 200 }
    );
  } catch (err) {
    console.error("API /api/contact error:", err);
    return NextResponse.json(
      {
        ok: false,
        error: "An unexpected error occurred. Please try again later.",
      },
      { status: 500 }
    );
  }
}

