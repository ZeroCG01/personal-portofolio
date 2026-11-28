import React from "react";
import Image from "next/image";
import { Experience } from "@/content/portfolio";
import { Chip } from "./ui/Chip";

export interface ExperienceItemProps {
  item: Experience;
  isLast?: boolean;
}

export function ExperienceItem({ item, isLast = false }: ExperienceItemProps) {
  // Generate 2-letter initials for avatar badge
  const initials = item.organization
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const isCurrent = item.end.toLowerCase() === "present";

  return (
    <article className="p-4 border-b border-[#2F3336] hover:bg-[#16181C]/40 transition-colors flex gap-3">
      {/* Timeline indicator & avatar */}
      <div className="shrink-0 flex flex-col items-center">
        {item.logo ? (
          <div
            className={`w-10 h-10 rounded-full ${
              item.logoBg || "bg-white"
            } border border-white/15 overflow-hidden flex items-center justify-center p-1 shadow`}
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
          <div className="w-10 h-10 rounded-full bg-[#1D9BF0]/15 border border-[#1D9BF0]/40 flex items-center justify-center font-bold text-[#1D9BF0] text-sm shadow">
            {initials}
          </div>
        )}
        {!isLast && <div className="w-0.5 flex-1 bg-[#2F3336] my-2" />}
      </div>

      {/* Experience Body */}
      <div className="flex-1 pb-2">
        <div className="flex items-center justify-between flex-wrap gap-1">
          <div>
            <h3 className="font-bold text-[#E7E9EA] text-[15px]">
              {item.role}
            </h3>
            <div className="text-xs text-[#8B98A5]">
              {item.organizationUrl ? (
                <a
                  href={item.organizationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#1D9BF0] hover:underline"
                >
                  @{item.organization}
                </a>
              ) : (
                <span>@{item.organization}</span>
              )}{" "}
              · {item.start} - {isCurrent ? "Present" : item.end}
            </div>
          </div>

          {isCurrent && (
            <Chip variant="success">Current</Chip>
          )}
        </div>

        {item.description && (
          <p className="mt-2 text-[14px] text-gray-300 leading-snug">
            {item.description}
          </p>
        )}

        {item.highlights && item.highlights.length > 0 && (
          <ul className="mt-2 text-[13px] text-gray-300 space-y-1.5 list-disc list-outside pl-4">
            {item.highlights.map((highlight, idx) => (
              <li key={idx}>{highlight}</li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}

