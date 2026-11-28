"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Project } from "@/content/portfolio";
import { Chip } from "./ui/Chip";
import { Toast } from "./ui/Toast";
import { GithubIcon } from "./ui/Icons";
import {
  ExternalLink,
  Share2,
  ChevronDown,
  ChevronUp,
  Sparkles,
  CheckCircle,
  AlertTriangle,
  Layers,
} from "lucide-react";

export interface FeaturedProjectProps {
  project: Project;
}

export function FeaturedProject({ project }: FeaturedProjectProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [showToast, setShowToast] = useState(false);

  const handleShare = async () => {
    const shareUrl = project.liveUrl || project.repoUrl || window.location.href;
    const shareData = {
      title: `${project.title} — Featured Project`,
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
        className="scroll-mt-16 p-5 border-b border-white/[0.08] bg-[#0a0a0a] hover:bg-white/[0.02] transition-colors flex gap-3"
        data-purpose="featured-project-card"
      >
        {/* Left Avatar Badge */}
        <div className="shrink-0">
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center font-bold text-white text-sm shadow">
            PP
          </div>
        </div>

        {/* Card Body */}
        <div className="flex-1 min-w-0">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="font-bold text-[#E7E9EA] text-[16px] hover:underline cursor-pointer flex items-center gap-1.5">
                {project.title}
                <Sparkles className="w-4 h-4 text-[#1D9BF0]" />
              </span>
              <span className="text-xs text-[#8B98A5]">
                @{project.id} · {project.year}
              </span>
              <Chip variant="accent">Featured Project</Chip>
            </div>
          </div>

          {/* Description */}
          <p className="text-[14px] text-[#E7E9EA] mt-2 leading-relaxed">
            {project.description}
          </p>

          {/* Tech Stack Chips */}
          {project.stack && project.stack.length > 0 && (
            <div className="flex flex-wrap gap-1.5 my-3">
              {project.stack.map((tech, idx) => (
                <Chip key={idx} variant="mono">
                  {tech}
                </Chip>
              ))}
            </div>
          )}

          {/* Featured Preview Visual — Mobile Mockup Showcase */}
          {project.image && (
            <div className="mt-2 rounded-2xl overflow-hidden border border-[#2F3336] relative shadow-lg h-64 flex items-center justify-center bg-gradient-to-b from-[#0F172A] via-[#0D1B2A] to-[#020617]">
              {/* Ambient glow behind phone */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none" aria-hidden="true">
                <div className="w-36 h-52 rounded-full bg-[#1D9BF0]/10 blur-3xl" />
                <div className="absolute w-24 h-32 rounded-full bg-cyan-500/5 blur-2xl translate-y-4" />
              </div>
              {/* Phone screenshot — centered, object-contain, not cropped */}
              <div className="relative z-10 drop-shadow-[0_4px_32px_rgba(29,155,240,0.30)]">
                <Image
                  src={project.image.src}
                  alt={project.image.alt}
                  width={project.image.width}
                  height={project.image.height}
                  className="rounded-2xl object-contain max-h-56 w-auto"
                  priority
                />
              </div>
            </div>
          )}

          {/* Technical Details Accordion Toggle */}
          <div className="mt-3">
            <button
              type="button"
              onClick={() => setIsExpanded(!isExpanded)}
              className="w-full flex items-center justify-between py-2 px-3 rounded-xl bg-[#16181C] border border-[#2F3336] text-xs font-semibold text-[#1D9BF0] hover:bg-[#202327] transition-colors cursor-pointer"
              aria-expanded={isExpanded}
            >
              <span className="flex items-center gap-1.5">
                <Layers className="w-4 h-4" />
                {isExpanded
                  ? "Hide Technical Architecture & Details"
                  : "View Technical Architecture & Details"}
              </span>
              {isExpanded ? (
                <ChevronUp className="w-4 h-4" />
              ) : (
                <ChevronDown className="w-4 h-4" />
              )}
            </button>

            {/* Expandable Technical Detail Content */}
            {isExpanded && (
              <div className="mt-2.5 p-3.5 rounded-xl border border-[#2F3336] bg-[#0A0D10] text-xs space-y-3.5 animate-in fade-in duration-200">
                {/* Problem & Solution */}
                {project.problem && (
                  <div>
                    <h4 className="font-semibold text-rose-400 flex items-center gap-1.5 mb-1">
                      <AlertTriangle className="w-3.5 h-3.5" /> Problem
                    </h4>
                    <p className="text-gray-300 leading-relaxed">
                      {project.problem}
                    </p>
                  </div>
                )}

                {project.solution && (
                  <div>
                    <h4 className="font-semibold text-emerald-400 flex items-center gap-1.5 mb-1">
                      <CheckCircle className="w-3.5 h-3.5" /> Solution
                    </h4>
                    <p className="text-gray-300 leading-relaxed">
                      {project.solution}
                    </p>
                  </div>
                )}

                {/* Personal Contribution */}
                {project.contribution && project.contribution.length > 0 && (
                  <div>
                    <h4 className="font-semibold text-[#1D9BF0] mb-1">
                      Key Contributions:
                    </h4>
                    <ul className="list-disc list-outside pl-4 space-y-1 text-gray-300">
                      {project.contribution.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Technical Architecture */}
                {project.technicalDetails &&
                  project.technicalDetails.length > 0 && (
                    <div>
                      <h4 className="font-semibold text-purple-400 mb-1">
                        Technical Architecture:
                      </h4>
                      <ul className="list-disc list-outside pl-4 space-y-1 text-gray-300 font-mono text-[11px]">
                        {project.technicalDetails.map((item, idx) => (
                          <li key={idx}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                {/* Challenges & Outcomes */}
                {project.challenges && project.challenges.length > 0 && (
                  <div>
                    <h4 className="font-semibold text-amber-400 mb-1">
                      Technical Challenges:
                    </h4>
                    <ul className="list-disc list-outside pl-4 space-y-1 text-gray-300">
                      {project.challenges.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {project.outcomes && project.outcomes.length > 0 && (
                  <div>
                    <h4 className="font-semibold text-emerald-400 mb-1">
                      Outcomes:
                    </h4>
                    <ul className="list-disc list-outside pl-4 space-y-1 text-gray-300">
                      {project.outcomes.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </div>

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
