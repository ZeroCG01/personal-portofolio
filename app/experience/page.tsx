import type { Metadata } from "next";
import { portfolio } from "@/content/portfolio";
import { ExperienceSection } from "@/components/ExperienceSection";

export const metadata: Metadata = {
  title: `Experience — ${portfolio.profile.name}`,
  description: `Work experience, education, and leadership history of ${portfolio.profile.name}.`,
};

export default function ExperiencePage() {
  return <ExperienceSection experience={portfolio.experience} />;
}
