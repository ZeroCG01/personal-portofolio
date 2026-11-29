import React from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { portfolio } from "@/content/portfolio";
import { GithubIcon } from "@/components/ui/Icons";
import { ScrollToTabBar } from "@/components/ScrollToTabBar";
import { ArrowLeft, ExternalLink } from "lucide-react";

interface ProjectDetailPageProps {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return portfolio.projects.map((project) => ({
    id: project.id,
  }));
}

export async function generateMetadata({
  params,
}: ProjectDetailPageProps): Promise<Metadata> {
  const { id } = await params;
  const project = portfolio.projects.find((p) => p.id === id);

  if (!project) {
    return { title: `Project Not Found — ${portfolio.profile.name}` };
  }

  return {
    title: `${project.title} — ${portfolio.profile.name}`,
    description: project.description,
  };
}

export default async function ProjectDetailPage({
  params,
}: ProjectDetailPageProps) {
  const { id } = await params;
  const project = portfolio.projects.find((p) => p.id === id);

  if (!project) {
    notFound();
  }

  const isPortrait = project.image.height > project.image.width;

  return (
    <article className="bg-[#0a0a0a]" data-purpose="project-detail">
      <ScrollToTabBar />
      {/* Top Back Navigation Strip */}
      <div className="px-5 sm:px-6 py-4 border-b border-white/[0.08] flex items-center justify-between gap-3">
        <Link
          href="/projects"
          scroll={false}
          className="inline-flex items-center gap-2 text-[14px] text-zinc-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Projects</span>
        </Link>

        <span className="font-mono text-[12.5px] text-zinc-500">
          {project.year}
          {project.category ? ` · ${project.category}` : ""}
        </span>
      </div>

      {/* Main Overview */}
      <div className="px-5 sm:px-6 py-6 space-y-5">
        <div>
          <h1 className="text-[24px] sm:text-[28px] font-bold tracking-tight text-white leading-snug">
            {project.title}
          </h1>
          <p className="mt-3 text-[15.5px] text-zinc-300 leading-[1.68]">
            {project.description}
          </p>
        </div>

        {/* Action Links */}
        {(project.liveUrl ||
          project.repoUrl ||
          (project.repoLinks && project.repoLinks.length > 0)) && (
          <div className="flex flex-wrap items-center gap-2.5">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-zinc-100 hover:bg-white text-zinc-950 text-[13.5px] font-semibold transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Live Demo</span>
              </a>
            )}
            {project.repoLinks && project.repoLinks.length > 0 ? (
              project.repoLinks.map((repo) => (
                <a
                  key={repo.href}
                  href={repo.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.12] text-zinc-100 text-[13.5px] font-medium transition-colors"
                >
                  <GithubIcon className="w-4 h-4" />
                  <span>{repo.label}</span>
                </a>
              ))
            ) : project.repoUrl ? (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.12] text-zinc-100 text-[13.5px] font-medium transition-colors"
              >
                <GithubIcon className="w-4 h-4" />
                <span>GitHub Repository</span>
              </a>
            ) : null}
          </div>
        )}

        {/* Full Preview Frame */}
        <div className="rounded-2xl overflow-hidden border border-white/[0.1] bg-gradient-to-br from-[#1b2434] via-[#11141c] to-[#0a0c10] p-4 sm:p-5 flex items-center justify-center">
          {isPortrait ? (
            <div className="h-[340px] sm:h-[380px] flex items-center justify-center drop-shadow-[0_14px_32px_rgba(0,0,0,0.7)]">
              <Image
                src={project.image.src}
                alt={project.image.alt}
                width={project.image.width}
                height={project.image.height}
                className="h-full w-auto object-contain rounded-2xl border border-white/15"
                priority
              />
            </div>
          ) : (
            <div className="relative w-full aspect-video rounded-xl overflow-hidden border border-white/10 shadow-2xl">
              <Image
                src={project.image.src}
                alt={project.image.alt}
                fill
                sizes="(max-width: 680px) 100vw, 640px"
                className="object-cover"
                priority
              />
            </div>
          )}
        </div>

        {/* Full Tech Stack */}
        {project.stack && project.stack.length > 0 && (
          <div className="pt-1">
            <h2 className="font-mono text-[12px] uppercase tracking-wider text-zinc-500 mb-2.5">
              Tech Stack
            </h2>
            <div className="flex flex-wrap gap-2">
              {project.stack.map((tech, idx) => (
                <span
                  key={idx}
                  className="font-mono text-[13px] text-zinc-300 bg-white/[0.04] border border-white/[0.09] px-3 py-1 rounded-md"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Detailed Engineering Breakdown Sections */}
      {(project.problem ||
        project.solution ||
        (project.contribution && project.contribution.length > 0) ||
        (project.technicalDetails && project.technicalDetails.length > 0) ||
        (project.challenges && project.challenges.length > 0) ||
        (project.outcomes && project.outcomes.length > 0)) && (
        <div className="divide-y divide-white/[0.08] border-t border-white/[0.08]">
          {project.problem && (
            <section className="px-5 sm:px-6 py-5">
              <h2 className="text-[17px] font-semibold text-white mb-2">
                Problem
              </h2>
              <p className="text-[15px] text-zinc-400 leading-[1.68]">
                {project.problem}
              </p>
            </section>
          )}

          {project.solution && (
            <section className="px-5 sm:px-6 py-5">
              <h2 className="text-[17px] font-semibold text-white mb-2">
                Solution
              </h2>
              <p className="text-[15px] text-zinc-400 leading-[1.68]">
                {project.solution}
              </p>
            </section>
          )}

          {project.contribution && project.contribution.length > 0 && (
            <section className="px-5 sm:px-6 py-5">
              <h2 className="text-[17px] font-semibold text-white mb-2.5">
                Key Contributions
              </h2>
              <ul className="space-y-2 text-[15px] text-zinc-300 leading-[1.65] list-disc list-outside pl-5 marker:text-zinc-500">
                {project.contribution.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </section>
          )}

          {project.technicalDetails && project.technicalDetails.length > 0 && (
            <section className="px-5 sm:px-6 py-5">
              <h2 className="text-[17px] font-semibold text-white mb-2.5">
                Technical Architecture
              </h2>
              <ul className="space-y-2 text-[14.5px] font-mono text-zinc-300 leading-[1.65] list-disc list-outside pl-5 marker:text-zinc-500">
                {project.technicalDetails.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </section>
          )}

          {project.challenges && project.challenges.length > 0 && (
            <section className="px-5 sm:px-6 py-5">
              <h2 className="text-[17px] font-semibold text-white mb-2.5">
                Technical Challenges
              </h2>
              <ul className="space-y-2 text-[15px] text-zinc-400 leading-[1.65] list-disc list-outside pl-5 marker:text-zinc-500">
                {project.challenges.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </section>
          )}

          {project.outcomes && project.outcomes.length > 0 && (
            <section className="px-5 sm:px-6 py-5">
              <h2 className="text-[17px] font-semibold text-white mb-2.5">
                Outcomes &amp; Impact
              </h2>
              <ul className="space-y-2 text-[15px] text-zinc-300 leading-[1.65] list-disc list-outside pl-5 marker:text-zinc-500">
                {project.outcomes.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </section>
          )}
        </div>
      )}
    </article>
  );
}
