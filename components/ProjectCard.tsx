"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Project } from "@/content/portfolio";
import { Chip } from "./ui/Chip";
import { Toast } from "./ui/Toast";
import { GithubIcon } from "./ui/Icons";
import { ExternalLink, Share2, FileText } from "lucide-react";

export interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const [toastMessage, setToastMessage] = useState("");
  const [showToast, setShowToast] = useState(false);

  // Generate initials for avatar badge
  const initials = project.title
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const handleShare = async () => {
    const shareUrl = project.liveUrl || project.repoUrl || window.location.href;
    const shareData = {
      title: project.title,
      text: project.description,
      url: shareUrl,
    };

    if (navigator.share && navigator.canShare && navigator.canShare(shareData)) {
      try {
        await navigator.share(shareData);
        setToastMessage("Project shared successfully!");
        setShowToast(true);
      } catch (err) {
        if ((err as Error).name !== "AbortError") {
          fallbackClipboard(shareUrl);
        }
      }
    } else {
      fallbackClipboard(shareUrl);
    }
  };

  const fallbackClipboard = async (url: string) => {
    try {
      await navigator.clipboard.writeText(url);
      setToastMessage("Link copied to clipboard!");
      setShowToast(true);
    } catch {
      setToastMessage(`Project link: ${url}`);
      setShowToast(true);
    }
  };

  return (
    <>
      <article
        id={project.id}
        className="scroll-mt-16 p-5 border-b border-white/[0.08] hover:bg-white/[0.02] transition-colors flex gap-3"
        data-purpose="tweet-project-card"
      >
        {/* Left Initials Avatar */}
        <div className="shrink-0">
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#1D9BF0] to-[#0A4D7A] flex items-center justify-center font-bold text-white text-sm shadow">
            {initials}
          </div>
        </div>

        {/* Card Body */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="font-bold text-[#E7E9EA] text-[15px] hover:underline cursor-pointer">
                {project.title}
              </span>
              <span className="text-xs text-[#8B98A5]">
                @{project.id} · {project.year}
              </span>
              {project.featured && (
                <Chip variant="accent">Featured</Chip>
              )}
            </div>
          </div>

          {/* Description */}
          <p className="text-[14px] text-[#E7E9EA] mt-1.5 leading-snug">
            {project.description}
          </p>

          {/* Tech Stack Chips */}
          {project.stack && project.stack.length > 0 && (
            <div className="flex flex-wrap gap-1.5 my-2.5">
              {project.stack.map((tech, idx) => (
                <Chip key={idx} variant="mono">
                  {tech}
                </Chip>
              ))}
            </div>
          )}

          {/* Project Preview Image */}
          {project.image && (
            <div className="mt-2 rounded-2xl overflow-hidden border border-[#2F3336] bg-[#0A0D10] relative aspect-video">
              <Image
                src={project.image.src}
                alt={project.image.alt}
                fill
                sizes="(max-width: 600px) 100vw, 600px"
                className="object-cover"
                loading="lazy"
              />
            </div>
          )}

          {/* Tweet Actions Bar */}
          <div className="flex items-center justify-between text-[#8B98A5] mt-3.5 max-w-[420px] text-xs">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 hover:text-[#1D9BF0] transition-colors group"
                aria-label={`View live demo of ${project.title}`}
              >
                <span className="p-1.5 rounded-full group-hover:bg-[#1D9BF0]/10">
                  <ExternalLink className="w-4 h-4" />
                </span>
                <span>Live Demo</span>
              </a>
            )}

            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 hover:text-emerald-400 transition-colors group"
                aria-label={`View GitHub repository for ${project.title}`}
              >
                <span className="p-1.5 rounded-full group-hover:bg-emerald-500/10">
                  <GithubIcon className="w-4 h-4" />
                </span>
                <span>GitHub</span>
              </a>
            )}

            {project.caseStudyUrl && (
              <a
                href={project.caseStudyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 hover:text-amber-400 transition-colors group"
                aria-label={`View case study for ${project.title}`}
              >
                <span className="p-1.5 rounded-full group-hover:bg-amber-500/10">
                  <FileText className="w-4 h-4" />
                </span>
                <span>Case Study</span>
              </a>
            )}

            <button
              type="button"
              onClick={handleShare}
              className="flex items-center gap-1.5 hover:text-[#1D9BF0] transition-colors group cursor-pointer"
              aria-label={`Share ${project.title}`}
            >
              <span className="p-1.5 rounded-full group-hover:bg-[#1D9BF0]/10">
                <Share2 className="w-4 h-4" />
              </span>
              <span>Share</span>
            </button>
          </div>
        </div>
      </article>

      <Toast
        message={toastMessage}
        isOpen={showToast}
        onClose={() => setShowToast(false)}
      />
    </>
  );
}
