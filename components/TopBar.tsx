import React from "react";

export interface TopBarProps {
  name: string;
  projectCount: number;
}

export function TopBar({ name, projectCount }: TopBarProps) {
  return (
    <header
      className="sticky top-0 z-50 bg-black/85 backdrop-blur-md border-b border-[#2F3336] px-4 py-2 flex items-center justify-between"
      data-purpose="sticky-top-bar"
    >
      <div className="flex flex-col">
        <h1 className="text-lg font-bold leading-tight tracking-tight text-[#E7E9EA]">
          {name}
        </h1>
        <span className="text-xs text-[#8B98A5] font-normal leading-none mt-0.5">
          {projectCount} {projectCount === 1 ? "Project" : "Projects"}
        </span>
      </div>
    </header>
  );
}

