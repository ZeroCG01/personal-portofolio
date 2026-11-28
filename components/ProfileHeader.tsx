import React from "react";
import Image from "next/image";
import { Profile } from "@/content/portfolio";
import { GithubIcon, LinkedinIcon } from "./ui/Icons";
import { Mail, FileText } from "lucide-react";
import { PixelEarthBanner } from "./PixelEarthBanner";

export interface ProfileHeaderProps {
  profile: Profile;
}

function getHandleFromUrl(url: string, prefix = "@"): string {
  try {
    const { pathname } = new URL(url);
    const segments = pathname.split("/").filter(Boolean);
    const last = segments[segments.length - 1];
    return last ? `${prefix}${last}` : url;
  } catch {
    return url;
  }
}

interface SocialIconLinkProps {
  href: string;
  label: string;
  detail: string;
  external?: boolean;
  download?: boolean;
  children: React.ReactNode;
}

function SocialIconLink({
  href,
  label,
  detail,
  external = true,
  download = false,
  children,
}: SocialIconLinkProps) {
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      download={download || undefined}
      aria-label={`${label} ${detail}`}
      className="group relative inline-flex items-center justify-center p-1.5 -m-1.5 rounded-md text-zinc-400 hover:text-white hover:bg-white/10 focus-visible:text-white focus-visible:bg-white/10 focus-visible:outline-none transition-colors"
    >
      {children}

      {/* White speech-bubble tooltip on hover/focus */}
      <span
        role="tooltip"
        className="pointer-events-none absolute left-1/2 top-full mt-2.5 -translate-x-1/2 z-50 whitespace-nowrap rounded-md bg-white px-3 py-1.5 text-[13px] leading-tight shadow-lg shadow-black/40 opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 group-focus-visible:opacity-100 group-focus-visible:translate-y-0 transition-all duration-150"
      >
        {/* Small upward-pointing triangle */}
        <span
          className="absolute -top-1 left-1/2 -translate-x-1/2 h-2 w-2 rotate-45 bg-white"
          aria-hidden="true"
        />
        <span className="relative z-10 flex items-center gap-1.5">
          <span className="font-semibold text-zinc-900">{label}</span>
          <span className="font-mono text-[12px] text-zinc-500">{detail}</span>
        </span>
      </span>
    </a>
  );
}

export function ProfileHeader({ profile }: ProfileHeaderProps) {
  const githubHandle = getHandleFromUrl(profile.github, "@");
  const linkedinHandle = profile.linkedin
    ? getHandleFromUrl(profile.linkedin, "in/")
    : "";

  return (
    <header className="relative z-50" data-purpose="profile-header">
      {/* Animated Pixel-Art Rotating Earth + Orbiting Satellite (transparent space top merges with SpaceBackground) */}
      <PixelEarthBanner />

      {/* Solid Near-Black Profile Content Below Horizon */}
      <div className="bg-[#0a0a0a] px-5 sm:px-6 pb-6 pt-0.5">
        {/* Avatar Row (intentionally empty right side for minimalist look) */}
        <div className="relative -mt-16 sm:-mt-[72px] mb-4">
          <div className="relative w-32 h-32 sm:w-36 sm:h-36 rounded-full ring-4 ring-[#0a0a0a] border border-white/10 bg-[#141416] overflow-hidden select-none">
            <Image
              src={profile.avatar}
              alt={`${profile.name} profile photo`}
              fill
              sizes="(max-width: 640px) 128px, 144px"
              className="object-cover object-center"
              priority
            />
          </div>
        </div>

        {/* Name */}
        <h1 className="text-[26px] sm:text-[28px] font-bold tracking-tight text-zinc-100 leading-snug">
          {profile.name}
        </h1>

        {/* Concise Bio */}
        <p className="mt-3 text-[16px] sm:text-[17px] leading-[1.65] text-zinc-300">
          {profile.bio}
        </p>

        {/* Minimal Monochrome Social Icons + Hover Bubble Tooltips + "say hi!" */}
        <div className="mt-5 flex items-center gap-4 text-zinc-400">
          <SocialIconLink
            href={profile.github}
            label="GitHub"
            detail={githubHandle}
          >
            <GithubIcon className="w-[21px] h-[21px]" />
          </SocialIconLink>

          {profile.linkedin && (
            <SocialIconLink
              href={profile.linkedin}
              label="LinkedIn"
              detail={linkedinHandle}
            >
              <LinkedinIcon className="w-[21px] h-[21px]" />
            </SocialIconLink>
          )}

          <SocialIconLink
            href={`mailto:${profile.email}`}
            label="Email"
            detail={profile.email}
            external={false}
          >
            <Mail className="w-[21px] h-[21px]" />
          </SocialIconLink>

          {profile.cvUrl && (
            <SocialIconLink
              href={profile.cvUrl}
              label="CV"
              detail="Download PDF"
              download
            >
              <FileText className="w-[21px] h-[21px]" />
            </SocialIconLink>
          )}

          {/* Hand-drawn curved arrow + "say hi!" */}
          <div
            className="flex items-center gap-1.5 text-zinc-400 select-none ml-1"
            aria-hidden="true"
          >
            <svg
              width="36"
              height="18"
              viewBox="0 0 36 16"
              fill="none"
              className="text-zinc-500"
            >
              <path
                d="M34 9.5C24 14 14 13.5 3 6.5"
                stroke="currentColor"
                strokeWidth="1.25"
                strokeLinecap="round"
              />
              <path
                d="M7.5 4.8L2.5 6.2L4.8 10.8"
                stroke="currentColor"
                strokeWidth="1.25"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="font-handwriting text-[21px] tracking-wide text-zinc-400 -mt-1">
              lets connect!
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
