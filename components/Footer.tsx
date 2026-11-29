"use client";

import React from "react";
import Link from "next/link";
import { Profile } from "@/content/portfolio";
import { FooterContactLinks } from "./FooterHoverCard";
import { useChat } from "./ChatProvider";

export interface FooterProps {
  profile: Profile;
}

export function Footer({ profile }: FooterProps) {
  const currentYear = new Date().getFullYear();
  const { openChat } = useChat();

  return (
    <footer
      className="border-t border-white/[0.08] px-5 sm:px-6 py-9 text-[14px] text-zinc-500 bg-[#0a0a0a]"
      data-purpose="site-footer"
    >
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
        {/* Left: Identity & Location */}
        <div className="col-span-2 sm:col-span-1 space-y-1.5">
          <p className="text-zinc-300 font-medium">© {currentYear}</p>
          <p className="text-zinc-400">{profile.name}</p>
          {profile.location && (
            <p className="font-mono text-[12.5px] text-zinc-500">
              UTC+7 · {profile.location}
            </p>
          )}
        </div>

        {/* Middle: Contact */}
        <div className="space-y-2.5">
          <h3 className="font-mono text-[12px] uppercase tracking-wider text-zinc-500">
            Contact
          </h3>
          <FooterContactLinks profile={profile} />
        </div>

        {/* Right: Index */}
        <div className="space-y-2.5">
          <h3 className="font-mono text-[12px] uppercase tracking-wider text-zinc-500">
            Index
          </h3>
          <ul className="space-y-1.5 text-zinc-400">
            <li>
              <Link href="/" className="hover:text-zinc-100 transition-colors">
                Home
              </Link>
            </li>
            <li>
              <Link
                href="/projects"
                className="hover:text-zinc-100 transition-colors"
              >
                Projects
              </Link>
            </li>
            <li>
              <button
                type="button"
                onClick={openChat}
                className="hover:text-zinc-100 transition-colors cursor-pointer"
              >
                Chat
              </button>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
