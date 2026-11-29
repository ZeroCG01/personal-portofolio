"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { playClickSound } from "@/lib/sound";

export interface SectionMascotProps {
  /** Animated WebP (or PNG fallback) looped continuously while idle */
  idleSrc: string;
  /** Optional Animated WebP played once from frame 0 when clicked */
  clickSrc?: string;
  /** Duration of the click animation in milliseconds before smoothly returning to idle */
  clickDurationMs?: number;
  alt: string;
  /** Placement side: "right" auto-mirrors the sprite to face inward left; "left" faces inward right */
  side?: "left" | "right";
  /** Container size classes */
  sizeClass?: string;
}

export function SectionMascot({
  idleSrc,
  clickSrc,
  clickDurationMs = 3950,
  alt,
  side = "right",
  sizeClass = "w-[96px] h-[104px] sm:w-[116px] sm:h-[124px]",
}: SectionMascotProps) {
  const [isPlayingClick, setIsPlayingClick] = useState(false);
  const [clickPlaybackSrc, setClickPlaybackSrc] = useState<string | null>(null);
  const [clickRunKey, setClickRunKey] = useState(0);

  const clickBlobRef = useRef<Blob | null>(null);
  const activeObjectUrlRef = useRef<string | null>(null);
  const clickTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const preloadingRef = useRef(false);

  // Lazy-preload the click Animated WebP into memory so clicking restarts from frame 0 instantaneously
  const preloadClickBlob = () => {
    if (!clickSrc || clickBlobRef.current || preloadingRef.current) return;
    preloadingRef.current = true;
    fetch(clickSrc)
      .then((res) => (res.ok ? res.blob() : null))
      .then((blob) => {
        if (blob) clickBlobRef.current = blob;
      })
      .catch(() => {
        // Fallback to direct URL if fetch fails
      })
      .finally(() => {
        preloadingRef.current = false;
      });
  };

  useEffect(() => {
    return () => {
      if (clickTimerRef.current) clearTimeout(clickTimerRef.current);
      if (activeObjectUrlRef.current) {
        URL.revokeObjectURL(activeObjectUrlRef.current);
      }
    };
  }, []);

  const handleInteract = () => {
    try {
      const savedSound = localStorage.getItem("portfolio-sound");
      if (savedSound !== "false") {
        playClickSound(660);
      }
    } catch {
      // ignore storage errors
    }

    if (clickSrc) {
      if (clickTimerRef.current) clearTimeout(clickTimerRef.current);

      // Fresh Blob Object URL guarantees browser replays Animated WebP from exact frame 0
      if (clickBlobRef.current) {
        if (activeObjectUrlRef.current) {
          URL.revokeObjectURL(activeObjectUrlRef.current);
        }
        const nextUrl = URL.createObjectURL(clickBlobRef.current);
        activeObjectUrlRef.current = nextUrl;
        setClickPlaybackSrc(nextUrl);
      } else {
        preloadClickBlob();
        setClickPlaybackSrc(clickSrc);
      }

      setClickRunKey((prev) => prev + 1);
      setIsPlayingClick(true);

      clickTimerRef.current = setTimeout(() => {
        setIsPlayingClick(false);
      }, clickDurationMs);
    }
  };

  return (
    <button
      type="button"
      onMouseEnter={preloadClickBlob}
      onFocus={preloadClickBlob}
      onClick={handleInteract}
      aria-label={alt}
      className="group relative block select-none cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white/30 rounded-xl"
    >
      {/* Animated Astro-Wolf Sprite (anchored flush to bottom border, brought forward via parent z-30) */}
      <div
        className={`relative ${sizeClass} transition-transform duration-200 origin-bottom group-hover:scale-105`}
      >
        {/* Idle Looping Animation Layer */}
        <div
          className={`absolute inset-0 transition-opacity duration-150 ${
            isPlayingClick ? "opacity-0" : "opacity-100"
          }`}
        >
          <Image
            src={idleSrc}
            alt={alt}
            fill
            unoptimized
            sizes="128px"
            className={`object-contain object-bottom drop-shadow-[0_4px_12px_rgba(0,0,0,0.75)] group-hover:drop-shadow-[0_6px_18px_rgba(56,189,248,0.3)] transition-[filter] duration-200 ${
              side === "right" ? "-scale-x-100" : ""
            }`}
          />
        </div>

        {/* Click Reaction Animation Layer (restarts from exact frame 0 on every click) */}
        {isPlayingClick && clickPlaybackSrc && (
          <div className="absolute inset-0">
            <Image
              key={clickRunKey}
              src={clickPlaybackSrc}
              alt={`${alt} reaction`}
              fill
              unoptimized
              sizes="128px"
              className={`object-contain object-bottom drop-shadow-[0_6px_18px_rgba(56,189,248,0.38)] ${
                side === "right" ? "-scale-x-100" : ""
              }`}
            />
          </div>
        )}
      </div>
    </button>
  );
}
