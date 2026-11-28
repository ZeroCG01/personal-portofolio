import React from "react";
import { cn } from "@/lib/utils";

export interface SectionHeadingProps {
  icon?: React.ReactNode;
  title: string;
  className?: string;
}

export function SectionHeading({
  icon,
  title,
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "px-4 py-2.5 bg-[#080808] border-b border-[#2F3336] flex items-center gap-2 text-xs font-semibold text-[#8B98A5]",
        className
      )}
    >
      {icon}
      <span>{title}</span>
    </div>
  );
}

