import { portfolio } from "@/content/portfolio";
import { HomeSummary } from "@/components/HomeSummary";

export default function HomePage() {
  return <HomeSummary portfolio={portfolio} />;
}
