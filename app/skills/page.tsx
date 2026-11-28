import type { Metadata } from "next";
import { portfolio } from "@/content/portfolio";
import { SkillsSection } from "@/components/SkillsSection";

export const metadata: Metadata = {
  title: `Skills — ${portfolio.profile.name}`,
  description: `Technical stack and core engineering competencies of ${portfolio.profile.name}.`,
};

export default function SkillsPage() {
  return <SkillsSection skills={portfolio.skills} />;
}
