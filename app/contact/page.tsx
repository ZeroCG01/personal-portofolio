import type { Metadata } from "next";
import { portfolio } from "@/content/portfolio";
import { ContactSection } from "@/components/ContactSection";

export const metadata: Metadata = {
  title: `Contact — ${portfolio.profile.name}`,
  description: `Get in touch with ${portfolio.profile.name} for software engineering roles or collaborations.`,
};

export default function ContactPage() {
  return <ContactSection profile={portfolio.profile} />;
}
