import type { Metadata } from "next";
import { portfolio } from "@/content/portfolio";
import { PortfolioChat } from "@/components/PortfolioChat";

export const metadata: Metadata = {
  title: `Chat — ${portfolio.profile.name}`,
  description: `Ask an AI assistant about ${portfolio.profile.name}'s portfolio, projects, technical skills, experience, and resume.`,
};

export default function ChatPage() {
  return <PortfolioChat profile={portfolio.profile} />;
}
