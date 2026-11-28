# 🚀 X (Twitter) Profile-Inspired Developer Portfolio

Website portofolio pribadi modern satu halaman (*single-page*) dengan desain terinspirasi dari layout profil X (Twitter) dalam mode gelap (pure `#000000`).

Dirancang khusus untuk memposisikan pemilik sebagai **Software Engineer (Generalist)** dengan spesialisasi:
> `Full Stack Development · Backend Systems · AI Integration`

---

## ✨ Fitur Utama

- **Single Column Architecture**: Kolom tengah presisi selebar maksimal `600px` dengan border halus `#2F3336` seperti profil mobile & desktop X.
- **Pure Dark Mode System**: Palet warna konsisten (`#000000`, surface `#16181C`, accent `#1D9BF0`, text `#E7E9EA`).
- **Sticky App Bar & Profile Header**: Nama profil, total projects dinamis, matrix code banner, overlap avatar, status *Open to Work*, dan tombol aksi *Download CV* & *Hire Me*.
- **Sticky 4-Tab Navigation**: Projects, Experience, Skills, dan Contact dengan *scroll-spy* otomatis menggunakan `IntersectionObserver` & URL hash sync.
- **Tweet-Style Project Cards**:
  - **Featured Project** (*Pelesir Palembang*) dengan badge penekanan dan accordion teknis lengkap (*Problem & Solution, Contribution, Architecture, Challenges, Outcomes*).
  - Tautan aktif untuk **Live Demo**, **GitHub**, dan **Share** (Web Share API & fallback Clipboard).
- **Categorized Experience Timeline**: Pemisahan jelas antara *Professional Experience*, *Education & Training*, dan *Leadership & Activities* dengan garis vertikal timeline.
- **6-Category Technical Arsenal**: Pengelompokan skill ke dalam chip pill tanpa persentase palsu.
- **X-Styled Contact Form**: Form inquiry interaktif bergaya tweet compose box dengan validasi React Hook Form + Zod, honeypot anti-spam, distributed rate limiting, dan fallback email direct `mailto:`.
- **SEO & Social Optimization**: Open Graph tags, Twitter card, dynamic `sitemap.xml`, `robots.txt`, dan JSON-LD schema (Person).

---

## 🛠️ Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript (Strict Mode)
- **Styling**: Tailwind CSS v4 dengan Design Tokens
- **Icons**: Lucide React & Custom SVG Brand Icons
- **Form Management**: React Hook Form
- **Validation**: Zod (Client & Server)
- **Email Service**: Resend (dengan Fallback Dev Mock Mode)
- **Rate Limiting**: Upstash Redis (dengan Fallback In-Memory)
- **Deployment Target**: Vercel

---

## 📁 Struktur Folder

```text
├── app/
│   ├── layout.tsx           # Root layout, Google Font Inter, metadata & JSON-LD
│   ├── page.tsx             # Main page (Server Component)
│   ├── globals.css          # Design tokens & CSS variables
│   ├── sitemap.ts           # Dynamic sitemap generator
│   ├── robots.ts            # Robots.txt generator
│   └── api/
│       └── contact/
│           └── route.ts     # Route handler POST /api/contact (rate-limited)
├── components/
│   ├── TopBar.tsx           # Sticky top header
│   ├── ProfileHeader.tsx    # Banner, avatar, bio & CTA buttons
│   ├── TabBar.tsx           # Sticky tabs with scroll-spy
│   ├── ProjectsSection.tsx  # Project list container
│   ├── FeaturedProject.tsx  # Expandable featured project card
│   ├── ProjectCard.tsx      # Tweet-style project card
│   ├── ExperienceSection.tsx# 3-tier experience timeline
│   ├── ExperienceItem.tsx   # Single experience entry
│   ├── SkillsSection.tsx    # 6 skill categories container
│   ├── SkillGroup.tsx       # Skill category group
│   ├── ContactSection.tsx   # Interactive tweet compose form
│   └── ui/
│       ├── Button.tsx       # Pill button variants
│       ├── Chip.tsx         # Tech tags
│       ├── Toast.tsx        # Share/copy feedback notification
│       ├── Icons.tsx        # GitHub & LinkedIn SVGs
│       └── SectionHeading.tsx # Pinned style section headers
├── content/
│   └── portfolio.ts         # Single Source of Truth untuk seluruh data
├── lib/
│   ├── schema.ts            # Zod validation schema
│   ├── rateLimit.ts         # Distributed rate limiting (Upstash / Memory)
│   ├── email.ts             # Email dispatch logic (Resend / Mock)
│   └── utils.ts             # Tailwind class merge helper
└── public/
    ├── cv.pdf               # Resume/CV file
    ├── avatar.svg           # Profile photo
    ├── banner.svg           # Profile banner
    └── projects/            # Project preview visuals
```

---

## 🚀 Memulai Proyek (Local Development)

### 1. Clone & Install Dependencies
```bash
npm install
```

### 2. Konfigurasi Environment Variables (Opsional untuk Dev)
Salin `.env.example` ke `.env.local`:
```bash
cp .env.example .env.local
```

> **Catatan Pengembang**:
> Jika `RESEND_API_KEY` atau `UPSTASH_*` dikosongkan saat development lokal, aplikasi **tetap berjalan mulus**. Endpoint contact form otomatis masuk ke **Mock Mode** (menampilkan log di terminal console dan mengembalikan status sukses ke UI).

### 3. Jalankan Development Server
```bash
npm run dev
```
Buka [http://localhost:3000](http://localhost:3000) di browser Anda.

### 4. Typecheck & Build
```bash
npm run typecheck
npm run build
```

---

## ✍️ Cara Mengubah Data Portofolio

Semua konten profil, daftar proyek, pengalaman, dan skill tersentralisasi di satu file:
👉 **`content/portfolio.ts`**

Anda cukup mengedit file tersebut:
1. **Profil**: Ubah `name`, `handle`, `bio`, `location`, `github`, `linkedin`, `email`.
2. **Proyek**: Tambah atau modifikasi array `projects`. Set salah satu dengan `featured: true` untuk dijadikan proyek unggulan.
3. **Pengalaman**: Tambah ke array `experience` dengan jenis `work`, `education`, `training`, atau `leadership`.
4. **Skills**: Sesuaikan daftar teknologi di bawah 6 kategori yang ada.
5. **Aset Gambar & CV**: Letakkan file asli Anda di folder `public/`:
   - `public/avatar.png` atau `.svg`
   - `public/banner.png` atau `.svg`
   - `public/cv.pdf`
   - `public/projects/*.png` atau `.svg`

---

## 🌐 Panduan Deployment ke Vercel

1. Buat repository baru di GitHub dan push project ini:
   ```bash
   git init
   git add .
   git commit -m "feat: initial X-inspired portfolio"
   git branch -M main
   git remote add origin https://github.com/<username>/<repo-name>.git
   git push -u origin main
   ```
2. Buka [Vercel Dashboard](https://vercel.com) dan pilih **Add New Project**.
3. Import repository GitHub Anda.
4. Di bagian **Environment Variables**, tambahkan:
   - `NEXT_PUBLIC_SITE_URL`: URL Vercel Anda (misal: `https://portfolio-alif.vercel.app`)
   - `RESEND_API_KEY`: API Key dari [Resend](https://resend.com) (jika ingin mengirim email live)
   - `CONTACT_TO_EMAIL`: Alamat email Anda penerima pesan
   - `CONTACT_FROM_EMAIL`: Alamat email terverifikasi Resend
   - `UPSTASH_REDIS_REST_URL`: (Opsional) URL database Redis dari [Upstash](https://upstash.com)
   - `UPSTASH_REDIS_REST_TOKEN`: (Opsional) Token database Redis Upstash
5. Klik **Deploy**!

