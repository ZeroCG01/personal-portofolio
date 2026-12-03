"use client";

import React, { memo, useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";

const SPLASH_STORAGE_KEY = "alif_portfolio_splash_v1";
const FLIGHT_DURATION_MS = 2300;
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

// Isolated memoized sprite so React never touches the animated WebP <img> during flight
const LoaderMascotSprite = memo(function LoaderMascotSprite({
  onReady,
}: {
  onReady: () => void;
}) {
  return (
    <div className="relative w-[96px] h-[82px] sm:w-[114px] sm:h-[97px] animate-mascot-bob">
      <Image
        src="/mascots/loader.webp"
        alt="Astro-Wolf flying across the loading bar"
        width={220}
        height={188}
        unoptimized
        priority
        onLoad={onReady}
        onError={onReady}
        className="w-full h-full object-contain [transform:translateZ(0)] drop-shadow-[0_6px_16px_rgba(255,255,255,0.12)]"
      />
    </div>
  );
});

export function SpaceLoader() {
  const [phase, setPhase] = useState<Phase>("loading");
  const [spriteReady, setSpriteReady] = useState<boolean>(false);

  const trackRef = useRef<HTMLDivElement | null>(null);
  const mascotWrapRef = useRef<HTMLDivElement | null>(null);
  const barFillRef = useRef<HTMLDivElement | null>(null);
  const sparkRef = useRef<HTMLSpanElement | null>(null);
  const statusTextRef = useRef<HTMLSpanElement | null>(null);
  const pctTextRef = useRef<HTMLSpanElement | null>(null);

  const rafRef = useRef<number | null>(null);
  const holdTimerRef = useRef<number | null>(null);
  const exitTimerRef = useRef<number | null>(null);
  const finishedRef = useRef<boolean>(false);

  const handleSpriteReady = useCallback(() => {
    setSpriteReady(true);
  }, []);

  const applyProgressToDom = useCallback((ratio: number) => {
    const clamped = Math.max(0, Math.min(1, ratio));
    const trackWidth = trackRef.current?.offsetWidth ?? 360;
    const xPx = clamped * trackWidth;
    const pct = Math.round(clamped * 100);

    if (mascotWrapRef.current) {
      mascotWrapRef.current.style.transform = `translate3d(${xPx}px, 0, 0) translateX(-58%)`;
    }
    if (barFillRef.current) {
      barFillRef.current.style.transform = `scaleX(${clamped})`;
    }
    if (sparkRef.current) {
      sparkRef.current.style.transform = `translate3d(${xPx}px, -50%, 0) translateX(-50%)`;
      sparkRef.current.style.opacity = clamped > 0.01 ? "1" : "0";
    }
    if (statusTextRef.current) {
      statusTextRef.current.textContent = getStatusLabel(pct);
    }
    if (pctTextRef.current) {
      pctTextRef.current.textContent = `${pct}%`;
    }
  }, []);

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

      applyProgressToDom(1);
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
    [applyProgressToDom, markStorageSeen]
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

  // Run smooth GPU-composited left-to-right jetpack flight without re-rendering React
  useEffect(() => {
    if (phase !== "loading" || !spriteReady || finishedRef.current) return;

    const startTime = performance.now();

    const step = (now: number) => {
      if (finishedRef.current) return;
      const raw = Math.min(1, (now - startTime) / FLIGHT_DURATION_MS);
      const eased = easeInOutQuad(raw);
      applyProgressToDom(eased);

      if (raw < 1) {
        rafRef.current = requestAnimationFrame(step);
      } else {
        applyProgressToDom(1);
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
  }, [phase, spriteReady, applyProgressToDom, triggerExit]);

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

  const isExiting = phase === "exiting";

  return (
    <div
      id="space-loader-overlay"
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio"
      onClick={() => triggerExit(false)}
      className={`fixed inset-0 z-[100] bg-[#09090b] starfield-dense flex flex-col items-center justify-center px-7 sm:px-10 select-none cursor-pointer transition-all duration-[460ms] ease-out ${
        isExiting
          ? "opacity-0 scale-[1.03] pointer-events-none"
          : "opacity-100 scale-100"
      }`}
    >
      <div className="relative z-10 w-full max-w-[420px] flex flex-col items-center">
        {/* Track + Flying Jetpack Astro-Wolf */}
        <div ref={trackRef} className="relative w-full pt-24 sm:pt-28 pb-2">
          {/* Mascot gliding smoothly from 0% (left) to 100% (right) via GPU transform */}
          <div
            ref={mascotWrapRef}
            className="pointer-events-none absolute left-0 bottom-3 will-change-transform"
            style={{
              transform: "translate3d(0px, 0, 0) translateX(-58%)",
            }}
          >
            <LoaderMascotSprite onReady={handleSpriteReady} />
          </div>

          {/* Loading Bar Rail */}
          <div className="relative h-2 w-full rounded-full bg-white/[0.08] border border-white/[0.08]">
            <div className="relative h-full w-full rounded-full overflow-hidden">
              {/* Crisp monochrome progress fill (GPU scaleX, zero layout reflow) */}
              <div
                ref={barFillRef}
                className="h-full w-full origin-left rounded-full bg-gradient-to-r from-zinc-400 via-zinc-100 to-white shadow-[0_0_12px_rgba(255,255,255,0.45)] will-change-transform"
                style={{ transform: "scaleX(0)" }}
              />
            </div>

            {/* Bright white leading tip spark (GPU translate3d, never stretched) */}
            <span
              ref={sparkRef}
              aria-hidden="true"
              className="pointer-events-none absolute left-0 top-1/2 h-2.5 w-2.5 rounded-full bg-white shadow-[0_0_10px_#ffffff,0_0_16px_rgba(255,255,255,0.55)] will-change-transform"
              style={{
                transform: "translate3d(0px, -50%, 0) translateX(-50%)",
                opacity: 0,
              }}
            />
          </div>
        </div>

        {/* Status & Percentage Row */}
        <div className="mt-2.5 w-full flex items-center justify-between text-[12px] font-mono">
          <span ref={statusTextRef} className="text-zinc-400">
            Initializing orbit...
          </span>
          <span
            ref={pctTextRef}
            className="tabular-nums text-zinc-200 font-semibold"
          >
            0%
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
