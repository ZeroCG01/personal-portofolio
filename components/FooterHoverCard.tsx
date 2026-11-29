"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { Profile } from "@/content/portfolio";
import { useChat } from "./ChatProvider";
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  ExternalLink,
  Mail,
  Send,
} from "lucide-react";

interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

interface GitHubSummaryData {
  username: string;
  total: number | null;
  contributions: ContributionDay[];
  followers: number | null;
  publicRepos: number | null;
}

const GITHUB_GREEN_LEVELS: Record<0 | 1 | 2 | 3 | 4, string> = {
  0: "bg-[#161b22]",
  1: "bg-[#0e4429]",
  2: "bg-[#006d32]",
  3: "bg-[#26a641]",
  4: "bg-[#39d353]",
};

// Deterministic fallback pattern (16 cols x 7 rows = 112 cells) while live data loads
const FALLBACK_HEATMAP: (0 | 1 | 2 | 3 | 4)[] = Array.from(
  { length: 112 },
  (_, i) => {
    const v = (i * 17 + (i % 7) * 11 + Math.floor(i / 7) * 5) % 19;
    if (v === 0) return 4;
    if (v <= 2) return 3;
    if (v <= 5) return 2;
    if (v <= 9) return 1;
    return 0;
  }
);

function extractGitHubUsername(githubUrl: string): string {
  try {
    const { pathname } = new URL(githubUrl);
    return pathname.split("/").filter(Boolean)[0] || "ZeroCG01";
  } catch {
    return "ZeroCG01";
  }
}

interface HoverCardTriggerProps {
  children: React.ReactNode;
  card: React.ReactNode;
  onOpen?: () => void;
}

function HoverCardTrigger({ children, card, onOpen }: HoverCardTriggerProps) {
  const [open, setOpen] = useState(false);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const clearTimer = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const handleOpen = () => {
    clearTimer();
    setOpen(true);
    onOpen?.();
  };

  const handleCloseDelayed = () => {
    clearTimer();
    closeTimerRef.current = setTimeout(() => {
      setOpen(false);
    }, 150);
  };

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  useEffect(() => () => clearTimer(), []);

  return (
    <div
      ref={containerRef}
      className="relative inline-block"
      onMouseEnter={handleOpen}
      onMouseLeave={handleCloseDelayed}
      onFocus={handleOpen}
      onBlur={(e) => {
        if (!containerRef.current?.contains(e.relatedTarget as Node | null)) {
          setOpen(false);
        }
      }}
    >
      {children}

      {/* Floating popup card above the hovered link with invisible hover bridge (pb-3) */}
      <div
        role="tooltip"
        aria-hidden={!open}
        className={`absolute bottom-full left-0 sm:left-1/2 sm:-translate-x-1/2 pb-3 z-50 transition-all duration-200 ease-out origin-bottom ${
          open
            ? "opacity-100 translate-y-0 scale-100 pointer-events-auto"
            : "opacity-0 translate-y-2 scale-[0.96] pointer-events-none"
        }`}
      >
        {card}
      </div>
    </div>
  );
}

export interface FooterContactLinksProps {
  profile: Profile;
}

export function FooterContactLinks({ profile }: FooterContactLinksProps) {
  const { openChat } = useChat();
  const githubUsername = useMemo(
    () => extractGitHubUsername(profile.github),
    [profile.github]
  );

  const [githubData, setGithubData] = useState<GitHubSummaryData | null>(null);
  const hasFetchedGitHubRef = useRef(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const ensureGitHubData = () => {
    if (hasFetchedGitHubRef.current) return;
    hasFetchedGitHubRef.current = true;

    fetch(
      `/api/github-contributions?username=${encodeURIComponent(githubUsername)}`
    )
      .then((res) => res.json())
      .then((json: GitHubSummaryData) => {
        setGithubData(json);
      })
      .catch(() => {
        // Keep fallback visual gracefully
      });
  };

  // Take the most recent 112 days (16 weeks x 7 days) for the compact GitHub heatmap
  const miniHeatmapLevels = useMemo(() => {
    const days = githubData?.contributions ?? [];
    if (days.length === 0) return FALLBACK_HEATMAP;
    const recent = days.slice(-112);
    const levels = recent.map((d) => d.level);
    while (levels.length < 112) {
      levels.unshift(0);
    }
    return levels;
  }, [githubData]);

  const handleCopyEmail = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      // Fallback ignored
    }
  };

  return (
    <ul className="space-y-1.5 text-zinc-400">
      {/* 1. GitHub — Dark GitHub Profile + Live Green Contribution Heatmap */}
      <li>
        <HoverCardTrigger
          onOpen={ensureGitHubData}
          card={
            <div className="w-[276px] sm:w-[292px] rounded-xl bg-[#0d1117] border border-[#30363d] p-3.5 shadow-[0_20px_50px_rgba(0,0,0,0.85)] text-left">
              {/* Header: Avatar + GitHub Follow button */}
              <div className="flex items-start justify-between gap-3 mb-2.5">
                <div className="w-11 h-11 rounded-full overflow-hidden ring-1 ring-white/15 bg-zinc-900 shrink-0">
                  <Image
                    src={profile.avatar}
                    alt={profile.name}
                    width={88}
                    height={88}
                    className="w-full h-full object-cover"
                  />
                </div>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1 rounded-md bg-[#21262d] hover:bg-[#30363d] border border-[#363b42] text-[12px] font-medium text-[#c9d1d9] transition-colors"
                >
                  Follow
                </a>
              </div>

              {/* Name, username & role */}
              <div className="leading-snug">
                <div className="flex items-baseline gap-1.5 flex-wrap">
                  <span className="font-semibold text-[13.5px] text-[#f0f6fc]">
                    {profile.name}
                  </span>
                  <span className="text-[12px] text-[#8b949e]">
                    {githubUsername}
                  </span>
                </div>
                <p className="text-[11.5px] text-[#8b949e] mt-0.5 truncate">
                  Full-Stack Web Developer · Indonesia
                </p>
              </div>

              {/* Authentic 16x7 Green Contribution Heatmap */}
              <div
                data-preserve-color="true"
                className="mt-3 grid grid-flow-col grid-rows-7 gap-[3px]"
                aria-hidden="true"
              >
                {miniHeatmapLevels.map((lvl, idx) => (
                  <span
                    key={idx}
                    className={`aspect-square rounded-[2px] ${
                      GITHUB_GREEN_LEVELS[lvl] ?? GITHUB_GREEN_LEVELS[0]
                    }`}
                  />
                ))}
              </div>

              {/* Footer stats + GitHub Octocat icon */}
              <div className="mt-3 pt-0.5 flex items-center justify-between gap-2 text-[11.5px] text-[#8b949e]">
                <div className="truncate">
                  {githubData && githubData.total !== null ? (
                    <>
                      <strong className="text-[#f0f6fc] font-semibold">
                        {githubData.total.toLocaleString()}
                      </strong>{" "}
                      contributions
                    </>
                  ) : (
                    <>
                      <strong className="text-[#f0f6fc] font-semibold">
                        @{githubUsername}
                      </strong>{" "}
                      activity
                    </>
                  )}
                  {githubData && typeof githubData.followers === "number" ? (
                    <>
                      {" "}
                      ·{" "}
                      <strong className="text-[#f0f6fc] font-semibold">
                        {githubData.followers}
                      </strong>{" "}
                      followers
                    </>
                  ) : githubData &&
                    typeof githubData.publicRepos === "number" ? (
                    <>
                      {" "}
                      ·{" "}
                      <strong className="text-[#f0f6fc] font-semibold">
                        {githubData.publicRepos}
                      </strong>{" "}
                      repos
                    </>
                  ) : null}
                </div>

                {/* Official GitHub Octocat SVG */}
                <svg
                  viewBox="0 0 24 24"
                  className="w-[18px] h-[18px] text-[#f0f6fc] fill-current shrink-0"
                  aria-hidden="true"
                >
                  <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                </svg>
              </div>
            </div>
          }
        >
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:text-zinc-100 transition-colors"
          >
            <span>GitHub</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-zinc-600" />
          </a>
        </HoverCardTrigger>
      </li>

      {/* 2. LinkedIn — Dark LinkedIn Profile Card with Banner, Avatar & Pill Actions */}
      {profile.linkedin && (
        <li>
          <HoverCardTrigger
            card={
              <div className="w-[276px] sm:w-[292px] rounded-xl bg-[#1b1f23] border border-white/[0.12] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.85)] text-left">
                {/* Monochrome Cover Banner + LinkedIn 'in' badge */}
                <div className="relative h-[68px] w-full bg-zinc-800 overflow-hidden">
                  <Image
                    src={profile.banner}
                    alt=""
                    fill
                    sizes="300px"
                    className="object-cover grayscale contrast-110 brightness-90"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#1b1f23]/60 to-transparent"
                    aria-hidden="true"
                  />
                  {/* LinkedIn Blue Square Logo */}
                  <span
                    data-preserve-color="true"
                    className="absolute top-2.5 right-2.5 w-5 h-5 rounded-[3px] bg-[#0A66C2] text-white flex items-center justify-center font-bold text-[12px] leading-none shadow"
                    aria-hidden="true"
                  >
                    in
                  </span>
                </div>

                {/* Body with overlapping circular profile avatar */}
                <div className="px-3.5 pb-3.5 relative">
                  <div className="-mt-8 mb-2 w-14 h-14 rounded-full overflow-hidden ring-[3px] ring-[#1b1f23] bg-zinc-900 shadow-md">
                    <Image
                      src={profile.avatar}
                      alt={profile.name}
                      width={112}
                      height={112}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="text-[14.5px] font-bold text-white leading-tight">
                    {profile.name}
                  </div>
                  <p className="text-[11.5px] text-zinc-200 leading-snug mt-1">
                    {profile.title} | Informatics @ UIN Jakarta
                  </p>
                  {profile.location && (
                    <p className="text-[11px] text-zinc-400 mt-1">
                      {profile.location}
                    </p>
                  )}
                  <p
                    data-preserve-color="true"
                    className="text-[11px] font-semibold text-[#70B5F9] mt-1"
                  >
                    Open to Work · LinkedIn
                  </p>

                  {/* Authentic LinkedIn Connect & Message pill buttons */}
                  <div
                    data-preserve-color="true"
                    className="mt-3 flex items-center gap-2"
                  >
                    <a
                      href={profile.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-1.5 rounded-full bg-[#70B5F9] hover:bg-[#93C7FA] text-[#1b1f23] text-[12px] font-semibold transition-colors"
                    >
                      Connect
                    </a>
                    <button
                      type="button"
                      onClick={openChat}
                      className="px-4 py-1.5 rounded-full border border-[#70B5F9] hover:bg-[#70B5F9]/15 text-[#70B5F9] text-[12px] font-semibold transition-colors cursor-pointer"
                    >
                      Message
                    </button>
                  </div>
                </div>
              </div>
            }
          >
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-zinc-100 transition-colors"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-zinc-600" />
            </a>
          </HoverCardTrigger>
        </li>
      )}

      {/* 3. Email — Dark Gmail/Mail Compose Mini Card with Instant Copy */}
      <li>
        <HoverCardTrigger
          card={
            <div className="w-[276px] sm:w-[292px] rounded-xl bg-[#16181d] border border-white/[0.12] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.85)] text-left">
              {/* Compose Window Header */}
              <div className="px-3.5 py-2.5 bg-[#1e2128] border-b border-white/[0.08] flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span
                    data-preserve-color="true"
                    className="w-5 h-5 rounded-md bg-gradient-to-br from-rose-500 to-red-600 text-white flex items-center justify-center shadow-sm"
                  >
                    <Mail className="w-3 h-3" />
                  </span>
                  <span className="text-[12px] font-semibold text-zinc-100">
                    New Message
                  </span>
                </div>
                <span
                  data-preserve-color="true"
                  className="inline-flex items-center gap-1.5 text-[10.5px] font-mono text-emerald-400"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Replies &lt; 24h
                </span>
              </div>

              {/* Compose Fields */}
              <div className="px-3.5 py-3 space-y-2 text-[11.5px]">
                <div className="flex items-center gap-2 pb-2 border-b border-white/[0.07]">
                  <span className="text-zinc-500 w-10 shrink-0">To</span>
                  <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-white/[0.06] border border-white/[0.08] text-zinc-200 min-w-0">
                    <Image
                      src={profile.avatar}
                      alt=""
                      width={32}
                      height={32}
                      className="w-4 h-4 rounded-full object-cover shrink-0"
                    />
                    <span className="truncate font-mono text-[11px]">
                      {profile.email}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 pb-2 border-b border-white/[0.07]">
                  <span className="text-zinc-500 w-10 shrink-0">Subj</span>
                  <span className="text-zinc-300 truncate">
                    Let&apos;s work together
                  </span>
                </div>

                <p className="text-zinc-400 leading-relaxed pt-0.5">
                  Open for Full-Stack Web Developer roles, freelance projects,
                  and tech collaborations.
                </p>
              </div>

              {/* Action Bar: Send Email + Copy Email */}
              <div className="px-3.5 pb-3 pt-0.5 flex items-center gap-2">
                <a
                  href={`mailto:${profile.email}`}
                  data-preserve-color="true"
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-full bg-[#0b57d0] hover:bg-[#1a68e8] text-white text-[12px] font-semibold transition-colors"
                >
                  <Send className="w-3 h-3" />
                  <span>Send Email</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.1] text-zinc-200 text-[12px] font-medium transition-colors cursor-pointer"
                >
                  {copiedEmail ? (
                    <>
                      <Check
                        data-preserve-color="true"
                        className="w-3.5 h-3.5 text-emerald-400"
                      />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-zinc-400" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          }
        >
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-1 hover:text-zinc-100 transition-colors"
          >
            <span>Email</span>
          </a>
        </HoverCardTrigger>
      </li>

      {/* 4. Resume (PDF) — Dark PDF Viewer Mini Document Preview Card */}
      {profile.cvUrl && (
        <li>
          <HoverCardTrigger
            card={
              <div className="w-[264px] sm:w-[276px] rounded-xl bg-[#141418] border border-white/[0.12] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.85)] text-left">
                {/* PDF Viewer Toolbar */}
                <div className="px-3 py-2 bg-[#1c1c22] border-b border-white/[0.08] flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <span
                      data-preserve-color="true"
                      className="px-1.5 py-0.5 rounded bg-red-600 text-white text-[9.5px] font-extrabold tracking-wider shrink-0"
                    >
                      PDF
                    </span>
                    <span className="text-[11.5px] font-mono text-zinc-200 truncate">
                      CV_Muhammad Alif Ramadhani.pdf
                    </span>
                  </div>
                  <span className="text-[10px] font-mono text-zinc-500 shrink-0">
                    2026
                  </span>
                </div>

                {/* Miniature Tactile Resume Paper Preview */}
                <div className="p-3 bg-[#0e0e11]">
                  <div
                    data-preserve-color="true"
                    className="rounded-md bg-zinc-100 text-zinc-900 p-3 shadow-inner border border-black/10 space-y-2"
                  >
                    <div>
                      <div className="text-[9px] font-extrabold tracking-wide text-zinc-900 uppercase">
                        {profile.name}
                      </div>
                      <div className="text-[7.5px] text-zinc-600 mt-0.5">
                        Full-Stack Web Developer · Informatics (GPA 3.75)
                      </div>
                    </div>

                    <div className="h-px bg-zinc-300" />

                    <div className="space-y-1">
                      <div className="text-[7px] font-bold tracking-wider text-zinc-500 uppercase">
                        Experience
                      </div>
                      <div className="h-1.5 w-11/12 rounded-full bg-zinc-300" />
                      <div className="h-1.5 w-9/12 rounded-full bg-zinc-200" />
                    </div>

                    <div className="space-y-1">
                      <div className="text-[7px] font-bold tracking-wider text-zinc-500 uppercase">
                        Stack &amp; Projects
                      </div>
                      <div className="flex flex-wrap gap-1 pt-0.5">
                        {["React", "Node.js", "Laravel", "FastAPI", "SQL"].map(
                          (tag) => (
                            <span
                              key={tag}
                              className="px-1.5 py-[1px] rounded bg-zinc-200 text-zinc-700 text-[6.5px] font-semibold"
                            >
                              {tag}
                            </span>
                          )
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Action Bar: Download + Open in New Tab */}
                <div className="px-3 py-2.5 bg-[#141418] border-t border-white/[0.08] flex items-center gap-2">
                  <a
                    href={profile.cvUrl}
                    download
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-100 hover:bg-white text-zinc-950 text-[11.5px] font-semibold transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download PDF</span>
                  </a>
                  <a
                    href={profile.cvUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1 px-2.5 py-1.5 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.1] text-zinc-200 text-[11.5px] font-medium transition-colors"
                    aria-label="Open Resume PDF in new tab"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            }
          >
            <a
              href={profile.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              download
              className="inline-flex items-center gap-1 hover:text-zinc-100 transition-colors"
            >
              <span>Resume (PDF)</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-zinc-600" />
            </a>
          </HoverCardTrigger>
        </li>
      )}
    </ul>
  );
}
