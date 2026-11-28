import React from "react";
import { Experience } from "@/content/portfolio";
import { ExperienceItem } from "./ExperienceItem";
import { SectionHeading } from "./ui/SectionHeading";
import { Briefcase, GraduationCap, Users } from "lucide-react";

export interface ExperienceSectionProps {
  experience: Experience[];
}

export function ExperienceSection({ experience }: ExperienceSectionProps) {
  const workExp = experience.filter((e) => e.kind === "work");
  const educationExp = experience.filter(
    (e) => e.kind === "education" || e.kind === "training"
  );
  const leadershipExp = experience.filter(
    (e) => e.kind === "leadership" || e.kind === "activity"
  );

  return (
    <section
      id="experience"
      className="scroll-mt-16 bg-[#0a0a0a]"
      data-purpose="experience-timeline"
    >
      {/* 1. Professional Experience */}
      {workExp.length > 0 && (
        <>
          <SectionHeading
            icon={<Briefcase className="w-3.5 h-3.5 text-[#1D9BF0]" />}
            title="Professional Experience"
          />
          {workExp.map((item, index) => (
            <ExperienceItem
              key={item.id}
              item={item}
              isLast={index === workExp.length - 1}
            />
          ))}
        </>
      )}

      {/* 2. Education & Training */}
      {educationExp.length > 0 && (
        <>
          <SectionHeading
            icon={<GraduationCap className="w-3.5 h-3.5 text-emerald-400" />}
            title="Education & Training"
          />
          {educationExp.map((item, index) => (
            <ExperienceItem
              key={item.id}
              item={item}
              isLast={index === educationExp.length - 1}
            />
          ))}
        </>
      )}

      {/* 3. Leadership & Activities */}
      {leadershipExp.length > 0 && (
        <>
          <SectionHeading
            icon={<Users className="w-3.5 h-3.5 text-purple-400" />}
            title="Leadership & Activities"
          />
          {leadershipExp.map((item, index) => (
            <ExperienceItem
              key={item.id}
              item={item}
              isLast={index === leadershipExp.length - 1}
            />
          ))}
        </>
      )}
    </section>
  );
}

