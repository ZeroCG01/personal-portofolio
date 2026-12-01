export type Link = {
  label: string;
  href: string;
};

export type Profile = {
  name: string;
  handle?: string;
  title: string;
  bio: string;
  location?: string;
  technicalHighlights: string[];
  website?: Link;
  github: string;
  linkedin?: string;
  email: string;
  avatar: string;
  banner: string;
  cvUrl: string;
  openToWork?: boolean;
};

export type Project = {
  id: string;
  title: string;
  year: number;
  category?: string;
  featured?: boolean;
  description: string;
  problem?: string;
  solution?: string;
  contribution?: string[];
  technicalDetails?: string[];
  challenges?: string[];
  outcomes?: string[];
  image: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  stack: string[];
  liveUrl?: string;
  repoUrl?: string;
  repoLinks?: Link[];
  caseStudyUrl?: string;
};

export type ExperienceKind =
  | "work"
  | "education"
  | "training"
  | "leadership"
  | "activity";

export type Experience = {
  id: string;
  organization: string;
  role: string;
  kind: ExperienceKind;
  employmentType?: string;
  start: string;
  end: string | "present";
  duration?: string;
  badgeColor?: string;
  logo?: string;
  logoBg?: string;
  description?: string;
  highlights: string[];
  organizationUrl?: string;
};

export type SkillCategory =
  | "Programming Languages"
  | "Frontend Development"
  | "Backend Development"
  | "Database & Storage"
  | "AI & Machine Learning"
  | "DevOps & Tools";

export type SkillGroup = {
  group: SkillCategory;
  skills: {
    name: string;
  }[];
};

export type Certification = {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialUrl?: string;
  badgeText?: string;
  badgeBg?: string;
  logo?: string;
  logoBg?: string;
};

export type Portfolio = {
  profile: Profile;
  projects: Project[];
  experience: Experience[];
  skills: SkillGroup[];
  certifications: Certification[];
};

export const portfolio: Portfolio = {
  profile: {
    name: "Muhammad Alif Ramadhani",
    handle: "aliframadhani",
    title: "Full-Stack Web Developer | Software Developer",
    bio: "Informatics Engineering fresh graduate (GPA 3.75) focused on Full-Stack Web Development. I build end-to-end applications with React, Node.js, Express.js, Laravel, and FastAPI—backed by MySQL, PostgreSQL/Supabase, and practical AI/NLP integrations.",
    location: "Bekasi, West Java, Indonesia",
    technicalHighlights: [
      "Full-Stack Web Development",
      "REST API & Clean Architecture",
      "MySQL & PostgreSQL / Supabase",
      "AI & Hybrid NLP Integration",
      "React & Mobile (Expo)",
    ],
    website: {
      label: "github.com/ZeroCG01",
      href: "https://github.com/ZeroCG01",
    },
    github: "https://github.com/ZeroCG01",
    linkedin: "https://www.linkedin.com/in/muhammadaliframadhani",
    email: "muhalif1604@gmail.com",
    avatar: "/avatar.jpg",
    banner: "/banner-earth.jpg",
    cvUrl: "/CV_Muhammad Alif Ramadhani.pdf",
    openToWork: true,
  },

  projects: [
    {
      id: "pelesir-palembang",
      title: "TanyaKito — Palembang Tourism Mobile App",
      year: 2026,
      category: "Mobile & AI Application (Final-Year Project)",
      featured: true,
      description:
        "A cross-platform Palembang tourism mobile app featuring a hybrid chatbot architecture combining local NLP (XLM-RoBERTa), RAG, and LLMs with an Early-Exit Guardrail.",
      problem:
        "Tourists visiting Palembang often struggle to find accurate local travel info, culinary recommendations, and reliable guidance without facing high LLM latency, hallucinations, or expensive API usage.",
      solution:
        "Built a cross-platform React Native & Expo mobile application powered by a hybrid NLP + RAG + LLM microservice on FastAPI with an Early-Exit Guardrail mechanism.",
      contribution: [
        "Architected end-to-end mobile & hybrid AI system from Supabase PostgreSQL schema to FastAPI microservice deployment",
        "Coordinated with Dinas Kebudayaan dan Pariwisata (Disbudpar) Provinsi Sumatera Selatan for domain validation and localized Palembang tourism data",
        "Fine-tuned XLM-RoBERTa for 13-class intent classification (93.51% accuracy) and Named Entity Recognition (96.74% Micro-F1)",
        "Implemented an Early-Exit Guardrail mechanism reducing response latency to under 100 ms and cutting LLM API costs by up to 60%",
        "Built cross-platform mobile UI using React Native, Expo Router, NativeWind, and Google Maps API for destination mapping & navigation",
      ],
      technicalDetails: [
        "Mobile & Maps: React Native, Expo, NativeWind, Google Maps API",
        "Backend & AI Microservice: Python, FastAPI, PyTorch, Hugging Face (XLM-RoBERTa), RAG & LLM fallback",
        "Database & Auth: Supabase (PostgreSQL, Row Level Security)",
        "Optimization: Early-Exit Guardrail (< 100 ms latency, up to 60% API cost reduction)",
      ],
      challenges: [
        "Fine-tuning XLM-RoBERTa on localized Palembang tourism queries while preserving fast inference speed",
        "Designing robust out-of-domain guardrails to filter non-tourism prompts before invoking paid LLM APIs",
      ],
      outcomes: [
        "93.51% accuracy across 13 tourism intent classes and 96.74% Micro-F1 score on Named Entity Recognition",
        "Sub-100 ms guardrail latency and up to 60% reduction in LLM API costs",
      ],
      image: {
        src: "/projects/pelesir-palembang.png",
        alt: "TanyaKito Palembang Tourism Mobile Application Screenshot",
        width: 232,
        height: 477,
      },
      stack: [
        "React Native",
        "Expo",
        "Google Maps API",
        "Python",
        "FastAPI",
        "PyTorch",
        "Hugging Face",
        "Supabase",
      ],
      liveUrl:
        "https://drive.google.com/file/d/1DtoFeFzS8LkrJ1z33B_AnhzvFkbvxykr/view?usp=sharing",
      repoUrl: "https://github.com/ZeroCG01/pelesir-palembang-app",
      repoLinks: [
        {
          label: "Mobile App Repo",
          href: "https://github.com/ZeroCG01/pelesir-palembang-app",
        },
        {
          label: "AI Chatbot Repo",
          href: "https://github.com/ZeroCG01/pelesir-palembang-chatbot",
        },
      ],
    },
    {
      id: "saku-ledger",
      title: "SakuLedger — Banking-Grade Personal Finance & Smart Receipt Tracker",
      year: 2026,
      category: "Full-Stack Fintech & AI Web Application",
      featured: false,
      description:
        "A personal finance and smart receipt tracker built with mini core-banking architecture—featuring a Double-Entry Ledger, PostgreSQL ACID row-level locking, Idempotency Keys, immutable PIN-verified reversals, EOD self-reconciliation, and a Gemini Vision AI receipt scanner.",
      problem:
        "Typical CRUD expense trackers mutate wallet balances directly with floating-point numbers, making them vulnerable to rounding errors, race-condition overdrafts, duplicate retries, and untraceable edits when managing multi-wallet finances.",
      solution:
        "Built a full-stack Next.js 15 & Supabase PostgreSQL financial ledger enforcing balanced double-entry journals (SUM(DEBIT) === SUM(CREDIT)), NUMERIC(19, 2) + Decimal.js exact arithmetic, ordered SELECT ... FOR UPDATE row locking, and a human-in-the-loop Gemini Vision AI receipt scanner.",
      contribution: [
        "Engineered a core Double-Entry Ledger engine on Supabase PostgreSQL + Prisma enforcing balanced multi-line journals, split multi-category expenses, inter-wallet transfers with separate bank admin fees, and immutable PIN-verified REVERSAL journals",
        "Eliminated financial race conditions, deadlocks, and duplicate postings using ordered row-level locking (SELECT ... FOR UPDATE ORDER BY id ASC), mandatory Idempotency-Key constraints, and exact NUMERIC(19, 2) + Decimal.js arithmetic",
        "Built an EOD Self-Reconciliation endpoint (/api/v1/system/reconcile) that recomputes every account balance from ledger_lines and verifies zero discrepancy against cached balances and global ledger equilibrium",
        "Implemented a Smart Receipt Scanner using Gemini Vision AI (@google/genai Interactions API with auto-fallback chain) featuring magic-bytes validation, SHA-256 duplicate receipt detection, mathematical subtotal+tax verification, and Human-in-the-loop review",
        "Hardened security with JWT HttpOnly cookies, 6-digit transaction PINs, sliding-window rate limiting, sensitive log masking, CSV Formula Injection protection, permanent audit_logs, and Vitest unit + live PostgreSQL concurrency test suites",
      ],
      technicalDetails: [
        "Framework & UI: Next.js 15 (App Router Full-Stack), TypeScript (Strict), Tailwind CSS v4, Recharts, Lucide React",
        "Database & Accounting Engine: Supabase PostgreSQL, Prisma ORM, NUMERIC(19, 2), Decimal.js, Raw SQL SELECT ... FOR UPDATE",
        "AI Receipt Scanner: @google/genai (Gemini Vision Interactions API, Structured JSON Output, multi-model fallback chain, SHA-256 deduplication)",
        "Security & Testing: Zod, jose (JWT HttpOnly Cookie), bcryptjs, Vitest (14 unit tests + live PostgreSQL race-condition & idempotency tests), GitHub Actions CI",
      ],
      challenges: [
        "Preventing concurrent overdrafts and deadlocks under parallel debit bursts while keeping transaction latency low through deterministic row-lock ordering",
        "Ensuring resilient AI receipt extraction across varied Indonesian store receipts via magic-bytes verification, subtotal+tax math checks, model auto-fallback, and manual fallback UI",
      ],
      outcomes: [
        "Passed live PostgreSQL concurrency tests: 10 parallel Rp20,000 debits against a Rp100,000 balance yield exactly 5 posted journals, 5 InsufficientBalanceError rejections, Rp0 final balance, and 0 reconciliation discrepancy (HEALTHY)",
        "Passed parallel idempotency tests (5 simultaneous identical Idempotency-Key requests record exactly 1 journal) alongside 14 automated unit tests covering accounting invariants, receipt validation, and security",
      ],
      image: {
        src: "/projects/saku-ledger.jpg",
        alt: "SakuLedger Banking-Grade Personal Finance and Double-Entry Ledger Screenshot",
        width: 1024,
        height: 512,
      },
      stack: [
        "Next.js",
        "TypeScript",
        "PostgreSQL",
        "Prisma",
        "Supabase",
        "Decimal.js",
        "Gemini API",
        "Tailwind CSS",
        "Vitest",
      ],
      repoUrl: "https://github.com/ZeroCG01/saku-ledger",
    },
    {
      id: "noot",
      title: "Noot — Universal AI Quiz Generator",
      year: 2026,
      category: "Full-Stack & AI Web Application",
      featured: false,
      description:
        "A no-login Soft Neo-Brutalism AI quiz web app that turns any study material (30–20,000 chars) into customizable multiple-choice, short-answer, and essay/case quizzes with AI grading, weak-concept remedial drills, and a built-in JavaScript Code Lab.",
      problem:
        "Students and self-learners passively re-reading notes or articles rarely test active recall across varied question formats, while most AI study tools lock basic workflows behind sign-up walls or lack targeted remedial follow-ups.",
      solution:
        "Built a frictionless, no-login React + Express AI workspace connected to an OpenAI-compatible LLM gateway (9Router/OpenRouter/Groq) that dynamically generates mixed-format quizzes, grades answers with explanations, pinpoints weak concepts, and launches auto-generated remedial quizzes.",
      contribution: [
        "Designed and built the Soft Neo-Brutalism React + Vite frontend with zero-login instant onboarding, cross-domain sample materials, and searchable localStorage study history",
        "Engineered flexible quiz composition (up to 20 questions) across Multiple Choice, Short Answer, and Essay/Case Analysis—automatically switching to a code editor for programming topics",
        "Implemented the Node.js + Express AI evaluation pipeline supporting OpenAI-compatible gateways (9Router/OpenRouter/Groq) with smart mock fallback, 0–100 scoring, and weak-concept detection",
        "Added one-click Auto Remedial Quiz generation and a client-side JavaScript Code Lab with Ctrl+Enter execution and AI Code Review",
      ],
      technicalDetails: [
        "Frontend: React, Vite, Soft Neo-Brutalism UI, Client-side JS Code Lab, localStorage History",
        "Backend: Node.js, Express.js REST API",
        "AI Integration: OpenAI-compatible API / 9Router gateway (Gemini, Groq, OpenRouter) with smart mock fallback",
        "Assessment Engine: Multi-format question generation, per-question AI grading (Correct / Partial / Needs Review), weak-concept remedial synthesis",
      ],
      challenges: [
        "Enforcing strict, structured JSON outputs across diverse study domains and mixed question formats while keeping evaluation responses fast and resilient",
        "Building a safe client-side JavaScript Code Lab with console capture, keyboard shortcuts, and contextual AI code review",
      ],
      outcomes: [
        "Enables instant active-recall practice on any subject up to 20,000 characters without account friction",
        "Closes the learning loop automatically by turning weak evaluation concepts directly into focused remedial quizzes",
      ],
      image: {
        src: "/projects/noot.png",
        alt: "Noot Universal AI Quiz Generator Screenshot",
        width: 1024,
        height: 419,
      },
      stack: [
        "React.js",
        "Vite",
        "Node.js",
        "Express.js",
        "OpenAI API",
        "JavaScript",
      ],
      repoUrl: "https://github.com/ZeroCG01/Noot",
    },
    {
      id: "personal-portfolio",
      title: "Personal Portfolio — Space-Themed Portfolio & AI Assistant",
      year: 2026,
      category: "Full-Stack Web & AI Application",
      featured: false,
      description:
        "An interactive space-themed personal portfolio featuring an HTML5 Canvas rotating pixel-art Earth & starfield, a parallel right-side Gemini AI Portfolio & CV chatbot, animated Astro-Wolf WebP mascots, live GitHub contributions, and platform-styled footer hover cards.",
      problem:
        "Traditional static developer portfolios often feel passive for recruiters who want to quickly verify engineering craft, explore project architecture, and ask specific questions about skills or availability without digging through long PDFs.",
      solution:
        "Built a fast Next.js 15 & TypeScript portfolio combining minimalist outer-space visuals with a persistent parallel Gemini AI Chat panel, interactive animated mascots, live GitHub activity integration, and verified certification links.",
      contribution: [
        "Built custom HTML5 Canvas animations for the rotating pixel-art Earth + orbiting satellite banner, outer-space starfield with shooting stars, and subtle silk wave threads inside the chat sidebar",
        "Engineered a persistent parallel right-side AI Portfolio & CV Chatbot powered by Google Gemini API with first-person persona, bilingual ID/EN auto-detection, strict topic guardrails, per-IP rate limiting, and local fallback",
        "Created an automated FFmpeg + Python/NumPy chroma-key pipeline converting 10 Astro-Wolf idle & click reaction videos into transparent Animated WebP sprites with instant frame-0 Blob replay",
        "Built platform-authentic Footer social hover cards (GitHub live green heatmap, LinkedIn profile card, Gmail compose with copy-email, and Resume PDF preview) plus live GitHub contributions API caching",
      ],
      technicalDetails: [
        "Framework: Next.js 15 (App Router), React 19, TypeScript (Strict), Tailwind CSS v4",
        "AI & APIs: Google Gemini REST API (/api/chat), GitHub Contributions & Profile API (/api/github-contributions), Zod validation, Upstash/In-Memory rate limiting",
        "Visuals & Media: HTML5 Canvas 2D, Animated WebP sprites (FFmpeg + NumPy chroma-key & glass despill), Web Audio API subtle click sounds",
        "Deployment & SEO: Vercel, Open Graph metadata, JSON-LD Person schema, dynamic sitemap.xml & robots.txt",
      ],
      challenges: [
        "Keeping the centered 680px portfolio column 100% static while docking the translucent parallel AI Chat panel cleanly into the exact right-side viewport margin across desktop and mobile",
        "Eliminating magenta chroma-key halo and helmet glass color bleed across 480+ video frames while unifying idle/click bounding boxes for zero-jitter sprite swaps",
      ],
      outcomes: [
        "Deployed live at aliframadhani.vercel.app with sub-second navigation, persistent cross-tab AI chat, and zero TypeScript or ESLint issues",
        "Serves as an interactive live demonstration of full-stack engineering, AI guardrails, and attention to UI craft",
      ],
      image: {
        src: "/projects/personal-portfolio.jpg",
        alt: "Personal Portfolio Space-Themed Website and Astro-Wolf Screenshot",
        width: 1024,
        height: 457,
      },
      stack: [
        "Next.js",
        "React.js",
        "TypeScript",
        "Tailwind CSS",
        "Gemini API",
        "HTML5 Canvas",
        "Vercel",
      ],
      liveUrl: "https://aliframadhani.vercel.app",
      repoUrl: "https://github.com/ZeroCG01/personal-portofolio",
    },
    {
      id: "gethired",
      title: "GetHired — Offline-First Mobile Job Tracker",
      year: 2026,
      category: "Mobile Application (Offline-First)",
      featured: false,
      description:
        "A fast, 100% offline-first mobile job application tracker built with React Native, Expo, TypeScript, and SQLite—featuring one-tap status updates, visual timelines, custom pipeline stages, duplicate detection, analytics, bilingual UI (ID/EN), and CSV export.",
      problem:
        "Job seekers commonly track dozens to hundreds of job applications across LinkedIn, JobStreet, and Glints in desktop spreadsheets, which are awkward to edit on mobile, prone to duplicate entries, and lack quick follow-up visibility.",
      solution:
        "Built a private, no-login mobile app backed by local SQLite storage that lets users log an application in under 30 seconds, update pipeline stages with one tap, analyze response rates, and export Excel-ready CSV backups anytime.",
      contribution: [
        "Designed and built the offline-first mobile architecture using Expo Router, TypeScript, Zustand, and expo-sqlite",
        "Implemented one-tap status updates via bottom sheet with chronological status history timelines and 8-color custom pipeline stages",
        "Added automatic duplicate application detection and an analytics dashboard tracking Response Rate (%) and job source effectiveness",
        "Built bilingual Indonesian/English support (i18next), Dark/Light themes, and UTF-8 BOM CSV export with native sharing",
      ],
      technicalDetails: [
        "Mobile Framework: React Native, Expo (SDK 58), Expo Router, TypeScript",
        "Storage & State: expo-sqlite (Local Native SQLite), Zustand, AsyncStorage",
        "Internationalization & Export: i18next, react-i18next, expo-localization, expo-file-system, expo-sharing",
        "Build & Distribution: EAS Build (Android APK)",
      ],
      challenges: [
        "Keeping local SQLite queries, custom status palettes, and Zustand state cleanly synchronized with zero perceptible latency",
        "Generating Excel-compatible UTF-8 BOM CSV exports that open cleanly across mobile spreadsheet apps and WhatsApp/Drive sharing",
      ],
      outcomes: [
        "Sub-30-second job application logging workflow with 100% offline privacy and zero server dependency",
        "Complete end-to-end job hunt tracking with visual timelines, duplicate prevention, and actionable response-rate analytics",
      ],
      image: {
        src: "/projects/gethired.jpg",
        alt: "GetHired Offline-First Mobile Job Tracker Screenshot",
        width: 1024,
        height: 457,
      },
      stack: [
        "React Native",
        "Expo",
        "TypeScript",
        "SQLite",
        "Zustand",
        "i18next",
      ],
      repoUrl: "https://github.com/ZeroCG01/GetHired",
    },
    {
      id: "pelesir-palembang-web",
      title: "Pelesir Palembang — Web Tourism & Itinerary Platform",
      year: 2025,
      category: "Full-Stack Web Application (Kampus Merdeka)",
      featured: false,
      description:
        "A full-stack Palembang tourism web platform featuring interactive Leaflet + OpenRouteService routing maps, a curated destination catalog (Popular, Recommended, Hidden Gems), an itinerary budget planner, community reviews, and JWT-authenticated user profiles.",
      problem:
        "Local and international tourists exploring Palembang often juggle scattered blogs, maps, and ticket notes to plan routes across iconic landmarks, heritage sites, and hidden gems without a unified budget estimator or reliable community reviews.",
      solution:
        "Built an end-to-end React 19 & Express.js/MySQL web application integrating interactive geospatial routing (Car, Motorcycle, Walking), structured destination guides, an automatic ticket-cost itinerary planner, favorites, and star-rating reviews.",
      contribution: [
        "Built the responsive frontend using React 19, Vite 7, Tailwind CSS v4, React Router v7, and Redux Toolkit",
        "Integrated interactive Leaflet & OpenStreetMap maps with Geolocation, multi-mode routing via OpenRouteService API, and real-time route simulation",
        "Designed and implemented RESTful APIs with Express.js 5 and MySQL covering JWT + bcrypt authentication, Multer avatar uploads, favorites, itinerary CRUD, and reviews",
        "Developed the Rencana Pelesir itinerary planner with automatic entry-ticket budget calculation and star-rating breakdown summaries",
      ],
      technicalDetails: [
        "Frontend: React 19, Vite 7, Tailwind CSS v4, React Router v7, Redux Toolkit, Axios, Lucide React",
        "Maps & Geospatial: Leaflet, OpenStreetMap, OpenRouteService API (Car / Motorcycle / Walking)",
        "Backend & Database: Node.js, Express.js 5, MySQL (mysql2/promise), JWT, Bcryptjs, Multer",
        "API Modules: /api/signup, /api/login, /api/profile, /api/favorites, /api/itinerary, /api/reviews",
      ],
      challenges: [
        "Synchronizing interactive Leaflet map markers, live geolocation, and multi-mode OpenRouteService polylines smoothly with destination catalog navigation",
        "Structuring normalized relational MySQL schemas (profile, favorites, reviews, itinerary) with cascading deletes and secure Bearer JWT middleware",
      ],
      outcomes: [
        "Delivered a complete full-stack Massive Project web platform for Kampus Merdeka (Infinite Learning) promoting Palembang digital tourism",
        "Unified interactive navigation, itinerary cost estimation, bookmarking, and community feedback into one seamless web experience",
      ],
      image: {
        src: "/projects/pelesir-palembang-web.jpg",
        alt: "Pelesir Palembang Web Tourism and Itinerary Platform Screenshot",
        width: 1024,
        height: 491,
      },
      stack: [
        "React.js",
        "Tailwind CSS",
        "Redux Toolkit",
        "Leaflet",
        "Node.js",
        "Express.js",
        "MySQL",
      ],
      repoUrl: "https://github.com/ZeroCG01/pelesir-palembang-web",
    },
    {
      id: "servora",
      title: "Servora — Restaurant Order & Kitchen Management",
      year: 2026,
      category: "Full-Stack Web Application",
      featured: false,
      description:
        "Restaurant order management web app streamlining waiter-to-kitchen communication via category-based order routing, real-time notifications, Dine-in/Takeaway/PO workflows, and sales reporting.",
      image: {
        src: "/projects/servora.png",
        alt: "Servora Restaurant Order & Kitchen Display System Screenshot",
        width: 1024,
        height: 464,
      },
      stack: ["React.js", "PHP", "Laravel", "MySQL", "Tailwind CSS"],
      repoUrl: "https://github.com/ZeroCG01/servora",
    },
    {
      id: "gizgoat",
      title: "GizGOAT — AI-Powered Health Tracker",
      year: 2026,
      category: "Full-Stack & AI Web App (Capstone)",
      featured: false,
      description:
        "Web platform for tracking calorie intake, BMI, physical activity, and sleep quality with personalized, data-driven AI recommendations.",
      image: {
        src: "/projects/gizgoat.png",
        alt: "GizGOAT AI-Powered Health Tracker Screenshot",
        width: 1024,
        height: 422,
      },
      stack: ["React.js", "Node.js", "Express.js", "Tailwind CSS", "Supabase"],
      liveUrl: "https://gizgoat.vercel.app",
      repoUrl: "https://github.com/ZeroCG01/GizGoat-Capstone-Coding-Camp-DBS",
    },
  ],

  experience: [
    {
      id: "exp-dbs",
      organization: "Coding Camp by DBS Foundation",
      role: "Full-Stack Web Developer",
      kind: "training",
      employmentType: "Cohort",
      start: "02.2026",
      end: "07.2026",
      duration: "6m",
      badgeColor: "from-red-500 to-rose-600",
      logo: "/Logo coding camp.png",
      logoBg: "bg-white",
      description:
        "Completed an industry-oriented Full-Stack Web Development program building React & Node.js applications, culminating in GizGOAT (gizgoat.vercel.app) as the AI-powered capstone project.",
      highlights: [
        "Completed an industry-oriented training program focused on Full-Stack Web Development.",
        "Built multiple frontend and backend projects using React and Node.js following industry practices.",
        "Completed GizGOAT, an AI-powered health-tracking web application (gizgoat.vercel.app), as a capstone project.",
      ],
    },
    {
      id: "exp-infinite",
      organization: "Infinite Learning",
      role: "Full-Stack Web Developer & UI/UX Designer",
      kind: "work",
      employmentType: "Kampus Merdeka",
      start: "08.2025",
      end: "12.2025",
      duration: "5m",
      badgeColor: "from-sky-500 to-indigo-600",
      logo: "/Logo Infinite Learning.png",
      logoBg: "bg-black",
      description:
        "Developed an end-to-end tourism web application covering UI/UX design, React frontend, Node.js & Express.js REST APIs, and MySQL database integration.",
      highlights: [
        "Developed an end-to-end tourism web application covering both frontend and backend development using React, Node.js, and Express.js.",
        "Designed REST APIs, managed MySQL databases, and integrated frontend interfaces with backend services.",
        "Used Git for version control and collaborated with team members throughout the development workflow.",
      ],
    },
    {
      id: "exp-uin",
      organization: "UIN Syarif Hidayatullah Jakarta",
      role: "Bachelor's Degree in Informatics Engineering",
      kind: "education",
      employmentType: "Education",
      start: "2022",
      end: "2026",
      duration: "GPA 3.75",
      badgeColor: "from-emerald-500 to-teal-600",
      logo: "/Logo_UIN.webp",
      logoBg: "bg-white",
      description:
        "Thesis: Development of a Mobile Tourism Application Featuring a Hybrid NLP and LLM-Based Chatbot with a Guardrail Mechanism: A Case Study of Palembang City.",
      highlights: [
        "Graduated with a GPA of 3.75 / 4.00 in Informatics Engineering.",
        "Final-Year Thesis focused on Hybrid NLP (XLM-RoBERTa) + RAG/LLM conversational systems with Early-Exit Guardrails.",
      ],
    },
  ],

  skills: [
    {
      group: "Programming Languages",
      skills: [
        { name: "JavaScript" },
        { name: "Python" },
        { name: "PHP" },
        { name: "SQL" },
      ],
    },
    {
      group: "Frontend Development",
      skills: [
        { name: "React.js" },
        { name: "HTML" },
        { name: "CSS" },
        { name: "Tailwind CSS" },
        { name: "Responsive Design" },
      ],
    },
    {
      group: "Backend Development",
      skills: [
        { name: "Node.js" },
        { name: "Express.js" },
        { name: "Laravel" },
        { name: "FastAPI" },
        { name: "REST API Development" },
      ],
    },
    {
      group: "Database & Storage",
      skills: [
        { name: "MySQL" },
        { name: "PostgreSQL" },
        { name: "Supabase" },
      ],
    },
    {
      group: "AI & Machine Learning",
      skills: [
        { name: "PyTorch" },
        { name: "Hugging Face" },
        { name: "XLM-RoBERTa" },
        { name: "RAG & LLMs" },
        { name: "NLP Guardrails" },
      ],
    },
    {
      group: "DevOps & Tools",
      skills: [
        { name: "Git" },
        { name: "Clean Architecture" },
        { name: "API Integration" },
        { name: "Zustand" },
        { name: "Expo" },
      ],
    },
  ],

  certifications: [
    {
      id: "cert-dbs",
      title: "Coding Camp 2026 — Full-Stack Web Developer",
      issuer: "Coding Camp by DBS Foundation × Dicoding",
      date: "21.07.2026",
      credentialUrl: "https://www.linkedin.com/in/muhammadaliframadhani",
      badgeText: "DBS",
      badgeBg: "bg-white text-red-600",
      logo: "/Logo coding camp.png",
      logoBg: "bg-white",
    },
    {
      id: "cert-infinite",
      title: "Full-Stack Website Development & UI/UX Design (Batch 9)",
      issuer: "Kampus Merdeka Mandiri — Infinite Learning",
      date: "31.12.2025",
      credentialUrl: "https://www.linkedin.com/in/muhammadaliframadhani",
      badgeText: "IL",
      badgeBg: "bg-white text-sky-600",
      logo: "/Logo Infinite Learning.png",
      logoBg: "bg-black",
    },
    {
      id: "cert-react-expert",
      title: "Menjadi React Web Developer Expert",
      issuer: "Dicoding Indonesia",
      date: "15.09.2026",
      credentialUrl: "https://www.dicoding.com/certificates/JLX1KDRNJP72",
      badgeText: "DC",
      badgeBg: "bg-[#2D3E50] text-white",
      logo: "/logo dicoding.png",
      logoBg: "bg-white",
    },
    {
      id: "cert-backend-fundamental",
      title: "Belajar Fundamental Back-End dengan JavaScript",
      issuer: "Dicoding Indonesia × AWS",
      date: "06.06.2026",
      credentialUrl: "https://www.dicoding.com/certificates/QLZ99EGN7Z5D",
      badgeText: "DC",
      badgeBg: "bg-[#2D3E50] text-white",
      logo: "/logo dicoding.png",
      logoBg: "bg-white",
    },
    {
      id: "cert-redhat-openshift",
      title: "Introduction to Red Hat OpenShift Applications (DO101)",
      issuer: "Red Hat Academy",
      date: "14.06.2025",
      credentialUrl: "https://www.credly.com/go/xHGSszmL",
      badgeText: "RH",
      badgeBg: "bg-[#EE0000] text-white",
      logo: "/logo redhat.png",
      logoBg: "bg-white",
    },
    {
      id: "cert-aws-webapp",
      title: "AWS Academy Graduate — Cloud Web Application Builder",
      issuer: "AWS Academy",
      date: "14.04.2025",
      credentialUrl: "https://www.credly.com/go/0UqD04Xw",
      badgeText: "AWS",
      badgeBg: "bg-[#232F3E] text-[#FF9900]",
      logo: "/logo aws.jpg",
      logoBg: "bg-white",
    },
    {
      id: "cert-cisco-network-defense",
      title: "Network Defense",
      issuer: "Cisco Networking Academy",
      date: "29.12.2024",
      credentialUrl: "https://www.credly.com/go/7txKoqee",
      badgeText: "CS",
      badgeBg: "bg-[#049FD9] text-white",
      logo: "/logo cisco.jpg",
      logoBg: "bg-white",
    },
    {
      id: "cert-cisco-jr-cybersecurity",
      title: "Junior Cybersecurity Analyst Career Path",
      issuer: "Cisco Networking Academy",
      date: "20.12.2024",
      credentialUrl: "https://www.credly.com/go/wFwsvPhL",
      badgeText: "CS",
      badgeBg: "bg-[#049FD9] text-white",
      logo: "/logo cisco.jpg",
      logoBg: "bg-white",
    },
    {
      id: "cert-cisco-intro-cybersecurity",
      title: "Introduction to Cybersecurity",
      issuer: "Cisco Networking Academy",
      date: "16.12.2024",
      credentialUrl: "https://www.credly.com/go/GHMIvzcd",
      badgeText: "CS",
      badgeBg: "bg-[#049FD9] text-white",
      logo: "/logo cisco.jpg",
      logoBg: "bg-white",
    },
    {
      id: "cert-cisco-ccna2",
      title: "CCNAv7: Switching, Routing, and Wireless Essentials",
      issuer: "Cisco Networking Academy",
      date: "22.02.2024",
      credentialUrl: "https://www.linkedin.com/in/muhammadaliframadhani",
      badgeText: "CS",
      badgeBg: "bg-[#049FD9] text-white",
      logo: "/logo cisco.jpg",
      logoBg: "bg-white",
    },
    {
      id: "cert-cisco-ccna3",
      title: "CCNAv7: Enterprise Networking, Security, and Automation",
      issuer: "Cisco Networking Academy",
      date: "22.01.2024",
      credentialUrl: "https://www.linkedin.com/in/muhammadaliframadhani",
      badgeText: "CS",
      badgeBg: "bg-[#049FD9] text-white",
      logo: "/logo cisco.jpg",
      logoBg: "bg-white",
    },
    {
      id: "cert-oracle-sql",
      title: "Database Programming with SQL",
      issuer: "Oracle Academy",
      date: "31.12.2023",
      credentialUrl: "https://www.linkedin.com/in/muhammadaliframadhani",
      badgeText: "SQL",
      badgeBg: "bg-[#C74634] text-white",
      logo: "/logo oracle.png",
      logoBg: "bg-white",
    },
    {
      id: "cert-cisco-ccna1",
      title: "CCNAv7: Introduction to Networks",
      issuer: "Cisco Networking Academy",
      date: "15.12.2023",
      credentialUrl: "https://www.linkedin.com/in/muhammadaliframadhani",
      badgeText: "CS",
      badgeBg: "bg-[#049FD9] text-white",
      logo: "/logo cisco.jpg",
      logoBg: "bg-white",
    },
    {
      id: "cert-huawei-ai",
      title: "AI Basics: Overview of AI",
      issuer: "Huawei Talent Online",
      date: "27.11.2023",
      credentialUrl: "https://www.linkedin.com/in/muhammadaliframadhani",
      badgeText: "AI",
      badgeBg: "bg-[#CF0A2C] text-white",
      logo: "/logo huawei.jpg",
      logoBg: "bg-white",
    },
  ],
};
