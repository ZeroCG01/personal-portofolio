"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Portfolio, Experience } from "@/content/portfolio";
import {
  ArrowUpRight,
  Code2,
  FolderCode,
  GraduationCap,
  Sparkles,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { GitHubContributions } from "./GitHubContributions";
import { SectionMascot } from "./SectionMascot";

export interface HomeSummaryProps {
  portfolio: Portfolio;
}

const SHORT_CATEGORY_LABELS: Record<string, string> = {
  "Programming Languages": "Languages",
  "Frontend Development": "Frontend",
  "Backend Development": "Backend",
  "Database & Storage": "Database",
  "AI & Machine Learning": "AI / ML",
  "DevOps & Tools": "Tools",
};

export function HomeSummary({ portfolio }: HomeSummaryProps) {
  const { profile, experience, projects, skills, certifications } = portfolio;
  const [openExpIds, setOpenExpIds] = useState<Record<string, boolean>>({});
  const [showAllProjects, setShowAllProjects] = useState(false);
  const [showAllCerts, setShowAllCerts] = useState(false);

  const initialProjects = projects.slice(0, 3);
  const extraProjects = projects.slice(3);

  const initialCerts = certifications.slice(0, 3);
  const extraCerts = certifications.slice(3);

  const toggleExp = (id: string) => {
    setOpenExpIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const workItems = experience.filter((item) => item.kind !== "education");
  const educationItems = experience.filter((item) => item.kind === "education");

  const renderTimelineEntry = (item: Experience) => {
    const isOpen = !!openExpIds[item.id];
    const isCurrent = item.end.toLowerCase() === "present";
    const initials = item.organization
      .split(" ")
      .filter((w) => w.length > 1)
      .map((w) => w[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();

    const RoleIcon =
      item.kind === "education"
        ? GraduationCap
        : item.kind === "training"
          ? Sparkles
          : Code2;

    const typeLabel =
      item.employmentType ||
      (item.kind === "education"
        ? "Education"
        : item.kind === "training"
          ? "Cohort"
          : "Internship");

    return (
      <div key={item.id} className="px-5 sm:px-6 py-5">
        {/* Top row: Circular org logo + bold organization name */}
        <div className="flex items-center gap-3 mb-3.5">
          {item.logo ? (
            <div
              className={`w-9 h-9 rounded-full ${
                item.logoBg || "bg-white"
              } ring-1 ring-white/15 overflow-hidden flex items-center justify-center p-1 shrink-0 shadow-sm`}
            >
              <Image
                src={item.logo}
                alt={`${item.organization} logo`}
                width={80}
                height={80}
                className="w-full h-full object-contain"
              />
            </div>
          ) : (
            <div
              className={`w-9 h-9 rounded-full bg-gradient-to-br ${
                item.badgeColor || "from-zinc-600 to-zinc-800"
              } ring-1 ring-white/15 flex items-center justify-center text-[11.5px] font-bold text-white shrink-0 shadow-sm`}
            >
              {initials}
            </div>
          )}
          <h3 className="text-[18px] font-semibold text-white tracking-tight">
            {item.organization}
          </h3>
        </div>

        {/* Role row with bordered mini icon + vertical rail + chevron */}
        <button
          type="button"
          onClick={() => toggleExp(item.id)}
          aria-expanded={isOpen}
          className="w-full text-left flex gap-3 group cursor-pointer focus:outline-none"
        >
          {/* Left rail aligned cleanly under the 36px org badge */}
          <div className="w-9 flex flex-col items-center shrink-0">
            <div className="w-7 h-7 rounded-md bg-white/[0.04] border border-white/[0.09] flex items-center justify-center text-zinc-400 group-hover:text-zinc-200 group-hover:border-white/20 transition-colors">
              <RoleIcon className="w-4 h-4" />
            </div>
            <div className="w-px flex-1 bg-white/[0.07] mt-2 min-h-[26px]" />
          </div>

          {/* Right content */}
          <div className="flex-1 min-w-0 pb-0.5">
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="text-[16.5px] font-semibold text-zinc-100 group-hover:text-white transition-colors leading-snug">
                  {item.role}
                </div>
                {/* Pipe-separated monospace metadata: Type | MM.YYYY - MM.YYYY | Duration */}
                <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[13.5px] text-zinc-400">
                  <span>{typeLabel}</span>
                  <span className="text-zinc-700">|</span>
                  <span className="font-mono text-[13px] text-zinc-400">
                    {item.start} - {isCurrent ? "Present" : item.end}
                  </span>
                  {item.duration && (
                    <>
                      <span className="text-zinc-700">|</span>
                      <span className="font-mono text-[13px] text-zinc-400">
                        {item.duration}
                      </span>
                    </>
                  )}
                </div>
              </div>

              <span className="text-zinc-500 group-hover:text-zinc-200 transition-colors mt-1 shrink-0">
                {isOpen ? (
                  <ChevronUp className="w-4 h-4" />
                ) : (
                  <ChevronDown className="w-4 h-4" />
                )}
              </span>
            </div>

            {/* Collapsed: concise summary | Expanded: replaced cleanly by bullet points at the same font size */}
            {!isOpen ? (
              item.description && (
                <p className="mt-3 text-[15px] sm:text-[15.5px] text-zinc-400 leading-[1.65]">
                  {item.description}
                </p>
              )
            ) : item.highlights && item.highlights.length > 0 ? (
              <ul className="mt-3 space-y-2.5 text-[15px] sm:text-[15.5px] text-zinc-300 leading-[1.65] list-disc list-outside pl-5 marker:text-zinc-500">
                {item.highlights.map((h, i) => (
                  <li key={i}>{h}</li>
                ))}
              </ul>
            ) : (
              item.description && (
                <p className="mt-3 text-[15px] sm:text-[15.5px] text-zinc-400 leading-[1.65]">
                  {item.description}
                </p>
              )
            )}
          </div>
        </button>
      </div>
    );
  };

  return (
    <div>
      {/* Starfield spacer strip right below TabBar — extra headroom keeps Experience Astro-Wolf fully visible when jumping */}
      <div
        className="h-10 sm:h-12 w-full bg-transparent border-b border-white/[0.08]"
        aria-hidden="true"
      />

      {/* 1. Experience Section (Work & Training only) */}
      <section className="relative bg-[#0a0a0a]" aria-labelledby="home-experience">
        <div className="relative px-5 sm:px-6 pt-5 pb-3.5 border-b border-white/[0.08]">
          <h2
            id="home-experience"
            className="text-[28px] sm:text-[31px] font-bold tracking-tight text-white leading-tight"
          >
            Experience
          </h2>
          <div className="absolute right-3 sm:right-5 bottom-0 z-30">
            <SectionMascot
              idleSrc="/mascots/experience-idle.webp"
              clickSrc="/mascots/experience-click.webp"
              alt="Astro-Wolf coding with a holographic laptop"
            />
          </div>
        </div>

        <div className="divide-y divide-white/[0.08]">
          {workItems.map(renderTimelineEntry)}
        </div>
      </section>

      {/* Thin transparent starfield spacer strip between Experience & Education */}
      {educationItems.length > 0 && (
        <>
          <div
            className="h-6 w-full bg-transparent border-y border-white/[0.08]"
            aria-hidden="true"
          />

          {/* 2. Separate Education Section (mascot brought forward on LEFT facing right) */}
          <section className="relative bg-[#0a0a0a]" aria-labelledby="home-education">
            <div className="relative px-5 sm:px-6 pt-5 pb-3.5 border-b border-white/[0.08]">
              <div className="absolute left-3 sm:left-4 bottom-0 z-30">
                <SectionMascot
                  idleSrc="/mascots/education-idle.webp"
                  clickSrc="/mascots/education-click.webp"
                  alt="Astro-Wolf wearing a graduation cap with diploma"
                  side="left"
                />
              </div>
              <h2
                id="home-education"
                className="pl-[102px] sm:pl-[122px] text-[28px] sm:text-[31px] font-bold tracking-tight text-white leading-tight"
              >
                Education
              </h2>
            </div>

            <div className="divide-y divide-white/[0.08]">
              {educationItems.map(renderTimelineEntry)}
            </div>
          </section>
        </>
      )}

      {/* Thin transparent starfield spacer strip between Education & Projects */}
      <div
        className="h-6 w-full bg-transparent border-y border-white/[0.08]"
        aria-hidden="true"
      />

      {/* 3. Projects Compact List (mascot brought forward on RIGHT facing left) */}
      <section className="relative bg-[#0a0a0a]" aria-labelledby="home-projects">
        <div className="relative px-5 sm:px-6 pt-5 pb-3.5 border-b border-white/[0.08]">
          <h2
            id="home-projects"
            className="text-[28px] sm:text-[31px] font-bold tracking-tight text-white leading-tight"
          >
            Projects
          </h2>
          <div className="absolute right-3 sm:right-5 bottom-0 z-30">
            <SectionMascot
              idleSrc="/mascots/projects-idle.webp"
              clickSrc="/mascots/projects-click.webp"
              alt="Astro-Wolf engineer holding a wrench next to a mini rocket"
            />
          </div>
        </div>

        <div className="divide-y divide-white/[0.08]">
          {initialProjects.map((project) => (
            <Link
              key={project.id}
              href={`/projects/${project.id}`}
              scroll={false}
              className="group px-5 sm:px-6 py-4.5 flex items-center justify-between gap-4 hover:bg-white/[0.03] transition-colors"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-9 h-9 rounded-lg bg-white/[0.03] border border-white/[0.09] flex items-center justify-center text-zinc-400 group-hover:text-zinc-100 group-hover:border-white/20 transition-colors shrink-0">
                  <FolderCode className="w-[18px] h-[18px]" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-[16.5px] font-semibold text-zinc-100 group-hover:text-white transition-colors truncate">
                    {project.title}
                  </h3>
                  <div className="text-[13.5px] font-mono text-zinc-500 mt-0.5">
                    {project.year}
                  </div>
                </div>
              </div>

              <ArrowUpRight className="w-4 h-4 text-zinc-500 group-hover:text-zinc-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
            </Link>
          ))}
        </div>

        {/* Remaining projects smoothly slide/unfold downward on "Show more" */}
        {extraProjects.length > 0 && (
          <div
            className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
              showAllProjects
                ? "grid-rows-[1fr] opacity-100"
                : "grid-rows-[0fr] opacity-0 pointer-events-none"
            }`}
            aria-hidden={!showAllProjects}
          >
            <div className="overflow-hidden">
              <div className="divide-y divide-white/[0.08] border-t border-white/[0.08]">
                {extraProjects.map((project) => (
                  <Link
                    key={project.id}
                    href={`/projects/${project.id}`}
                    scroll={false}
                    tabIndex={showAllProjects ? 0 : -1}
                    className="group px-5 sm:px-6 py-4.5 flex items-center justify-between gap-4 hover:bg-white/[0.03] transition-colors"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div className="w-9 h-9 rounded-lg bg-white/[0.03] border border-white/[0.09] flex items-center justify-center text-zinc-400 group-hover:text-zinc-100 group-hover:border-white/20 transition-colors shrink-0">
                        <FolderCode className="w-[18px] h-[18px]" />
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-[16.5px] font-semibold text-zinc-100 group-hover:text-white transition-colors truncate">
                          {project.title}
                        </h3>
                        <div className="text-[13.5px] font-mono text-zinc-500 mt-0.5">
                          {project.year}
                        </div>
                      </div>
                    </div>

                    <ArrowUpRight className="w-4 h-4 text-zinc-500 group-hover:text-zinc-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Centered toggle button that smoothly reveals/collapses remaining projects in place */}
        {extraProjects.length > 0 && (
          <div className="py-4.5 flex justify-center border-t border-white/[0.08]">
            <button
              type="button"
              onClick={() => setShowAllProjects((prev) => !prev)}
              aria-expanded={showAllProjects}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-[13.5px] font-medium text-zinc-300 hover:text-white bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.1] transition-colors cursor-pointer"
            >
              <span>{showAllProjects ? "Show less" : "Show more"}</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-300 ${
                  showAllProjects ? "rotate-180" : ""
                }`}
              />
            </button>
          </div>
        )}
      </section>

      {/* Thin transparent starfield spacer strip between Projects & Stack */}
      <div
        className="h-6 w-full bg-transparent border-b border-white/[0.08]"
        aria-hidden="true"
      />

      {/* 4. Tech Stack Summary (mascot brought forward on LEFT facing right) */}
      <section className="relative bg-[#0a0a0a]" aria-labelledby="home-stack">
        <div className="relative px-5 sm:px-6 pt-5 pb-3.5 border-b border-white/[0.08]">
          <div className="absolute left-3 sm:left-4 bottom-0 z-30">
            <SectionMascot
              idleSrc="/mascots/stack-idle.webp"
              clickSrc="/mascots/stack-click.webp"
              alt="Astro-Wolf floating in zero gravity with orbiting code cubes"
              side="left"
            />
          </div>
          <h2
            id="home-stack"
            className="pl-[102px] sm:pl-[122px] text-[28px] sm:text-[31px] font-bold tracking-tight text-white leading-tight"
          >
            Stack
          </h2>
        </div>

        <div className="px-5 sm:px-6 py-6">
          <div className="divide-y divide-white/[0.06]">
            {skills.map((group, idx) => {
              const num = String(idx + 1).padStart(2, "0");
              const shortLabel = SHORT_CATEGORY_LABELS[group.group] || group.group;
              return (
                <div
                  key={group.group}
                  className="py-4 first:pt-0 last:pb-0 grid grid-cols-1 sm:grid-cols-[160px_1fr] gap-2.5 sm:gap-4 items-start"
                >
                  <div className="font-mono text-[14px] text-zinc-500 pt-1">
                    <span className="text-zinc-600 mr-2">{num}</span>
                    <span>{shortLabel}</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <span
                        key={skill.name}
                        className="text-[13.5px] text-zinc-300 bg-white/[0.04] border border-white/[0.08] px-3 py-1.5 rounded-md hover:border-white/20 hover:text-white transition-colors"
                      >
                        {skill.name}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
          {/* Live Monochrome GitHub Contributions Graph (inside Stack section) */}
          <GitHubContributions githubUrl={profile.github} />
        </div>
      </section>

      {/* Thin transparent starfield spacer strip between Stack & Certifications */}
      {certifications && certifications.length > 0 && (
        <>
          <div
            className="h-6 w-full bg-transparent border-y border-white/[0.08]"
            aria-hidden="true"
          />

          {/* 5. Certifications Section (mascot brought forward on RIGHT facing left) */}
          <section className="relative bg-[#0a0a0a]" aria-labelledby="home-certifications">
            <div className="relative px-5 sm:px-6 pt-5 pb-3.5 border-b border-white/[0.08]">
              <h2
                id="home-certifications"
                className="text-[28px] sm:text-[31px] font-bold tracking-tight text-white leading-tight"
              >
                Certifications
              </h2>
              <div className="absolute right-3 sm:right-5 bottom-0 z-30">
                <SectionMascot
                  idleSrc="/mascots/certifications-idle.webp"
                  clickSrc="/mascots/certifications-click.webp"
                  alt="Astro-Wolf proudly holding a golden star trophy"
                />
              </div>
            </div>

            <div className="divide-y divide-white/[0.08]">
              {initialCerts.map((cert) => {
                const badgeText =
                  cert.badgeText ||
                  cert.issuer
                    .split(" ")
                    .map((w) => w[0])
                    .join("")
                    .slice(0, 2)
                    .toUpperCase();

                const RowContent = (
                  <>
                    {/* Left square issuer badge column separated by subtle dashed vertical border */}
                    <div className="w-[72px] sm:w-[80px] border-r border-dashed border-white/[0.1] flex items-center justify-center shrink-0 py-4">
                      {cert.logo ? (
                        <div
                          className={`w-10 h-10 rounded-lg ${
                            cert.logoBg || "bg-white"
                          } ring-1 ring-white/15 overflow-hidden flex items-center justify-center p-1 shadow-sm`}
                        >
                          <Image
                            src={cert.logo}
                            alt={`${cert.issuer} logo`}
                            width={80}
                            height={80}
                            className="w-full h-full object-contain"
                          />
                        </div>
                      ) : (
                        <div
                          data-preserve-color="true"
                          className={`w-10 h-10 rounded-lg flex items-center justify-center text-[11px] font-extrabold tracking-tight shadow-sm ${
                            cert.badgeBg || "bg-white text-zinc-900"
                          }`}
                        >
                          {badgeText}
                        </div>
                      )}
                    </div>

                    {/* Right title, @ issuer | date, and external arrow */}
                    <div className="flex-1 min-w-0 px-5 py-4.5 flex items-center justify-between gap-4">
                      <div className="min-w-0">
                        <h3 className="text-[16.5px] font-semibold text-zinc-100 group-hover:text-white transition-colors leading-snug">
                          {cert.title}
                        </h3>
                        <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[13.5px] text-zinc-400">
                          <span>@ {cert.issuer}</span>
                          <span className="text-zinc-700">|</span>
                          <span className="font-mono text-[13px] text-zinc-400">
                            {cert.date}
                          </span>
                        </div>
                      </div>

                      <ArrowUpRight className="w-4 h-4 text-zinc-500 group-hover:text-zinc-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
                    </div>
                  </>
                );

                return cert.credentialUrl ? (
                  <a
                    key={cert.id}
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-stretch hover:bg-white/[0.03] transition-colors"
                  >
                    {RowContent}
                  </a>
                ) : (
                  <div
                    key={cert.id}
                    className="group flex items-stretch hover:bg-white/[0.03] transition-colors"
                  >
                    {RowContent}
                  </div>
                );
              })}
            </div>

            {extraCerts.length > 0 && (
              <div
                className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                  showAllCerts
                    ? "grid-rows-[1fr] opacity-100"
                    : "grid-rows-[0fr] opacity-0 pointer-events-none"
                }`}
                aria-hidden={!showAllCerts}
              >
                <div className="overflow-hidden">
                  <div className="divide-y divide-white/[0.08] border-t border-white/[0.08]">
                    {extraCerts.map((cert) => {
                      const badgeText =
                        cert.badgeText ||
                        cert.issuer
                          .split(" ")
                          .map((w) => w[0])
                          .join("")
                          .slice(0, 2)
                          .toUpperCase();

                      const RowContent = (
                        <>
                          <div className="w-[72px] sm:w-[80px] border-r border-dashed border-white/[0.1] flex items-center justify-center shrink-0 py-4">
                            {cert.logo ? (
                              <div
                                className={`w-10 h-10 rounded-lg ${
                                  cert.logoBg || "bg-white"
                                } ring-1 ring-white/15 overflow-hidden flex items-center justify-center p-1 shadow-sm`}
                              >
                                <Image
                                  src={cert.logo}
                                  alt={`${cert.issuer} logo`}
                                  width={80}
                                  height={80}
                                  className="w-full h-full object-contain"
                                />
                              </div>
                            ) : (
                              <div
                                data-preserve-color="true"
                                className={`w-10 h-10 rounded-lg flex items-center justify-center text-[11px] font-extrabold tracking-tight shadow-sm ${
                                  cert.badgeBg || "bg-white text-zinc-900"
                                }`}
                              >
                                {badgeText}
                              </div>
                            )}
                          </div>

                          <div className="flex-1 min-w-0 px-5 py-4.5 flex items-center justify-between gap-4">
                            <div className="min-w-0">
                              <h3 className="text-[16.5px] font-semibold text-zinc-100 group-hover:text-white transition-colors leading-snug">
                                {cert.title}
                              </h3>
                              <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[13.5px] text-zinc-400">
                                <span>@ {cert.issuer}</span>
                                <span className="text-zinc-700">|</span>
                                <span className="font-mono text-[13px] text-zinc-400">
                                  {cert.date}
                                </span>
                              </div>
                            </div>

                            <ArrowUpRight className="w-4 h-4 text-zinc-500 group-hover:text-zinc-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
                          </div>
                        </>
                      );

                      return cert.credentialUrl ? (
                        <a
                          key={cert.id}
                          href={cert.credentialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          tabIndex={showAllCerts ? 0 : -1}
                          className="group flex items-stretch hover:bg-white/[0.03] transition-colors"
                        >
                          {RowContent}
                        </a>
                      ) : (
                        <div
                          key={cert.id}
                          className="group flex items-stretch hover:bg-white/[0.03] transition-colors"
                        >
                          {RowContent}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {extraCerts.length > 0 && (
              <div className="py-4.5 flex justify-center border-t border-white/[0.08]">
                <button
                  type="button"
                  onClick={() => setShowAllCerts((prev) => !prev)}
                  aria-expanded={showAllCerts}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-[13.5px] font-medium text-zinc-300 hover:text-white bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.1] transition-colors cursor-pointer"
                >
                  <span>{showAllCerts ? "Show less" : "Show more"}</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-300 ${
                      showAllCerts ? "rotate-180" : ""
                    }`}
                  />
                </button>
              </div>
            )}
          </section>
        </>
      )}
    </div>
  );
}
