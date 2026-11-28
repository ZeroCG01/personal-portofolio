import type { Metadata } from "next";
import { portfolio } from "@/content/portfolio";
import { ProjectsSection } from "@/components/ProjectsSection";

export const metadata: Metadata = {
  title: `Projects — ${portfolio.profile.name}`,
  description: `Detailed engineering breakdown of projects built by ${portfolio.profile.name}.`,
};

export default function ProjectsPage() {
  return <ProjectsSection projects={portfolio.projects} />;
}
