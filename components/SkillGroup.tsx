import React from "react";
import { SkillGroup as SkillGroupType } from "@/content/portfolio";
import { Chip } from "./ui/Chip";
import { cn } from "@/lib/utils";

export interface SkillGroupProps {
  group: SkillGroupType;
}

const CATEGORY_COLORS: Record<string, string> = {
  "Programming Languages": "bg-[#1D9BF0]",
  "Frontend Development": "bg-cyan-400",
  "Backend Development": "bg-emerald-400",
  "Database & Storage": "bg-purple-400",
  "AI & Machine Learning": "bg-rose-400",
  "DevOps & Tools": "bg-amber-400",
};

export function SkillGroup({ group }: SkillGroupProps) {
  const dotColor = CATEGORY_COLORS[group.group] || "bg-[#1D9BF0]";

  return (
    <div className="rounded-xl border border-[#2F3336] bg-[#0A0D10] p-3.5 space-y-2.5">
      <div className="flex items-center gap-2">
        <span className={cn("w-2 h-2 rounded-full shrink-0", dotColor)} />
        <h3 className="text-sm font-bold text-[#E7E9EA]">{group.group}</h3>
      </div>

      <div className="flex flex-wrap gap-1.5 pt-0.5">
        {group.skills.map((skill, index) => (
          <Chip key={index} variant="default" className="text-xs">
            {skill.name}
          </Chip>
        ))}
      </div>
    </div>
  );
}

