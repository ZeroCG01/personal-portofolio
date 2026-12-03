"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";

const SPLASH_STORAGE_KEY = "alif_portfolio_splash_v1";
const FLIGHT_DURATION_MS = 2200;
const HOLD_AT_COMPLETE_MS = 180;
const EXIT_FADE_MS = 460;

type Phase = "loading" | "exiting" | "done";

function easeInOutQuad(t: number): number {
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
}

function getStatusLabel(progress: number): string {
  if (progress < 32) return "Initializing orbit...";
  if (progress < 72) return "Loading portfolio...";
  if (progress < 100) return "Entering atmosphere...";
  return "Ready for launch";
}

export function SpaceLoader() {
  const [phase, setPhase] = useState<Phase>("loading");
  const [progress, setProgress] = useState<number>(0);
  const [spriteReady, setSpriteReady] = useState<boolean>(false);

  const rafRef = useRef<number | null>(null);
  const holdTimerRef = useRef<number | null>(null);
  const exitTimerRef = useRef<number | null>(null);
  const finishedRef = useRef<boolean>(false);

  const markStorageSeen = useCallback(() => {
    try {
      sessionStorage.setItem(SPLASH_STORAGE_KEY, "1");
    } catch {
      // Ignore storage access errors in restricted browsing contexts
    }
  }, []);

  const triggerExit = useCallback(
    (immediate = false) => {
      if (finishedRef.current) return;
      finishedRef.current = true;

      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      if (holdTimerRef.current !== null) {
        window.clearTimeout(holdTimerRef.current);
        holdTimerRef.current = null;
      }

      setProgress(100);
      markStorageSeen();

      if (immediate) {
        document.documentElement.dataset.splashDone = "1";
        setPhase("done");
        return;
      }

      setPhase("exiting");
      exitTimerRef.current = window.setTimeout(() => {
        document.documentElement.dataset.splashDone = "1";
        setPhase("done");
      }, EXIT_FADE_MS);
    },
    [markStorageSeen]
  );

  // Skip immediately if already seen in this session or reduced motion is preferred
  useEffect(() => {
    let alreadySeen = document.documentElement.dataset.splashDone === "1";
    try {
      if (sessionStorage.getItem(SPLASH_STORAGE_KEY) === "1") {
        alreadySeen = true;
      }
    } catch {
      // Ignore storage access errors
    }

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (alreadySeen || prefersReducedMotion) {
      markStorageSeen();
      document.documentElement.dataset.splashDone = "1";
      finishedRef.current = true;
      setPhase("done");
      return;
    }

    // Fallback so animation always starts promptly even on slow connections
    const spriteFallback = window.setTimeout(() => {
      setSpriteReady(true);
    }, 350);

    return () => {
      window.clearTimeout(spriteFallback);
    };
  }, [markStorageSeen]);

  // Lock page scroll while splash screen is covering the viewport
  useEffect(() => {
    if (phase === "done") return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [phase]);

  // Run smooth left-to-right jetpack flight from 0% -> 100%
  useEffect(() => {
    if (phase !== "loading" || !spriteReady || finishedRef.current) return;

    const startTime = performance.now();

    const step = (now: number) => {
      if (finishedRef.current) return;
      const raw = Math.min(1, (now - startTime) / FLIGHT_DURATION_MS);
      const eased = easeInOutQuad(raw);
      const pct = eased * 100;
      setProgress(pct);

      if (raw < 1) {
        rafRef.current = requestAnimationFrame(step);
      } else {
        setProgress(100);
        holdTimerRef.current = window.setTimeout(() => {
          triggerExit(false);
        }, HOLD_AT_COMPLETE_MS);
      }
    };

    rafRef.current = requestAnimationFrame(step);

    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      if (holdTimerRef.current !== null) window.clearTimeout(holdTimerRef.current);
    };
  }, [phase, spriteReady, triggerExit]);

  // Cleanup exit timer on unmount
  useEffect(() => {
    return () => {
      if (exitTimerRef.current !== null) {
        window.clearTimeout(exitTimerRef.current);
      }
    };
  }, []);

  // Allow keyboard skip (Escape / Space / Enter)
  useEffect(() => {
    if (phase !== "loading") return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === " " || e.key === "Enter") {
        e.preventDefault();
        triggerExit(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [phase, triggerExit]);

  if (phase === "done") return null;

  const roundedProgress = Math.round(progress);
  const isExiting = phase === "exiting";

  return (
    <div
      id="space-loader-overlay"
      role="status"
      aria-live="polite"
      aria-label={`Loading portfolio ${roundedProgress}%`}
      onClick={() => triggerExit(false)}
      className={`fixed inset-0 z-[100] bg-[#09090b] starfield-bg flex flex-col items-center justify-center px-7 sm:px-10 select-none cursor-pointer transition-all duration-[460ms] ease-out ${
        isExiting
          ? "opacity-0 scale-[1.03] pointer-events-none"
          : "opacity-100 scale-100"
      }`}
    >
      {/* Subtle outer-space radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(56,189,248,0.10)_0%,rgba(9,9,11,0)_62%)]"
      />

      <div className="relative z-10 w-full max-w-[420px] flex flex-col items-center">
        {/* Minimalist identity badge */}
        <div className="mb-3 flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/[0.1] bg-white/[0.03] px-3 py-1 text-[11px] font-mono tracking-[0.16em] uppercase text-zinc-300">
            <span className="h-1.5 w-1.5 rounded-full bg-sky-400 animate-pulse" />
            <span>Alif Ramadhani</span>
          </div>
        </div>

        {/* Track + Flying Jetpack Astro-Wolf */}
        <div className="relative w-full pt-24 sm:pt-28 pb-2">
          {/* Mascot gliding smoothly from 0% (left) to 100% (right) */}
          <div
            className="pointer-events-none absolute bottom-3 will-change-transform"
            style={{
              left: `${progress}%`,
              transform: "translateX(-58%)",
            }}
          >
            <div className="relative w-[96px] h-[82px] sm:w-[114px] sm:h-[97px] animate-mascot-bob">
              <Image
                src="/mascots/loader.webp"
                alt="Astro-Wolf flying across the loading bar"
                width={220}
                height={188}
                unoptimized
                priority
                onLoad={() => setSpriteReady(true)}
                onError={() => setSpriteReady(true)}
                className="w-full h-full object-contain drop-shadow-[0_6px_18px_rgba(56,189,248,0.30)]"
              />
            </div>
          </div>

          {/* Loading Bar Rail */}
          <div className="relative h-2 w-full rounded-full bg-white/[0.08] border border-white/[0.08] overflow-hidden">
            {/* Glowing jetpack-colored progress fill */}
            <div
              className="relative h-full rounded-full bg-gradient-to-r from-amber-400/80 via-sky-400 to-cyan-200 shadow-[0_0_16px_rgba(56,189,248,0.7)]"
              style={{ width: `${progress}%` }}
            >
              {/* Bright leading tip spark */}
              <span
                aria-hidden="true"
                className="absolute right-0 top-1/2 -translate-y-1/2 h-2.5 w-2.5 rounded-full bg-white shadow-[0_0_10px_#ffffff,0_0_18px_#38bdf8]"
              />
            </div>
          </div>
        </div>

        {/* Status & Percentage Row */}
        <div className="mt-2.5 w-full flex items-center justify-between text-[12px] font-mono">
          <span className="text-zinc-400">{getStatusLabel(roundedProgress)}</span>
          <span className="tabular-nums text-zinc-200 font-semibold">
            {roundedProgress}%
          </span>
        </div>

        {/* Subtle skip hint */}
        <p className="mt-8 text-[11px] font-mono text-zinc-600 tracking-wide">
          Click anywhere to skip
        </p>
      </div>
    </div>
  );
}
