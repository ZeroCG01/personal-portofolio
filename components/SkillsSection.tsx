import React from "react";
import { SkillGroup as SkillGroupType } from "@/content/portfolio";
import { SkillGroup } from "./SkillGroup";
import { SectionHeading } from "./ui/SectionHeading";
import { Cpu } from "lucide-react";

export interface SkillsSectionProps {
  skills: SkillGroupType[];
}

export function SkillsSection({ skills }: SkillsSectionProps) {
  return (
    <section
      id="skills"
      className="scroll-mt-28"
      data-purpose="technical-skills"
    >
      <SectionHeading
        icon={<Cpu className="w-3.5 h-3.5 text-[#1D9BF0]" />}
        title="Technical Stack &amp; Core Competencies"
      />

      <div className="p-4 border-b border-[#2F3336] space-y-3.5">
        {skills.map((group, index) => (
          <SkillGroup key={index} group={group} />
        ))}
      </div>
    </section>
  );
}

