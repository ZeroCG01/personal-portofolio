"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { playClickSound } from "@/lib/sound";
import { useChat } from "./ChatProvider";
import {
  Home,
  Folder,
  MessageCircle,
  Settings,
  ChevronDown,
  ChevronUp,
  Volume2,
  VolumeX,
} from "lucide-react";

const PAGE_TABS = [
  { href: "/", label: "Home", icon: Home },
  { href: "/projects", label: "Projects", icon: Folder },
] as const;

export function TabBar() {
  const pathname = usePathname();
  const { isOpen: isChatOpen, toggleChat } = useChat();
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [isDark, setIsDark] = useState(true);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  // Hydrate saved preferences from localStorage
  useEffect(() => {
    try {
      const savedSound = localStorage.getItem("portfolio-sound");
      if (savedSound !== null) {
        setSoundEnabled(savedSound === "true");
      }
      const savedTheme = localStorage.getItem("portfolio-theme");
      if (savedTheme === "light") {
        setIsDark(false);
        document.documentElement.dataset.theme = "light";
      } else {
        setIsDark(true);
        document.documentElement.dataset.theme = "dark";
      }
    } catch {
      // Ignore storage errors in private browsing
    }
  }, []);

  // Close dropdown on outside click or Escape key
  useEffect(() => {
    if (!settingsOpen) return;

    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setSettingsOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSettingsOpen(false);
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [settingsOpen]);

  const handleToggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    try {
      localStorage.setItem("portfolio-sound", String(next));
    } catch {
      // ignore
    }
    if (next) playClickSound(620);
  };

  const handleToggleTheme = () => {
    const nextDark = !isDark;
    setIsDark(nextDark);
    document.documentElement.dataset.theme = nextDark ? "dark" : "light";
    try {
      localStorage.setItem("portfolio-theme", nextDark ? "dark" : "light");
    } catch {
      // ignore
    }
    if (soundEnabled) playClickSound(nextDark ? 440 : 660);
  };

  const handleTabClick = () => {
    setSettingsOpen(false);
    if (soundEnabled) playClickSound(540);
  };

  return (
    <nav
      className="sticky top-0 z-40 bg-[#0a0a0a]/90 backdrop-blur-md border-y border-white/[0.08] flex items-center select-none"
      data-purpose="tab-navigation"
      aria-label="Primary navigation"
    >
      {PAGE_TABS.map((tab) => {
        const isActive =
          tab.href === "/"
            ? pathname === "/"
            : pathname === tab.href || pathname.startsWith(`${tab.href}/`);
        const Icon = tab.icon;

        return (
          <Link
            key={tab.href}
            href={tab.href}
            scroll={false}
            onClick={handleTabClick}
            aria-current={isActive ? "page" : undefined}
            aria-label={tab.label}
            className="group flex-1 h-14 hover:bg-white/[0.03] transition-colors relative flex justify-center items-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
          >
            <Icon
              className={cn(
                "w-[20px] h-[20px] transition-colors",
                isActive
                  ? "text-zinc-100"
                  : "text-zinc-500 group-hover:text-zinc-200"
              )}
              strokeWidth={isActive ? 2.25 : 1.75}
            />

            {/* Active tab renders label + crisp bottom bar */}
            {isActive && (
              <span className="text-[15.5px] font-semibold text-zinc-100">
                {tab.label}
              </span>
            )}

            {/* Hover label tooltip for inactive icon-only tabs */}
            {!isActive && (
              <span
                role="tooltip"
                className="pointer-events-none absolute left-1/2 top-full mt-2 -translate-x-1/2 z-50 whitespace-nowrap rounded-md bg-white px-2.5 py-1 text-[12.5px] font-semibold text-zinc-900 shadow-lg shadow-black/40 opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-150"
              >
                {tab.label}
              </span>
            )}

            {isActive && (
              <div
                className="absolute bottom-0 h-[2px] w-24 bg-zinc-100 transition-all duration-200"
                aria-hidden="true"
              />
            )}
          </Link>
        );
      })}

      {/* Parallel Right-Side AI Chat Toggle Button (stays open while navigating tabs) */}
      <button
        type="button"
        onClick={() => {
          setSettingsOpen(false);
          if (soundEnabled) playClickSound(isChatOpen ? 460 : 580);
          toggleChat();
        }}
        aria-pressed={isChatOpen}
        aria-label={isChatOpen ? "Close AI Chat" : "Open AI Chat"}
        className="group flex-1 h-14 hover:bg-white/[0.03] transition-colors relative flex justify-center items-center gap-2 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
      >
        <MessageCircle
          className={cn(
            "w-[20px] h-[20px] transition-all",
            isChatOpen
              ? "text-zinc-100 fill-zinc-100"
              : "text-zinc-500 group-hover:text-zinc-200"
          )}
          strokeWidth={isChatOpen ? 2 : 1.75}
        />

        <span
          role="tooltip"
          className="pointer-events-none absolute left-1/2 top-full mt-2 -translate-x-1/2 z-50 whitespace-nowrap rounded-md bg-white px-2.5 py-1 text-[12.5px] font-semibold text-zinc-900 shadow-lg shadow-black/40 opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-150"
        >
          {isChatOpen ? "Close Chat" : "Chat"}
        </span>
      </button>

      {/* Rightmost Settings Dropdown Trigger (not a separate page — matches zickrian.dev) */}
      <div
        ref={dropdownRef}
        className="relative flex-1 h-14 flex items-center justify-center"
      >
        <button
          type="button"
          onClick={() => {
            if (soundEnabled) playClickSound(500);
            setSettingsOpen((prev) => !prev);
          }}
          aria-expanded={settingsOpen}
          aria-haspopup="menu"
          aria-label="Settings"
          className={cn(
            "group relative flex items-center justify-center gap-1.5 transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40",
            settingsOpen
              ? "rounded-full bg-white/[0.1] px-4 py-2 text-zinc-100"
              : "w-full h-full hover:bg-white/[0.03] text-zinc-500 hover:text-zinc-200"
          )}
        >
          <Settings
            className={cn(
              "w-[20px] h-[20px] transition-transform duration-200",
              settingsOpen && "rotate-45 text-zinc-100"
            )}
            strokeWidth={settingsOpen ? 2.2 : 1.75}
          />
          {settingsOpen && (
            <span className="text-[15px] font-semibold text-zinc-100">
              Settings
            </span>
          )}
          {settingsOpen ? (
            <ChevronUp className="w-4 h-4 text-zinc-300" />
          ) : (
            <ChevronDown className="w-4 h-4 opacity-70" />
          )}

          {!settingsOpen && (
            <span
              role="tooltip"
              className="pointer-events-none absolute left-1/2 top-full mt-2 -translate-x-1/2 z-50 whitespace-nowrap rounded-md bg-white px-2.5 py-1 text-[12.5px] font-semibold text-zinc-900 shadow-lg shadow-black/40 opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-150"
            >
              Settings
            </span>
          )}
        </button>

        {/* Settings Dropdown Popover (zickrian.dev style) */}
        {settingsOpen && (
          <div
            role="menu"
            aria-label="Preferences"
            className="absolute right-2 sm:right-3 top-full mt-2.5 w-[250px] rounded-2xl bg-[#131316]/95 backdrop-blur-xl border border-white/[0.1] shadow-2xl shadow-black/75 p-4 space-y-4 z-50 animate-in fade-in slide-in-from-top-1 duration-150"
          >
            {/* Sound Toggle Row */}
            <div className="flex items-center justify-between gap-3">
              <span className="text-[16px] font-semibold text-zinc-100">
                Sound
              </span>
              <button
                type="button"
                role="switch"
                aria-checked={soundEnabled}
                aria-label="Toggle sound effects"
                onClick={handleToggleSound}
                className={cn(
                  "relative inline-flex items-center w-[62px] h-[30px] rounded-full p-1 transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40",
                  soundEnabled
                    ? "bg-zinc-100"
                    : "bg-zinc-800 border border-white/[0.1]"
                )}
              >
                {/* Equalizer bars on the left when Sound is ON */}
                <span
                  className={cn(
                    "flex items-center gap-[2px] pl-1.5 transition-opacity duration-200",
                    soundEnabled ? "opacity-100" : "opacity-0"
                  )}
                  aria-hidden="true"
                >
                  <span className="w-[2px] h-2.5 rounded-full bg-zinc-900" />
                  <span className="w-[2px] h-3.5 rounded-full bg-zinc-900" />
                  <span className="w-[2px] h-2 rounded-full bg-zinc-900" />
                  <span className="w-[2px] h-1 rounded-full bg-zinc-900" />
                </span>

                {/* Sliding circular knob */}
                <span
                  className={cn(
                    "absolute top-1/2 -translate-y-1/2 w-[24px] h-[24px] rounded-full flex items-center justify-center transition-all duration-200 shadow-sm",
                    soundEnabled
                      ? "right-[3px] bg-zinc-950 text-white"
                      : "left-[3px] bg-zinc-600 text-zinc-200"
                  )}
                >
                  {soundEnabled ? (
                    <Volume2 className="w-3.5 h-3.5" />
                  ) : (
                    <VolumeX className="w-3.5 h-3.5" />
                  )}
                </span>
              </button>
            </div>

            {/* Theme Toggle Row (Night Stars & Moon vs Day Sky & Sun) */}
            <div className="flex items-center justify-between gap-3">
              <span className="text-[16px] font-semibold text-zinc-100">
                Theme
              </span>
              <button
                type="button"
                role="switch"
                aria-checked={isDark}
                aria-label="Toggle dark or light theme"
                onClick={handleToggleTheme}
                className={cn(
                  "relative inline-flex items-center w-[62px] h-[30px] rounded-full p-1 transition-all duration-300 cursor-pointer overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40",
                  isDark
                    ? "bg-[#1a2448] border border-indigo-400/30"
                    : "bg-sky-400 border border-sky-300/70"
                )}
              >
                {/* Tiny stars inside left side in Dark Mode */}
                <span
                  className={cn(
                    "absolute left-2 inset-y-0 flex items-center transition-opacity duration-200",
                    isDark ? "opacity-100" : "opacity-0"
                  )}
                  aria-hidden="true"
                >
                  <svg width="22" height="18" viewBox="0 0 22 18" fill="none">
                    <path
                      d="M6 3L6.8 5.2L9 6L6.8 6.8L6 9L5.2 6.8L3 6L5.2 5.2L6 3Z"
                      fill="#e2e8f0"
                    />
                    <circle cx="14" cy="12" r="1.2" fill="#cbd5e1" />
                    <circle cx="9" cy="14" r="0.9" fill="#94a3b8" />
                    <circle cx="16" cy="5" r="0.8" fill="#cbd5e1" />
                  </svg>
                </span>

                {/* Tiny white cloud inside right side in Light Mode */}
                <span
                  className={cn(
                    "absolute right-2 bottom-1 transition-opacity duration-200",
                    isDark ? "opacity-0" : "opacity-100"
                  )}
                  aria-hidden="true"
                >
                  <svg width="20" height="12" viewBox="0 0 20 12" fill="none">
                    <circle cx="6" cy="8" r="4" fill="white" fillOpacity="0.9" />
                    <circle cx="11" cy="6" r="4.5" fill="white" fillOpacity="0.95" />
                    <circle cx="15.5" cy="8.5" r="3.5" fill="white" fillOpacity="0.9" />
                  </svg>
                </span>

                {/* Sliding Moon / Sun knob */}
                <span
                  className={cn(
                    "relative z-10 w-[22px] h-[22px] rounded-full transition-all duration-300 shadow-sm flex items-center justify-center",
                    isDark
                      ? "translate-x-[30px] bg-zinc-200"
                      : "translate-x-0 bg-amber-300 shadow-amber-200/60"
                  )}
                >
                  {/* Subtle lunar craters when in Dark Mode */}
                  {isDark && (
                    <span className="relative w-full h-full rounded-full overflow-hidden">
                      <span className="absolute top-1.5 left-1.5 w-1.5 h-1.5 rounded-full bg-zinc-400/60" />
                      <span className="absolute bottom-1.5 right-1.5 w-2 h-2 rounded-full bg-zinc-400/50" />
                      <span className="absolute top-2.5 right-1 w-1 h-1 rounded-full bg-zinc-400/45" />
                    </span>
                  )}
                </span>
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
