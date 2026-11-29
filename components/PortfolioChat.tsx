"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Profile } from "@/content/portfolio";
import { GithubIcon, LinkedinIcon } from "./ui/Icons";
import {
  ArrowUp,
  FileText,
  Mail,
  RotateCcw,
  Sparkles,
  AlertCircle,
} from "lucide-react";

export interface PortfolioChatProps {
  profile: Profile;
}

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
}

const MAX_INPUT_LENGTH = 500;

const SUGGESTED_PROMPTS = [
  "Ringkas profil & tech stack utama kamu",
  "Ceritakan proyek TanyaKito & arsitektur AI-nya",
  "Apa pengalaman kerja, pelatihan & pendidikan kamu?",
  "How can I contact you or download your CV?",
] as const;

function getInitialGreeting(name: string): ChatMessage {
  return {
    id: "welcome",
    role: "assistant",
    content: `Halo! Saya **${name}** (versi asisten AI interaktif).\n\nTanyakan apa saja seputar pengalaman, proyek, tech stack, pendidikan, atau CV saya — dalam **Bahasa Indonesia** maupun **English**.`,
  };
}

// Lightweight safe inline renderer for **bold**, *italic*, `code`, and URLs (zero dangerouslySetInnerHTML)
function renderInlineFormatting(text: string): React.ReactNode[] {
  const tokenRegex =
    /(\*\*[^*]+\*\*|`[^`]+`|\*[^*\n]+\*|https?:\/\/[^\s)]+)/g;
  const parts = text.split(tokenRegex);

  return parts.map((part, idx) => {
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return (
        <strong key={idx} className="font-semibold text-white">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("`") && part.endsWith("`") && part.length > 2) {
      return (
        <code
          key={idx}
          className="font-mono text-[12.5px] bg-white/[0.08] text-zinc-100 px-1.5 py-0.5 rounded"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    if (part.startsWith("*") && part.endsWith("*") && part.length > 2) {
      return (
        <em key={idx} className="italic text-zinc-200">
          {part.slice(1, -1)}
        </em>
      );
    }
    if (/^https?:\/\//.test(part)) {
      const cleaned = part.replace(/[.,;!?]+$/, "");
      const trailing = part.slice(cleaned.length);
      return (
        <React.Fragment key={idx}>
          <a
            href={cleaned}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sky-400 underline underline-offset-2 hover:text-sky-300 break-all"
          >
            {cleaned}
          </a>
          {trailing}
        </React.Fragment>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

function FormattedMessage({ content }: { content: string }) {
  const lines = content.split("\n");
  const blocks: React.ReactNode[] = [];
  let currentList: string[] = [];

  const flushList = (keyPrefix: string) => {
    if (currentList.length === 0) return;
    blocks.push(
      <ul
        key={`${keyPrefix}-list`}
        className="space-y-1.5 pl-4 list-disc list-outside marker:text-zinc-500"
      >
        {currentList.map((item, i) => (
          <li key={i}>{renderInlineFormatting(item)}</li>
        ))}
      </ul>
    );
    currentList = [];
  };

  lines.forEach((rawLine, idx) => {
    const line = rawLine.trim();
    if (!line) {
      flushList(`empty-${idx}`);
      return;
    }

    if (/^[-•*]\s+/.test(line)) {
      currentList.push(line.replace(/^[-•*]\s+/, ""));
    } else {
      flushList(`p-${idx}`);
      blocks.push(
        <p key={`p-${idx}`} className="leading-[1.65]">
          {renderInlineFormatting(line)}
        </p>
      );
    }
  });

  flushList("end");

  return <div className="space-y-2">{blocks}</div>;
}

export function PortfolioChat({ profile }: PortfolioChatProps) {
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    getInitialGreeting(profile.name),
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLTextAreaElement | null>(null);

  const hasUserSpoken = messages.some((m) => m.role === "user");

  useEffect(() => {
    const el = scrollContainerRef.current;
    if (el) {
      el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
    }
  }, [messages, isLoading]);

  const sendMessage = async (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed || isLoading) return;

    const clipped = trimmed.slice(0, MAX_INPUT_LENGTH);
    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      content: clipped,
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput("");
    setErrorMsg(null);
    setIsLoading(true);

    try {
      // Exclude the static welcome message when sending history to API
      const apiMessages = nextHistory
        .filter((m) => m.id !== "welcome")
        .slice(-10)
        .map(({ role, content }) => ({ role, content }));

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: apiMessages }),
      });

      const data = await res.json();

      if (!res.ok || !data.ok) {
        setErrorMsg(
          data.error ||
            "Maaf, pesan belum bisa diproses saat ini. Silakan coba lagi."
        );
        return;
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `assistant-${Date.now()}`,
          role: "assistant",
          content: data.reply,
        },
      ]);
    } catch {
      setErrorMsg(
        "Koneksi terputus. Silakan coba lagi atau hubungi saya langsung lewat Email."
      );
    } finally {
      setIsLoading(false);
      inputRef.current?.focus();
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  };

  const handleReset = () => {
    if (isLoading) return;
    setMessages([getInitialGreeting(profile.name)]);
    setErrorMsg(null);
    setInput("");
    inputRef.current?.focus();
  };

  return (
    <section
      id="chat"
      className="bg-[#0a0a0a] flex flex-col"
      data-purpose="portfolio-ai-chat"
    >
      {/* Top Chat Header */}
      <div className="px-5 sm:px-6 py-4 border-b border-white/[0.08] flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="relative w-10 h-10 rounded-full overflow-hidden ring-1 ring-white/15 bg-zinc-900 shrink-0">
            <Image
              src={profile.avatar}
              alt={profile.name}
              width={80}
              height={80}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h1 className="text-[16.5px] font-semibold text-white truncate">
                Ask Alif
              </h1>
              <span
                data-preserve-color="true"
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-[11px] font-mono text-emerald-400 shrink-0"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                AI Online
              </span>
            </div>
            <p className="text-[12.5px] text-zinc-400 truncate">
              Portfolio &amp; CV Assistant · Indonesian &amp; English
            </p>
          </div>
        </div>

        {hasUserSpoken && (
          <button
            type="button"
            onClick={handleReset}
            disabled={isLoading}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.09] border border-white/[0.1] text-[12.5px] font-medium text-zinc-300 hover:text-white transition-colors cursor-pointer disabled:opacity-50 shrink-0"
            title="Reset conversation"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Reset</span>
          </button>
        )}
      </div>

      {/* Chat Thread Area */}
      <div
        ref={scrollContainerRef}
        className="px-5 sm:px-6 py-5 space-y-4 min-h-[340px] max-h-[520px] overflow-y-auto"
        aria-live="polite"
      >
        {messages.map((msg) => {
          const isUser = msg.role === "user";
          return (
            <div
              key={msg.id}
              className={`flex gap-3 ${isUser ? "justify-end" : "justify-start"}`}
            >
              {!isUser && (
                <div className="w-7 h-7 rounded-full overflow-hidden ring-1 ring-white/15 bg-zinc-900 shrink-0 mt-0.5">
                  <Image
                    src={profile.avatar}
                    alt={profile.name}
                    width={56}
                    height={56}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              <div
                className={`max-w-[85%] sm:max-w-[80%] rounded-2xl px-4 py-3 text-[14.5px] ${
                  isUser
                    ? "bg-zinc-100 text-zinc-950 font-medium rounded-br-sm"
                    : "bg-white/[0.04] border border-white/[0.08] text-zinc-300 rounded-bl-sm"
                }`}
              >
                {isUser ? (
                  <p className="whitespace-pre-wrap leading-relaxed">
                    {msg.content}
                  </p>
                ) : (
                  <FormattedMessage content={msg.content} />
                )}
              </div>
            </div>
          );
        })}

        {/* Typing indicator */}
        {isLoading && (
          <div className="flex gap-3 justify-start">
            <div className="w-7 h-7 rounded-full overflow-hidden ring-1 ring-white/15 bg-zinc-900 shrink-0 mt-0.5">
              <Image
                src={profile.avatar}
                alt={profile.name}
                width={56}
                height={56}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="rounded-2xl rounded-bl-sm bg-white/[0.04] border border-white/[0.08] px-4 py-3.5 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-zinc-400 animate-bounce [animation-delay:-0.3s]" />
              <span className="w-1.5 h-1.5 rounded-full bg-zinc-400 animate-bounce [animation-delay:-0.15s]" />
              <span className="w-1.5 h-1.5 rounded-full bg-zinc-400 animate-bounce" />
            </div>
          </div>
        )}

        {/* Suggested Prompts shown before the visitor types */}
        {!hasUserSpoken && !isLoading && (
          <div className="pt-2">
            <div className="flex items-center gap-1.5 text-[11.5px] font-mono uppercase tracking-wider text-zinc-500 mb-2.5">
              <Sparkles className="w-3.5 h-3.5 text-zinc-400" />
              <span>Suggested questions</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {SUGGESTED_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => sendMessage(prompt)}
                  className="text-left px-3.5 py-2.5 rounded-xl bg-white/[0.03] hover:bg-white/[0.07] border border-white/[0.08] hover:border-white/[0.18] text-[13px] text-zinc-300 hover:text-white transition-all cursor-pointer leading-snug"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Inline Error Alert */}
        {errorMsg && (
          <div
            role="alert"
            className="flex items-start gap-2 rounded-xl bg-rose-500/10 border border-rose-500/25 px-3.5 py-2.5 text-[13px] text-rose-300"
          >
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{errorMsg}</span>
          </div>
        )}
      </div>

      {/* Chat Composer Input */}
      <form
        onSubmit={handleSubmit}
        className="px-5 sm:px-6 py-4 border-t border-white/[0.08] bg-[#0a0a0a]"
      >
        <div className="flex items-end gap-2 rounded-2xl bg-white/[0.04] border border-white/[0.1] focus-within:border-white/30 px-3.5 py-2.5 transition-colors">
          <textarea
            ref={inputRef}
            rows={1}
            value={input}
            maxLength={MAX_INPUT_LENGTH}
            disabled={isLoading}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Tanyakan soal pengalaman, proyek, tech stack, atau CV saya..."
            aria-label="Tanyakan tentang portofolio atau CV Muhammad Alif Ramadhani"
            className="flex-1 bg-transparent text-[14.5px] text-zinc-100 placeholder-zinc-500 focus:outline-none resize-none max-h-28 leading-relaxed disabled:opacity-50"
          />

          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            aria-label="Kirim pesan"
            className="w-8 h-8 rounded-full bg-zinc-100 hover:bg-white disabled:bg-white/[0.08] text-zinc-950 disabled:text-zinc-500 flex items-center justify-center transition-colors shrink-0 cursor-pointer disabled:cursor-not-allowed"
          >
            <ArrowUp className="w-4 h-4" strokeWidth={2.5} />
          </button>
        </div>

        <div className="mt-2 flex items-center justify-between text-[11.5px] text-zinc-500">
          <span>Tekan Enter untuk kirim · khusus topik portofolio &amp; CV</span>
          <span className="font-mono">
            {input.length}/{MAX_INPUT_LENGTH}
          </span>
        </div>
      </form>

      {/* Direct Quick Contact & Download CV Strip */}
      <div className="px-5 sm:px-6 py-3.5 bg-[#060607] border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-3 text-[12.5px] text-zinc-400">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <a
            href={`mailto:${profile.email}`}
            className="hover:text-white inline-flex items-center gap-1.5 transition-colors"
          >
            <Mail className="w-3.5 h-3.5" />
            <span>{profile.email}</span>
          </a>
          {profile.linkedin && (
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white inline-flex items-center gap-1.5 transition-colors"
            >
              <LinkedinIcon className="w-3.5 h-3.5" />
              <span>LinkedIn</span>
            </a>
          )}
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white inline-flex items-center gap-1.5 transition-colors"
          >
            <GithubIcon className="w-3.5 h-3.5" />
            <span>GitHub</span>
          </a>
        </div>

        {profile.cvUrl && (
          <a
            href={profile.cvUrl}
            download
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white/[0.05] hover:bg-white/[0.11] border border-white/[0.1] text-zinc-200 hover:text-white text-[12px] font-medium transition-colors"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Download CV</span>
          </a>
        )}
      </div>
    </section>
  );
}
