import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Project } from "@/content/portfolio";
import { ArrowUpRight } from "lucide-react";

export interface ProjectsSectionProps {
  projects: Project[];
}

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  return (
    <section
      id="projects"
      className="bg-[#0a0a0a]"
      data-purpose="projects-grid"
    >
      {/* 2-Column Hairline Grid matching zickrian.dev/projects */}
      <div className="grid grid-cols-1 sm:grid-cols-2">
        {projects.map((project, index) => {
          const isPortrait = project.image.height > project.image.width;
          const isLeftCol = index % 2 === 0;

          return (
            <Link
              key={project.id}
              href={`/projects/${project.id}`}
              scroll={false}
              className={`group p-5 hover:bg-white/[0.025] transition-colors flex flex-col border-b border-white/[0.08] ${
                isLeftCol ? "sm:border-r sm:border-white/[0.08]" : ""
              }`}
            >
              {/* Framed 16:10 Project Thumbnail */}
              <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden border border-white/[0.08] bg-gradient-to-br from-[#1f2937] via-[#131720] to-[#0c0e14] p-3 flex items-center justify-center mb-4">
                {/* Soft subtle radial highlight inside thumbnail frame */}
                <div
                  className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(255,255,255,0.08),transparent_65%)] pointer-events-none"
                  aria-hidden="true"
                />

                {isPortrait ? (
                  <div className="relative z-10 h-full flex items-center justify-center drop-shadow-[0_10px_24px_rgba(0,0,0,0.65)]">
                    <Image
                      src={project.image.src}
                      alt={project.image.alt}
                      width={project.image.width}
                      height={project.image.height}
                      className="h-full w-auto object-contain rounded-lg border border-white/10 group-hover:scale-[1.03] transition-transform duration-300"
                      priority={index < 2}
                    />
                  </div>
                ) : (
                  <div className="relative z-10 w-full h-full rounded-lg overflow-hidden border border-white/10 shadow-xl shadow-black/60">
                    <Image
                      src={project.image.src}
                      alt={project.image.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, 320px"
                      className="object-cover group-hover:scale-[1.03] transition-transform duration-300"
                      priority={index < 2}
                    />
                  </div>
                )}

                {project.featured && (
                  <span className="absolute top-2.5 right-2.5 z-20 inline-flex items-center rounded-full bg-zinc-950/85 backdrop-blur-sm border border-white/15 px-2.5 py-0.5 text-[11px] font-medium text-zinc-200 shadow-md">
                    Featured
                  </span>
                )}
              </div>

              {/* Title + Diagonal Arrow */}
              <div className="flex items-start justify-between gap-2.5">
                <h2 className="text-[17px] font-semibold text-zinc-100 group-hover:text-white leading-snug transition-colors">
                  {project.title}
                </h2>
                <ArrowUpRight className="w-4 h-4 text-zinc-500 group-hover:text-zinc-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0 mt-1" />
              </div>

              {/* Concise 2-Line Description */}
              <p className="mt-2 text-[14px] text-zinc-400 leading-[1.6] line-clamp-2 flex-1">
                {project.description}
              </p>

              {/* Compact Monochrome Year & Stack Tags */}
              <div className="mt-3.5 flex flex-wrap gap-1.5">
                <span className="font-mono text-[12px] text-zinc-400 bg-white/[0.04] border border-white/[0.09] px-2 py-0.5 rounded-md">
                  {project.year}
                </span>
                {project.stack.slice(0, 4).map((tech, idx) => (
                  <span
                    key={idx}
                    className="font-mono text-[12px] text-zinc-400 bg-white/[0.04] border border-white/[0.09] px-2 py-0.5 rounded-md"
                  >
                    {tech}
                  </span>
                ))}
                {project.stack.length > 4 && (
                  <span className="font-mono text-[12px] text-zinc-500 px-1.5 py-0.5">
                    +{project.stack.length - 4}
                  </span>
                )}
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
