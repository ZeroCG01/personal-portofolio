import type { Metadata } from "next";
import { Inter, Caveat } from "next/font/google";
import "./globals.css";
import { portfolio } from "@/content/portfolio";
import { SpaceBackground } from "@/components/SpaceBackground";
import { ProfileHeader } from "@/components/ProfileHeader";
import { TabBar } from "@/components/TabBar";
import { Footer } from "@/components/Footer";
import { ChatProvider } from "@/components/ChatProvider";
import { SpaceLoader } from "@/components/SpaceLoader";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
  weight: ["500", "600"],
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: `${portfolio.profile.name} — ${portfolio.profile.title}`,
  description: portfolio.profile.bio,
  keywords: [
    "Muhammad Alif Ramadhani",
    "Software Engineer",
    "Full Stack Developer",
    "Backend Engineer",
    "AI Integration",
    "Web Development",
    "Next.js",
    "Portfolio",
  ],
  authors: [{ name: portfolio.profile.name, url: siteUrl }],
  creator: portfolio.profile.name,
  openGraph: {
    type: "profile",
    locale: "en_US",
    url: siteUrl,
    title: `${portfolio.profile.name} — ${portfolio.profile.title}`,
    description: portfolio.profile.bio,
    siteName: `${portfolio.profile.name} Portfolio`,
    images: [
      {
        url: "/banner.svg",
        width: 1200,
        height: 400,
        alt: `${portfolio.profile.name} Banner`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${portfolio.profile.name} — ${portfolio.profile.title}`,
    description: portfolio.profile.bio,
    images: ["/banner.svg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: portfolio.profile.name,
    jobTitle: portfolio.profile.title,
    description: portfolio.profile.bio,
    url: siteUrl,
    sameAs: [
      portfolio.profile.github,
      portfolio.profile.linkedin,
    ].filter(Boolean),
  };

  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <head />
      <body
        className={`${inter.variable} ${caveat.variable} bg-[#09090b] text-[#f4f4f5] min-h-screen selection:bg-white/20 selection:text-white`}
        suppressHydrationWarning
      >
        {/* Hide splash loader pre-paint if already seen this session or reduced motion is enabled */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){try{if(sessionStorage.getItem('alif_portfolio_splash_v1')==='1'||window.matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.dataset.splashDone='1';}}catch(e){}})();",
          }}
        />

        {/* Once-per-session Space Loading Screen with Jetpack Astro-Wolf */}
        <SpaceLoader />

        {/* Crisp Outer Space Starfield + Occasional Shooting Stars */}
        <SpaceBackground />

        {/* JSON-LD in body avoids hydration mismatch from browser extensions injecting into <head> */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        <ChatProvider profile={portfolio.profile}>
          <main
            className="w-full max-w-[680px] border-x border-white/[0.08] min-h-screen flex flex-col relative z-10"
            data-purpose="portfolio-single-column"
          >
            {/* Persistent Profile Header (keeps Pixel Earth & Satellite smoothly animating across tabs) */}
            <ProfileHeader profile={portfolio.profile} />

            {/* Feed Container (transparent wrapper allows starfield spacer strips to shine through) */}
            <div className="flex-1 flex flex-col">
              <TabBar />
              <div className="flex-1">{children}</div>
              <Footer profile={portfolio.profile} />
            </div>
          </main>
        </ChatProvider>
      </body>
    </html>
  );
}

