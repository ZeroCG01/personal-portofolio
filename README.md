# Personal Portfolio — Muhammad Alif Ramadhani

Website portofolio pribadi **Muhammad Alif Ramadhani** (*Full-Stack Web Developer | Software Developer*) yang dibangun dengan **Next.js 15**, **TypeScript**, dan **Tailwind CSS v4**.

🌐 **Live Website:** [aliframadhani.vercel.app](https://aliframadhani.vercel.app)

> **Design Inspiration & Credit:**  
> Desain visual, struktur layout kolom tunggal (*starfield canvas*, *pixel earth banner*, navigasi tab minimalis, *footer social hover cards*, serta *parallel right-side AI chat panel*) pada portofolio ini **terinspirasi dari karya [Firdaus Khotibul Zickrian (zickrian.dev)](https://www.zickrian.dev/)** ([GitHub @zickrian](https://github.com/zickrian)).  
> Aksen garis gelombang halus (*flowing silk threads*) di dalam panel chat terinspirasi dari [zeiniahporto.vercel.app](https://zeiniahporto.vercel.app/).

---

## ✨ Fitur Utama

- **Minimalist Single-Column Architecture (`680px`):** Tampilan gelap modern (`#0a0a0a`) dengan latar belakang *outer space starfield* & bintang jatuh animatif ([SpaceBackground.tsx](components/SpaceBackground.tsx)) serta banner planet bumi *pixel-art* berotasi ([PixelEarthBanner.tsx](components/PixelEarthBanner.tsx)).
- **Parallel Right-Side AI Portfolio Chatbot (Gemini):**
  - Panel chat transparan di sisi kanan yang memanfaatkan ruang kosong tanpa menggeser kolom utama, sehingga pengunjung dapat menjelajahi tab **Home** dan **Projects** secara paralel sambil mengobrol.
  - Ditenagai **Google Gemini API** (`gemini-2.5-flash`) dengan persona orang pertama berbasis data portofolio & CV asli, *topic guardrail*, deteksi otomatis Bahasa Indonesia / English, *rate limiting* per IP, serta *smart local fallback*.
- **Interactive Experience, Education & Certifications:** Timeline pengalaman (*Coding Camp by DBS Foundation*, *Infinite Learning*) dan pendidikan (*UIN Syarif Hidayatullah Jakarta*) lengkap dengan logo organisasi serta detail yang dapat dibuka-tutup.
- **Projects Showcase & Detail Pages:** Menampilkan 6 proyek utama (*TanyaKito*, *Noot*, *GetHired*, *Pelesir Palembang Web*, *Servora*, *GizGOAT*) dengan *smooth accordion "Show more"* di tab Home, grid 2 kolom di tab `/projects`, dan halaman studi kasus lengkap di `/projects/[id]`.
- **Live GitHub Contributions Graph:** Grafik aktivitas kontribusi GitHub real-time (`@ZeroCG01`) bergaya monokrom.
- **Interactive Footer Social Hover Cards:** Pop-up kartu profil unik khas masing-masing platform saat link footer di-hover (**GitHub** dengan heatmap hijau live, **LinkedIn**, **Email** dengan tombol copy instan, dan **Resume PDF preview**).
- **Sound Effects & Light/Dark Theme Switcher:** Pengaturan preferensi tema & efek suara klik halus yang tersimpan di `localStorage`.
- **SEO & Metadata Ready:** Open Graph, Twitter Card, JSON-LD `Person` schema, dynamic `sitemap.xml`, dan `robots.txt`.

---

## 🛠️ Tech Stack

- **Framework:** Next.js 15 (App Router) + React 19
- **Language:** TypeScript (Strict Mode)
- **Styling:** Tailwind CSS v4
- **Icons:** Lucide React & Custom SVG Brand Icons
- **AI Chatbot:** Google Gemini REST API (`gemini-2.5-flash`) + Local Fallback
- **Validation & Rate Limiting:** Zod + Upstash Redis / In-Memory Fallback
- **Deployment:** Vercel

---

## 📁 Struktur Folder

```text
├── app/
│   ├── layout.tsx                      # Root layout, SpaceBackground, ChatProvider & metadata
│   ├── page.tsx                        # Home overview (Experience, Education, Projects, Stack, Certs)
│   ├── projects/
│   │   ├── page.tsx                    # Projects 2-column grid
│   │   └── [id]/page.tsx               # Project case study detail page
│   ├── chat/page.tsx                   # Standalone Chat page route
│   ├── contact/page.tsx                # Redirect otomatis ke /chat
│   └── api/
│       ├── chat/route.ts               # POST /api/chat (Gemini AI + guardrail + rate limit)
│       ├── github-contributions/route.ts # GET live GitHub contributions & profile stats
│       └── contact/route.ts            # POST /api/contact
├── components/
│   ├── ChatProvider.tsx                # State persisten panel Chat paralel antar tab
│   ├── ChatSidePanel.tsx               # Panel AI Chat transparan sisi kanan + silk threads canvas
│   ├── PixelEarthBanner.tsx            # Banner Bumi pixel-art berotasi & satelit
│   ├── SpaceBackground.tsx             # Starfield & shooting stars canvas
│   ├── ProfileHeader.tsx               # Avatar, bio, social icons & CV download
│   ├── TabBar.tsx                      # Navigasi Home, Projects, Chat toggle & Settings
│   ├── HomeSummary.tsx                 # Konten utama Home dengan accordion Projects & Certs
│   ├── GitHubContributions.tsx         # Grafik kontribusi GitHub live
│   ├── Footer.tsx & FooterHoverCard.tsx# Footer dengan social preview cards interaktif
├── content/
│   └── portfolio.ts                    # Single Source of Truth data profil, proyek, pengalaman & skill
├── lib/
│   ├── chatContext.ts                  # System prompt orang pertama + guardrail + local fallback
│   ├── rateLimit.ts                    # Rate limiter (Upstash Redis / In-Memory)
│   └── sound.ts                        # Subtle UI click sound effects
└── public/                             # Avatar, logo organisasi, preview proyek & CV PDF
```

---

## 🚀 Local Development

### 1. Install Dependencies
```bash
npm install
```

### 2. Konfigurasi Environment Variables
Salin `.env.example` menjadi `.env.local`:
```bash
cp .env.example .env.local
```

Isi konfigurasi yang dibutuhkan:
```env
GEMINI_API_KEY=your_gemini_api_key
GEMINI_MODEL=gemini-2.5-flash
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```
> Jika `GEMINI_API_KEY` kosong saat development lokal, AI Chatbot tetap berfungsi menggunakan *smart local fallback* berbasis data di `content/portfolio.ts`.

### 3. Jalankan Server Lokal
```bash
npm run dev
```
Buka [http://localhost:3000](http://localhost:3000) di browser Anda.

---

## 🙌 Credits & Inspiration

- **Primary Design Inspiration:** [Firdaus Khotibul Zickrian](https://www.zickrian.dev/) ([@zickrian](https://github.com/zickrian)) — atas konsep estetika portofolio luar angkasa minimalis, *footer hover cards*, dan *parallel side-panel chat*.
- **Chat Thread Wave Accent:** [zeiniahporto.vercel.app](https://zeiniahporto.vercel.app/) — inspirasi efek garis gelombang tipis di dalam panel chat.
