"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Profile } from "@/content/portfolio";
import { useChat } from "./ChatProvider";
import {
  AlertCircle,
  ArrowUp,
  Check,
  Copy,
  FileText,
  Mail,
  MessageCircle,
  RotateCcw,
  X,
} from "lucide-react";

const MAX_INPUT_LENGTH = 500;

const SUGGESTED_PROMPTS = [
  "What are you working on right now?",
  "Which project are you most proud of?",
  "What's your tech stack?",
] as const;

// Lightweight safe inline renderer for **bold**, *italic*, `code`, and URLs
function renderInlineFormatting(text: string): React.ReactNode[] {
  const tokenRegex = /(\*\*[^*]+\*\*|`[^`]+`|\*[^*\n]+\*|https?:\/\/[^\s)]+)/g;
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
          className="font-mono text-[12px] bg-white/[0.08] text-zinc-100 px-1.5 py-0.5 rounded"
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

function FormattedReply({ content }: { content: string }) {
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
        <p key={`p-${idx}`} className="leading-[1.68]">
          {renderInlineFormatting(line)}
        </p>
      );
    }
  });

  flushList("end");

  return <div className="space-y-2">{blocks}</div>;
}

export interface ChatSidePanelProps {
  profile: Profile;
}

interface ChatSilkThread {
  yRatio: number;
  amp1: number;
  amp2: number;
  freq1: number;
  freq2: number;
  speed1: number;
  speed2: number;
  phase1: number;
  phase2: number;
  color: string;
  nodeColor: string;
  lineWidth: number;
  beads: Array<{
    offset: number;
    speed: number;
    direction: 1 | -1;
    radius: number;
    hollow: boolean;
  }>;
}

const CHAT_SILK_THREADS: ChatSilkThread[] = [
  {
    yRatio: 0.24,
    amp1: 22,
    amp2: 10,
    freq1: 0.0085,
    freq2: 0.019,
    speed1: 0.00045,
    speed2: 0.00068,
    phase1: 0.3,
    phase2: 1.6,
    color: "rgba(226, 232, 240, 0.16)",
    nodeColor: "rgba(248, 250, 252, 0.3)",
    lineWidth: 1.0,
    beads: [
      { offset: 0.15, speed: 0.000045, direction: 1, radius: 1.3, hollow: false },
      { offset: 0.72, speed: 0.000032, direction: -1, radius: 1.8, hollow: true },
    ],
  },
  {
    yRatio: 0.38,
    amp1: 28,
    amp2: 13,
    freq1: 0.0072,
    freq2: 0.0165,
    speed1: 0.00038,
    speed2: 0.00055,
    phase1: 2.0,
    phase2: 0.5,
    color: "rgba(186, 230, 253, 0.15)",
    nodeColor: "rgba(186, 230, 253, 0.32)",
    lineWidth: 1.1,
    beads: [
      { offset: 0.32, speed: 0.000052, direction: 1, radius: 1.4, hollow: false },
      { offset: 0.84, speed: 0.000036, direction: -1, radius: 1.7, hollow: true },
    ],
  },
  {
    yRatio: 0.52,
    amp1: 24,
    amp2: 14,
    freq1: 0.0094,
    freq2: 0.021,
    speed1: 0.0005,
    speed2: 0.00074,
    phase1: 3.9,
    phase2: 2.4,
    color: "rgba(216, 180, 254, 0.14)",
    nodeColor: "rgba(233, 213, 255, 0.28)",
    lineWidth: 0.95,
    beads: [
      { offset: 0.48, speed: 0.000042, direction: -1, radius: 1.3, hollow: false },
      { offset: 0.12, speed: 0.00003, direction: 1, radius: 1.8, hollow: true },
    ],
  },
  {
    yRatio: 0.67,
    amp1: 26,
    amp2: 11,
    freq1: 0.0078,
    freq2: 0.0175,
    speed1: 0.0004,
    speed2: 0.0006,
    phase1: 1.1,
    phase2: 3.7,
    color: "rgba(226, 232, 240, 0.13)",
    nodeColor: "rgba(241, 245, 249, 0.26)",
    lineWidth: 1.0,
    beads: [
      { offset: 0.64, speed: 0.000038, direction: 1, radius: 1.2, hollow: false },
    ],
  },
];

function getChatThreadY(
  thread: ChatSilkThread,
  x: number,
  height: number,
  t: number
): number {
  return (
    height * thread.yRatio +
    Math.sin(x * thread.freq1 + t * thread.speed1 + thread.phase1) *
      thread.amp1 +
    Math.sin(x * thread.freq2 - t * thread.speed2 + thread.phase2) * thread.amp2
  );
}

function ChatThreadsCanvas({ active }: { active: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = 0;
    let height = 0;
    let animationId = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (time: number) => {
      ctx.clearRect(0, 0, width, height);
      if (width <= 0 || height <= 0) return;

      const t = prefersReducedMotion ? 0 : time;
      const step = Math.max(8, Math.floor(width / 48));

      for (let i = 0; i < CHAT_SILK_THREADS.length; i++) {
        const thread = CHAT_SILK_THREADS[i];
        const grad = ctx.createLinearGradient(0, 0, width, 0);
        grad.addColorStop(0, "rgba(255, 255, 255, 0)");
        grad.addColorStop(0.14, thread.color);
        grad.addColorStop(0.5, thread.color);
        grad.addColorStop(0.86, thread.color);
        grad.addColorStop(1, "rgba(255, 255, 255, 0)");

        ctx.strokeStyle = grad;
        ctx.lineWidth = thread.lineWidth;
        ctx.beginPath();
        for (let x = -8; x <= width + 8; x += step) {
          const y = getChatThreadY(thread, x, height, t);
          if (x === -8) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }
        ctx.stroke();

        for (let b = 0; b < thread.beads.length; b++) {
          const bead = thread.beads[b];
          const rawPos = bead.offset + t * bead.speed * bead.direction;
          const normPos = ((rawPos % 1) + 1) % 1;
          const bx = normPos * width;
          const by = getChatThreadY(thread, bx, height, t);

          const halo = ctx.createRadialGradient(
            bx,
            by,
            0,
            bx,
            by,
            bead.radius * 2.2
          );
          halo.addColorStop(0, "rgba(255, 255, 255, 0.12)");
          halo.addColorStop(1, "rgba(255, 255, 255, 0)");
          ctx.fillStyle = halo;
          ctx.beginPath();
          ctx.arc(bx, by, bead.radius * 2.2, 0, Math.PI * 2);
          ctx.fill();

          if (bead.hollow) {
            ctx.strokeStyle = thread.nodeColor;
            ctx.lineWidth = 0.75;
            ctx.beginPath();
            ctx.arc(bx, by, bead.radius, 0, Math.PI * 2);
            ctx.stroke();
          } else {
            ctx.fillStyle = thread.nodeColor;
            ctx.beginPath();
            ctx.arc(bx, by, bead.radius, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
    };

    resize();

    if (prefersReducedMotion) {
      draw(0);
    } else {
      const loop = (time: number) => {
        if (!document.hidden) {
          draw(time);
        }
        animationId = window.requestAnimationFrame(loop);
      };
      animationId = window.requestAnimationFrame(loop);
    }

    window.addEventListener("resize", resize);
    return () => {
      window.removeEventListener("resize", resize);
      if (animationId) window.cancelAnimationFrame(animationId);
    };
  }, [active]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0"
    />
  );
}

export function ChatSidePanel({ profile }: ChatSidePanelProps) {
  const {
    isOpen,
    closeChat,
    messages,
    setMessages,
    isLoading,
    setIsLoading,
    errorMsg,
    setErrorMsg,
    resetChat,
  } = useChat();

  const [input, setInput] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLTextAreaElement | null>(null);

  const hasConversation = messages.length > 0;

  // Focus input gently when drawer opens
  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => {
        inputRef.current?.focus();
      }, 220);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  // Auto-scroll to bottom on new messages
  useEffect(() => {
    const el = scrollRef.current;
    if (el) {
      el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
    }
  }, [messages, isLoading]);

  // Auto-resize textarea cleanly up to 120px (ChatGPT/Gemini feel)
  const adjustTextareaHeight = () => {
    const el = inputRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 120)}px`;
  };

  const sendMessage = async (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed || isLoading) return;

    const clipped = trimmed.slice(0, MAX_INPUT_LENGTH);
    const userMsg = {
      id: `user-${Date.now()}`,
      role: "user" as const,
      content: clipped,
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput("");
    if (inputRef.current) {
      inputRef.current.style.height = "auto";
    }
    setErrorMsg(null);
    setIsLoading(true);

    try {
      const apiMessages = nextHistory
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
        "Koneksi terputus. Silakan coba lagi atau hubungi saya lewat Email."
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

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1600);
    } catch {
      // ignore
    }
  };

  return (
    <>
      {/* Small-screen backdrop only when viewport has no dedicated right empty margin (< xl) */}
      <div
        onClick={closeChat}
        aria-hidden="true"
        className={`fixed inset-0 z-40 bg-black/60 backdrop-blur-[2px] xl:hidden transition-opacity duration-300 ${
          isOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      />

      {/* Persistent Docked Right-Side LLM Chat Sidebar — occupies the exact right empty space on desktop */}
      <aside
        aria-label="Portfolio AI Chat"
        aria-hidden={!isOpen}
        className={`fixed top-0 right-0 bottom-0 z-50 w-full sm:w-[370px] xl:w-[calc((100vw-680px)/2)] bg-[#09090b]/75 backdrop-blur-md xl:bg-[#09090b]/10 xl:backdrop-blur-[1px] border-l border-white/[0.08] flex flex-col overflow-hidden shadow-[-16px_0_48px_rgba(0,0,0,0.55)] xl:shadow-none transition-transform duration-300 ease-out ${
          isOpen ? "translate-x-0" : "translate-x-full pointer-events-none"
        }`}
      >
        {/* Flowing silk wave threads ("tali-tali") scoped exclusively to the Chat panel */}
        <ChatThreadsCanvas active={isOpen} />

        {/* Ultra-minimal Top Right Utility Icons (matching zickrian.dev) */}
        <div className="relative z-10 px-4 py-3 flex items-center justify-end gap-1 shrink-0">
          {profile.cvUrl && (
            <a
              href={profile.cvUrl}
              download
              title="Download CV (PDF)"
              aria-label="Download CV"
              className="w-7 h-7 rounded-md flex items-center justify-center text-zinc-500 hover:text-zinc-100 hover:bg-white/[0.07] transition-colors"
            >
              <FileText className="w-[15px] h-[15px]" />
            </a>
          )}
          <a
            href={`mailto:${profile.email}`}
            title={`Email ${profile.email}`}
            aria-label="Send Email"
            className="w-7 h-7 rounded-md flex items-center justify-center text-zinc-500 hover:text-zinc-100 hover:bg-white/[0.07] transition-colors"
          >
            <Mail className="w-[15px] h-[15px]" />
          </a>
          <button
            type="button"
            onClick={resetChat}
            disabled={isLoading || !hasConversation}
            title="New chat"
            aria-label="Reset conversation"
            className="w-7 h-7 rounded-md flex items-center justify-center text-zinc-500 hover:text-zinc-100 hover:bg-white/[0.07] disabled:opacity-30 transition-colors cursor-pointer disabled:cursor-default"
          >
            <RotateCcw className="w-[15px] h-[15px]" />
          </button>
          <button
            type="button"
            onClick={closeChat}
            title="Close chat (Esc)"
            aria-label="Close chat panel"
            className="w-7 h-7 rounded-md flex items-center justify-center text-zinc-500 hover:text-zinc-100 hover:bg-white/[0.07] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Main Scrollable Thread Area */}
        <div
          ref={scrollRef}
          className="relative flex-1 overflow-y-auto px-4 py-4 flex flex-col"
          aria-live="polite"
        >
          {!hasConversation ? (
            /* Clean empty space + bottom-aligned subtle prompt suggestions (exact zickrian.dev layout) */
            <div className="flex-1 flex flex-col justify-end pb-1">
              <div className="space-y-1">
                {SUGGESTED_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => sendMessage(prompt)}
                    className="w-full text-left px-2 py-2 rounded-lg text-[13.5px] text-zinc-400 hover:text-zinc-100 hover:bg-white/[0.04] transition-colors cursor-pointer"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            /* Active LLM Conversation Stream (ChatGPT / Gemini clean layout) */
            <div className="space-y-5 pb-2">
              {messages.map((msg) => {
                const isUser = msg.role === "user";
                return isUser ? (
                  <div key={msg.id} className="flex justify-end">
                    <div className="max-w-[85%] rounded-2xl rounded-br-sm bg-white/[0.1] border border-white/[0.08] px-3.5 py-2.5 text-[14px] text-zinc-100 leading-relaxed whitespace-pre-wrap">
                      {msg.content}
                    </div>
                  </div>
                ) : (
                  <div key={msg.id} className="group flex items-start gap-2.5">
                    <div className="w-6 h-6 rounded-full overflow-hidden ring-1 ring-white/15 bg-zinc-900 shrink-0 mt-0.5">
                      <Image
                        src={profile.avatar}
                        alt={profile.name}
                        width={48}
                        height={48}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-[14px] text-zinc-300">
                        <FormattedReply content={msg.content} />
                      </div>
                      <div className="mt-1.5 flex items-center gap-2 opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity">
                        <button
                          type="button"
                          onClick={() => handleCopy(msg.id, msg.content)}
                          className="inline-flex items-center gap-1 text-[11px] text-zinc-500 hover:text-zinc-200 transition-colors cursor-pointer"
                          aria-label="Copy response"
                        >
                          {copiedId === msg.id ? (
                            <>
                              <Check
                                data-preserve-color="true"
                                className="w-3 h-3 text-emerald-400"
                              />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3 h-3" />
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* LLM Thinking Indicator */}
              {isLoading && (
                <div className="flex items-start gap-2.5">
                  <div className="w-6 h-6 rounded-full overflow-hidden ring-1 ring-white/15 bg-zinc-900 shrink-0 mt-0.5">
                    <Image
                      src={profile.avatar}
                      alt={profile.name}
                      width={48}
                      height={48}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex items-center gap-1.5 pt-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-zinc-400 animate-bounce [animation-delay:-0.3s]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-zinc-400 animate-bounce [animation-delay:-0.15s]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-zinc-400 animate-bounce" />
                  </div>
                </div>
              )}

              {/* Inline Error Notice */}
              {errorMsg && (
                <div
                  role="alert"
                  className="flex items-start gap-2 rounded-xl bg-rose-500/10 border border-rose-500/25 px-3 py-2.5 text-[12.5px] text-rose-300"
                >
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{errorMsg}</span>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Bottom Floating LLM Composer with Subtle Halftone Dot Glow (matches screenshot) */}
        <div className="relative px-3.5 pb-4 pt-2 shrink-0">
          {/* Subtle monochrome dot-matrix radial glow behind composer */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-32 opacity-35"
            style={{
              backgroundImage:
                "radial-gradient(rgba(255,255,255,0.22) 1px, transparent 1px)",
              backgroundSize: "8px 8px",
              maskImage:
                "radial-gradient(ellipse 85% 90% at 50% 100%, black 20%, transparent 75%)",
              WebkitMaskImage:
                "radial-gradient(ellipse 85% 90% at 50% 100%, black 20%, transparent 75%)",
            }}
          />

          <form
            onSubmit={handleSubmit}
            className="relative z-10 rounded-2xl bg-[#0d0d10]/40 backdrop-blur-sm border border-white/[0.14] focus-within:border-white/30 px-3.5 pt-3 pb-2.5 shadow-[0_12px_36px_rgba(0,0,0,0.35)] transition-colors"
          >
            <textarea
              ref={inputRef}
              rows={1}
              value={input}
              maxLength={MAX_INPUT_LENGTH}
              disabled={isLoading}
              onChange={(e) => {
                setInput(e.target.value);
                adjustTextareaHeight();
              }}
              onKeyDown={handleKeyDown}
              placeholder="Ask anything about my work"
              aria-label="Ask anything about Muhammad Alif Ramadhani's work"
              className="w-full bg-transparent text-[14px] text-zinc-100 placeholder-zinc-500 focus:outline-none resize-none leading-relaxed max-h-[120px] disabled:opacity-50"
            />

            {/* Bottom pill bar inside composer (Chat pill on left, circular Send on right) */}
            <div className="mt-2.5 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/[0.06] border border-white/[0.09] text-[12px] font-medium text-zinc-200 select-none">
                  <MessageCircle className="w-3.5 h-3.5 text-zinc-300" />
                  <span>Chat</span>
                </span>
                {input.length > 0 && (
                  <span className="font-mono text-[11px] text-zinc-500">
                    {input.length}/{MAX_INPUT_LENGTH}
                  </span>
                )}
              </div>

              <button
                type="submit"
                disabled={isLoading || !input.trim()}
                aria-label="Send message"
                className={`w-7 h-7 rounded-full flex items-center justify-center transition-all shrink-0 cursor-pointer disabled:cursor-not-allowed ${
                  input.trim() && !isLoading
                    ? "bg-zinc-100 hover:bg-white text-zinc-950 shadow-sm"
                    : "bg-white/[0.07] text-zinc-500"
                }`}
              >
                <ArrowUp className="w-4 h-4" strokeWidth={2.5} />
              </button>
            </div>
          </form>
        </div>
      </aside>
    </>
  );
}
