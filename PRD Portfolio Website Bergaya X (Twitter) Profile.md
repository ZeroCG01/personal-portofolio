# PRODUCT REQUIREMENTS DOCUMENT (PRD)

# Portfolio Website — X (Twitter) Profile Inspired Design

**Version:** 2.0  
**Date:** November 2, 2026  
**Product Type:** Personal Developer Portfolio Website  
**Primary Role Positioning:** Software Engineer (Generalist)  
**Owner:** Muhammad Alif Ramadhani  
**Status:** Ready for Development

---

# 1. RINGKASAN PRODUK

## 1.1 Deskripsi Produk

Produk ini adalah website portofolio pribadi satu halaman (_single-page portfolio website_) yang dirancang dengan tampilan terinspirasi dari halaman profil X (Twitter) dalam mode gelap.

Website menggunakan layout satu kolom di bagian tengah layar, menyerupai tampilan profil X, dengan tujuan memberikan pengalaman yang familiar, minimalis, modern, dan mudah dipindai oleh pengunjung.

Portofolio ini merepresentasikan pemilik sebagai **Software Engineer (Generalist)** yang memiliki ketertarikan dan pengalaman dalam pengembangan perangkat lunak, khususnya full-stack web development, backend engineering, database management, serta AI integration.

Website tidak hanya berfungsi sebagai tempat menampilkan informasi pribadi, tetapi juga sebagai representasi kemampuan teknis pemilik melalui kualitas implementasi website itu sendiri.

## 1.2 Tujuan Produk

1. Memperkenalkan identitas profesional, latar belakang pendidikan, pengalaman, proyek, serta kemampuan teknis pemilik.
2. Menampilkan proyek yang pernah dikembangkan sebagai bukti kemampuan dalam membangun solusi perangkat lunak.
3. Memudahkan recruiter, perusahaan, calon klien, dan developer lain dalam memahami kemampuan pemilik.
4. Mendorong pengunjung melakukan salah satu dari tiga tindakan utama:
   - Menghubungi pemilik melalui tombol **Hire Me** atau Contact.
   - Mengunduh CV.
   - Melihat proyek melalui Live Demo atau GitHub.
5. Menjadi personal branding website yang menunjukkan kemampuan dalam membangun aplikasi web yang responsif, cepat, aksesibel, dan terstruktur.

## 1.3 Positioning dan Personal Branding

Website harus memosisikan pemilik sebagai Software Engineer dengan cakupan kemampuan yang cukup luas, bukan hanya sebagai Frontend Developer atau Backend Developer.

**Professional title:**

`Software Engineer`

**Supporting specialization:**

`Full Stack Development · Backend Systems · AI Integration`

**Contoh bio profesional:**

`Informatics Engineering graduate passionate about building practical software solutions. Experienced in full-stack web development, backend engineering, database management, and AI integration.`

Bio harus singkat, profesional, dan tidak menggunakan klaim keahlian yang tidak dapat dipertanggungjawabkan.

## 1.4 Konsep Utama

- Hanya kolom tengah profil yang diimplementasikan. Sidebar kiri dan kanan tidak diperlukan.
- Pada desktop, bagian kiri dan kanan halaman dibiarkan kosong dengan latar belakang hitam.
- Website menggunakan satu halaman utama dengan beberapa section yang dapat dijangkau melalui anchor navigation.
- Tab Projects, Experience, Skills, dan Contact melakukan scroll menuju section masing-masing, bukan membuka halaman baru.
- Setiap proyek ditampilkan dalam kartu bergaya post.
- Satu proyek unggulan (_featured project_) mendapatkan penekanan visual dan informasi teknis yang lebih lengkap.
- Tidak menggunakan fitur sosial asli seperti like, repost, komentar, atau follow.
- Visual mengadopsi pola layout X, tetapi tidak menggunakan logo, aset resmi, maupun mengklaim sebagai bagian dari X.
- Desain visual dapat dibuat terlebih dahulu melalui Stitch, kemudian diimplementasikan menggunakan kode berdasarkan dokumen ini.

## 1.5 Metrik Keberhasilan

| Metrik                          | Target                                   | Cara Mengukur                       |
| ------------------------------- | ---------------------------------------- | ----------------------------------- |
| Lighthouse Performance (Mobile) | 90 atau lebih                            | Lighthouse CI pada production build |
| Lighthouse Accessibility        | 95 atau lebih                            | Lighthouse CI                       |
| Lighthouse SEO                  | 95 atau lebih                            | Lighthouse CI                       |
| Lighthouse Best Practices       | 95 atau lebih                            | Lighthouse CI                       |
| Largest Contentful Paint        | Di bawah 2,5 detik                       | Lighthouse                          |
| Cumulative Layout Shift         | Di bawah 0,1                             | Lighthouse                          |
| Contact Form                    | Pesan terkirim dan konfirmasi tampil     | Manual test dan Playwright          |
| Navigation                      | Semua tab mengarah ke section yang tepat | Playwright                          |
| Project Links                   | Semua link mengarah ke tujuan yang benar | Playwright                          |
| Responsive Design               | Tidak ada horizontal overflow            | Pengujian beberapa ukuran layar     |

---

# 2. TARGET PENGGUNA DAN USE CASE

## 2.1 Target Pengguna

Terdapat tiga kelompok utama pengunjung yang menjadi pertimbangan dalam menentukan prioritas tampilan dan konten.

| Target Pengguna                   | Informasi yang Dicari                                     | Section Prioritas                  |
| --------------------------------- | --------------------------------------------------------- | ---------------------------------- |
| Recruiter / HR                    | Profil, kemampuan teknis, pengalaman, CV, dan kontak      | Profile Header, Experience, Skills |
| Hiring Manager / Engineering Team | Kualitas proyek, kontribusi teknis, teknologi, dan GitHub | Projects, Skills                   |
| Klien / Freelance                 | Hasil pekerjaan, demo aplikasi, dan informasi kontak      | Projects, Contact                  |

## 2.2 Use Case Utama

1. Pengunjung membuka halaman dan dalam waktu sekitar lima detik dapat mengetahui identitas pemilik, posisi profesional, bidang kemampuan, serta cara menghubunginya.
2. Recruiter melihat ringkasan profil, pengalaman, pendidikan, dan skill yang dimiliki pemilik.
3. Pengunjung membuka proyek unggulan untuk memahami masalah yang diselesaikan, solusi yang dibangun, kontribusi pemilik, dan teknologi yang digunakan.
4. Pengunjung membuka Live Demo atau repository GitHub dari proyek yang tersedia.
5. Pengunjung menggunakan tab navigation untuk berpindah ke section tertentu.
6. Pengunjung mengunduh CV melalui tombol Download CV.
7. Pengunjung mengirim pesan melalui Contact Form.

## 2.3 Prinsip Prioritas Informasi

Informasi yang paling penting harus terlihat tanpa mengharuskan pengunjung melakukan banyak scroll.

Urutan prioritas:

1. Nama dan professional title.
2. Bio singkat dan technical highlights.
3. Featured project.
4. Pengalaman, pendidikan, dan aktivitas relevan.
5. Skill teknis.
6. Kontak dan tautan profesional.

---

# 3. SCOPE PRODUK

## 3.1 In Scope

Versi 2.0 mencakup:

- Satu halaman utama dengan route `/`.
- Layout satu kolom dengan lebar maksimum 600 px.
- Dark mode sebagai satu-satunya tema.
- Top Bar dan Profile Header.
- Tab Bar dengan sticky navigation dan scroll-spy.
- Section Projects, Experience, Skills, dan Contact.
- Featured project dengan informasi teknis lebih lengkap.
- Project cards untuk proyek lainnya.
- Experience yang dibedakan menjadi pengalaman profesional, pendidikan dan pelatihan, serta kepemimpinan dan aktivitas.
- Skills yang dikelompokkan ke dalam enam kategori.
- Download CV menggunakan file PDF statis.
- Hire Me yang mengarahkan pengunjung ke Contact.
- Contact Form dengan validasi dan pengiriman email melalui server endpoint.
- Tombol sosial GitHub, LinkedIn, dan Email.
- Share project menggunakan Web Share API atau Clipboard API.
- SEO dasar, Open Graph, JSON-LD, favicon, sitemap, dan robots.
- Responsive design mulai dari lebar 320 px sampai desktop.
- Testing, optimasi performa, aksesibilitas, serta deployment ke Vercel.

## 3.2 Out of Scope

Fitur berikut tidak termasuk dalam pengembangan V2:

- Sidebar kiri dan kanan.
- Bottom navigation.
- Halaman terpisah seperti About, Blog, atau Project Detail.
- Dashboard admin.
- Authentication dan authorization.
- CMS dan database untuk mengelola konten.
- Fitur sosial asli seperti Like, Repost, Comment, dan Follow.
- Light mode dan theme switcher.
- Sistem pencarian internal.
- Multi-language switcher.
- Sistem analytics yang membutuhkan cookie.
- Backend kompleks yang tidak diperlukan oleh portofolio.
- Fitur tambahan yang tidak berhubungan langsung dengan tujuan utama website.

## 3.3 Asumsi Produk

- Seluruh konten portofolio disimpan dalam satu file konfigurasi, yaitu `content/portfolio.ts`.
- Website menggunakan bahasa Inggris sebagai bahasa utama agar dapat dibaca oleh recruiter lokal maupun internasional.
- UI tidak menyediakan language switcher.
- Website bersifat statis kecuali fitur Contact Form yang membutuhkan server endpoint.
- Informasi proyek, pengalaman, pendidikan, dan skill disediakan oleh pemilik.
- Konten yang belum tersedia boleh menggunakan placeholder selama proses development, tetapi tidak boleh tampil di production.
- Desain Stitch menjadi referensi visual, sedangkan dokumen PRD ini menjadi acuan perilaku dan kebutuhan fungsional.

---

# 4. DESIGN SYSTEM

Website menggunakan satu tema gelap dengan warna aksen biru. Semua nilai warna dan elemen desain harus didefinisikan melalui CSS variables atau design tokens agar konsisten.

## 4.1 Color Tokens

| Token              | Nilai     | Penggunaan                         |
| ------------------ | --------- | ---------------------------------- |
| `--bg`             | `#000000` | Background utama                   |
| `--surface`        | `#000000` | Background kartu                   |
| `--surface-hover`  | `#16181C` | Hover kartu dan input              |
| `--border`         | `#2F3336` | Border dan separator               |
| `--text-primary`   | `#E7E9EA` | Teks utama                         |
| `--text-secondary` | `#8B98A5` | Handle, metadata, dan label        |
| `--accent`         | `#1D9BF0` | Tombol utama, link, tab aktif      |
| `--accent-hover`   | `#1A8CD8` | Hover tombol utama                 |
| `--success`        | `#00BA7C` | Status Open to Work jika digunakan |
| `--error`          | `#F4212E` | Pesan error                        |
| `--warning`        | `#FFD400` | Peringatan jika diperlukan         |

Kontras setiap kombinasi warna harus diuji sebelum deployment. Jangan menganggap warna sekunder otomatis memenuhi WCAG hanya karena digunakan pada desain referensi.

## 4.2 Tipografi

- Font utama: Inter melalui `next/font/google`.
- Fallback: `system-ui, sans-serif`.
- Nama profil: 20 px, bold.
- Professional title: 15–16 px, medium atau semibold.
- Teks deskripsi: 15 px, regular.
- Metadata: 13–14 px.
- Judul section: 18–20 px, bold.
- Judul project: 15–16 px, bold.
- Chip teknologi: 13 px.

Gunakan line-height yang nyaman dibaca dan pertahankan hierarki tipografi yang konsisten.

## 4.3 Spacing dan Bentuk

- Menggunakan skala spacing kelipatan 4 px.
- Padding horizontal kartu: 16 px.
- Tombol menggunakan bentuk pill dengan radius penuh.
- Tinggi tombol utama minimal 36 px.
- Target area sentuh pada perangkat mobile minimal 44 x 44 px.
- Avatar berbentuk lingkaran.
- Gambar project menggunakan radius 16 px.
- Chip teknologi menggunakan bentuk pill dengan border 1 px.
- Ikon menggunakan `lucide-react` dengan ukuran sekitar 18 px.
- Separator section menggunakan border 1 px.

## 4.4 Profile Visual

**Banner**

- Rasio aspek 3:1.
- Background abu-abu gelap.
- Dapat menggunakan pola kode, geometri, atau elemen abstrak sederhana.
- Hindari dekorasi yang terlalu ramai.

**Avatar**

- Berbentuk lingkaran.
- Ukuran desktop sekitar 134 px.
- Ukuran mobile sekitar 88 px.
- Menggunakan border gelap untuk memberikan efek overlap terhadap banner.

## 4.5 Project Visual

- Project preview menggunakan gambar dengan aspect ratio yang konsisten.
- Gambar memiliki radius 16 px.
- Border menggunakan `--border`.
- Featured project mendapatkan penekanan visual dibandingkan project lainnya.
- Project card lainnya menggunakan pola post yang sederhana dan konsisten.

## 4.6 Responsive Design

| Lebar Layar    | Perilaku                                                                 |
| -------------- | ------------------------------------------------------------------------ |
| 320–599 px     | Kolom memenuhi lebar layar, avatar 88 px, tab dapat di-scroll horizontal |
| 600 px ke atas | Kolom selebar maksimum 600 px di tengah layar                            |
| Desktop        | Area di luar kolom menggunakan background hitam                          |
| Mobile         | Tidak ada sidebar dan tidak ada bottom navigation                        |

Tidak boleh terdapat horizontal overflow pada ukuran layar 320 px.

---

# 5. STRUKTUR HALAMAN DAN FUNCTIONAL REQUIREMENTS

Struktur halaman terdiri dari enam bagian utama:

1. Top Bar.
2. Profile Header.
3. Tab Bar.
4. Projects.
5. Experience.
6. Skills.
7. Contact.

Top Bar dan Profile Header berada di bagian atas halaman. Tab Bar menjadi navigasi menuju empat section utama.

## 5.1 Top Bar (FR-TOP)

- **FR-TOP-1:** Top Bar menampilkan nama pemilik dengan font bold.
- **FR-TOP-2:** Di bawah nama dapat ditampilkan jumlah proyek aktual, misalnya `4 projects`.
- **FR-TOP-3:** Jumlah proyek dihitung otomatis berdasarkan data `projects.length`.
- **FR-TOP-4:** Top Bar memiliki posisi sticky di bagian paling atas.
- **FR-TOP-5:** Background menggunakan warna hitam semi-transparan dengan `backdrop-blur`.
- **FR-TOP-6:** Border bawah muncul atau terlihat konsisten ketika halaman di-scroll.
- **FR-TOP-7:** Tidak ada tombol pencarian atau tombol back karena website hanya memiliki satu halaman.

## 5.2 Profile Header (FR-HDR)

Bagian ini merupakan area pengenalan utama pemilik.

- **FR-HDR-1:** Menampilkan banner di bagian atas.
- **FR-HDR-2:** Avatar berbentuk lingkaran yang menimpa area banner.
- **FR-HDR-3:** Banner dan avatar menggunakan `next/image` dengan alt text yang bermakna.
- **FR-HDR-4:** Menampilkan tombol Download CV dan Hire Me.
- **FR-HDR-5:** Download CV mengarah ke file PDF yang tersedia di folder `public`.
- **FR-HDR-6:** Hire Me melakukan scroll ke Contact Section.
- **FR-HDR-7:** Nama lengkap ditampilkan menggunakan font bold.
- **FR-HDR-8:** Professional title ditampilkan di dekat nama.
- **FR-HDR-9:** Handle seperti `@username` bersifat opsional.
- **FR-HDR-10:** Bio terdiri dari satu sampai tiga kalimat singkat.
- **FR-HDR-11:** Bio dapat memuat link atau teknologi tertentu jika relevan.
- **FR-HDR-12:** Menampilkan lokasi dengan ikon kecil.
- **FR-HDR-13:** Menampilkan link website, GitHub, dan LinkedIn jika tersedia.
- **FR-HDR-14:** Link eksternal dibuka dengan pengaturan keamanan yang sesuai.
- **FR-HDR-15:** Menampilkan status Open to Work hanya apabila pemilik memang ingin menampilkan status tersebut.

### Technical Highlights

Profile Header dapat menampilkan ringkasan kemampuan teknis dalam bentuk chip atau daftar singkat.

Contoh:

- End-to-End Software Development.
- REST API Development.
- Backend and Database Engineering.
- AI Integration.
- VPS Deployment.

Ketentuan:

- Maksimal tiga sampai lima highlights.
- Hanya menampilkan kemampuan yang benar-benar pernah dikerjakan.
- Hindari klaim yang terlalu luas atau tidak dapat dijelaskan saat interview.
- Technical Highlights bukan section navigasi baru, melainkan bagian dari Profile Header.

### Ketentuan Visual Profil

- Tidak menggunakan badge verified atau centang biru yang menyerupai status verifikasi akun.
- Tidak menampilkan angka Followers atau Following.
- Tidak menampilkan jumlah project atau teknologi yang dibuat-buat.
- Semua informasi statistik, jika suatu saat digunakan, wajib berasal dari data aktual dan memiliki fungsi yang jelas.

## 5.3 Tab Bar dan Scroll-Spy (FR-TAB)

Tab Bar memiliki empat navigasi utama:

- Projects
- Experience
- Skills
- Contact

Functional requirements:

- **FR-TAB-1:** Tab Bar memiliki empat link yang dibagi secara proporsional.
- **FR-TAB-2:** Tab Bar berada tepat di bawah Top Bar ketika sticky.
- **FR-TAB-3:** Klik tab melakukan smooth scroll menuju section yang sesuai.
- **FR-TAB-4:** Scroll memiliki offset agar judul section tidak tertutup oleh sticky navigation.
- **FR-TAB-5:** Menghormati `prefers-reduced-motion`. Jika pengguna memilih pengurangan animasi, navigasi dilakukan tanpa smooth scrolling.
- **FR-TAB-6:** Tab aktif ditentukan menggunakan `IntersectionObserver`.
- **FR-TAB-7:** Tab aktif menampilkan teks putih bold dan garis bawah biru setebal 4 px.
- **FR-TAB-8:** Tab nonaktif menggunakan warna teks sekunder.
- **FR-TAB-9:** Hash URL diperbarui, misalnya `#projects`, `#experience`, `#skills`, dan `#contact`.
- **FR-TAB-10:** Membuka URL dengan hash langsung mengarahkan pengunjung ke section yang sesuai.
- **FR-TAB-11:** Navigasi menggunakan elemen semantic `<nav>` dan link anchor.
- **FR-TAB-12:** Tab aktif memiliki `aria-current="true"`.
- **FR-TAB-13:** Semua navigasi dapat dioperasikan dengan keyboard.
- **FR-TAB-14:** Focus indicator harus terlihat jelas.

## 5.4 Projects Section (FR-PRJ)

Projects merupakan salah satu bagian terpenting karena menjadi bukti kemampuan pemilik dalam membangun aplikasi dan menyelesaikan masalah teknis.

### A. General Project Layout

- **FR-PRJ-1:** Menampilkan project dalam daftar vertikal.
- **FR-PRJ-2:** Project diurutkan dari tahun atau tanggal terbaru ke terlama.
- **FR-PRJ-3:** Menampilkan sekitar 3–6 project yang paling relevan.
- **FR-PRJ-4:** Semua project dirender berdasarkan data dari `content/portfolio.ts`.
- **FR-PRJ-5:** Setiap project memiliki judul, tahun, deskripsi, gambar, dan teknologi yang digunakan.
- **FR-PRJ-6:** Setiap kartu project memiliki preview gambar dengan radius 16 px.
- **FR-PRJ-7:** Deskripsi singkat dibatasi sekitar dua sampai tiga baris pada tampilan ringkas.
- **FR-PRJ-8:** Link yang tidak tersedia tidak boleh dirender sebagai link mati.
- **FR-PRJ-9:** Seluruh kartu tidak dijadikan satu link besar. Hanya tombol atau elemen interaktif yang dapat diklik.
- **FR-PRJ-10:** Hover kartu menggunakan `--surface-hover`.
- **FR-PRJ-11:** Project preview memiliki dimensi eksplisit untuk mencegah layout shift.
- **FR-PRJ-12:** Gambar menggunakan lazy loading kecuali gambar utama yang berada di atas fold dan memang membutuhkan prioritas.

### B. Featured Project

Satu project dipilih sebagai **Featured Project** dan ditampilkan lebih menonjol dibandingkan project lainnya.

Project unggulan yang diprioritaskan adalah **Pelesir Palembang**.

Informasi yang ditampilkan:

1. Project title.
2. Tahun pengerjaan.
3. Deskripsi singkat.
4. Problem atau masalah yang ingin diselesaikan.
5. Solution atau solusi yang dibangun.
6. Personal contribution atau bagian yang dikerjakan pemilik.
7. Technical implementation.
8. Challenges atau tantangan teknis.
9. Outcomes atau hasil proyek.
10. Technology stack.
11. Live Demo dan GitHub Repository jika tersedia.

Contoh ruang lingkup deskripsi Pelesir Palembang:

Pelesir Palembang merupakan aplikasi web pariwisata yang berfokus pada penyajian informasi destinasi wisata di Palembang, rekomendasi berbasis chatbot AI, perencanaan itinerary, serta fitur peta interaktif.

Detail teknis yang dapat ditampilkan apabila sesuai dengan implementasi final:

- Frontend menggunakan React dan Tailwind CSS.
- Backend menggunakan Node.js dan Express.js.
- Database menggunakan MySQL.
- Integrasi REST API.
- Chatbot berbasis RAG dan Gemini API.
- Pemrosesan AI melalui layanan Python dan FastAPI.
- Integrasi peta menggunakan Leaflet dan OpenStreetMap.
- Deployment aplikasi secara manual ke VPS.

Semua detail harus disesuaikan dengan versi aplikasi yang benar-benar selesai dan dapat dibuktikan.

### C. Project Detail / Technical Overview

Karena website hanya memiliki satu halaman, detail project tidak dibuat menjadi halaman baru.

Sebagai gantinya, Featured Project dapat memiliki area detail tambahan yang dapat dibuka atau di-expand pada kartu yang sama.

Informasi tambahan dapat berupa:

- Problem and Solution.
- My Contribution.
- Technical Architecture.
- Challenges.
- Key Features.
- Outcomes.

Bagian ini tidak wajib ditampilkan secara penuh pada seluruh project. Gunakan hanya untuk project yang memiliki informasi cukup untuk dijadikan studi kasus.

### D. Project Actions

Setiap project dapat memiliki beberapa tombol:

1. **Live Demo:** Mengarah ke aplikasi yang sudah di-deploy.
2. **GitHub:** Mengarah ke repository.
3. **Case Study:** Link eksternal ke dokumentasi atau studi kasus jika tersedia.
4. **Share:** Membagikan atau menyalin URL project.

Ketentuan:

- Link kosong tidak boleh dirender.
- Semua link eksternal menggunakan `target="_blank"` dan `rel="noopener noreferrer"` jika dibuka di tab baru.
- Share menggunakan Web Share API jika didukung browser.
- Jika Web Share API tidak tersedia, gunakan Clipboard API.
- Apabila Clipboard API gagal atau tidak tersedia, tampilkan alternatif yang jelas kepada pengguna.
- Toast hanya muncul setelah operasi share atau copy berhasil.
- Jangan menampilkan notifikasi sukses apabila tindakan sebenarnya gagal.

## 5.5 Experience Section (FR-EXP)

Experience menampilkan perjalanan profesional dan aktivitas relevan pemilik.

Informasi harus dibagi dengan jelas agar pelatihan, pendidikan, organisasi, dan pengalaman kerja tidak tercampur atau terkesan sebagai pekerjaan formal.

### A. Professional Experience

Digunakan untuk:

- Pengalaman kerja.
- Internship.
- Freelance.
- Contract work.
- Pengalaman profesional lainnya.

Setiap item memuat:

- Nama perusahaan atau organisasi.
- Jabatan atau posisi.
- Periode.
- Deskripsi singkat.
- Dua sampai tiga poin tanggung jawab atau pencapaian.

### B. Education & Training

Digunakan untuk:

- Pendidikan formal.
- Bootcamp.
- Pelatihan teknologi.
- Program pembelajaran.
- Coding camp.
- Sertifikasi yang relevan.

Setiap item memuat:

- Nama institusi atau penyelenggara.
- Nama program atau pendidikan.
- Periode.
- Deskripsi singkat.
- Pencapaian atau materi utama yang dipelajari.

Pelatihan tidak boleh diberi label sebagai pekerjaan profesional.

### C. Leadership & Activities

Digunakan untuk:

- Kepemimpinan dalam project.
- Organisasi.
- Kegiatan pengabdian masyarakat.
- Kegiatan kampus.
- Volunteer.
- Aktivitas relevan lainnya.

Setiap item memuat:

- Nama organisasi atau kegiatan.
- Posisi atau peran.
- Periode.
- Deskripsi singkat.
- Tanggung jawab dan kontribusi.

### Functional Requirements

- **FR-EXP-1:** Experience ditampilkan dalam bentuk timeline atau daftar vertikal.
- **FR-EXP-2:** Data diurutkan dari yang paling baru.
- **FR-EXP-3:** Kategori konten dibedakan dengan label yang jelas.
- **FR-EXP-4:** Setiap item menampilkan nama institusi atau organisasi, posisi, periode, dan highlights.
- **FR-EXP-5:** Periode yang masih berlangsung menggunakan label `Present`.
- **FR-EXP-6:** Bagian dengan data kosong tidak perlu ditampilkan.
- **FR-EXP-7:** Deskripsi harus berfokus pada kontribusi dan hasil, bukan hanya daftar aktivitas.
- **FR-EXP-8:** Pengalaman pendidikan dan pelatihan tidak boleh ditampilkan seolah-olah merupakan employment history.

## 5.6 Skills Section (FR-SKL)

Skills menampilkan kemampuan teknis yang dimiliki pemilik dalam beberapa kategori.

Kategori skill harus mencerminkan cakupan kemampuan sebagai Software Engineer generalist.

### Enam Kategori Utama

**1. Programming Languages**

Contoh:

- JavaScript
- TypeScript
- Python
- PHP

**2. Frontend Development**

Contoh:

- React
- Next.js
- React Native
- HTML
- CSS
- Tailwind CSS

**3. Backend Development**

Contoh:

- Node.js
- Express.js
- FastAPI
- REST API

**4. Database & Storage**

Contoh:

- MySQL
- PostgreSQL
- Supabase

**5. AI & Machine Learning**

Contoh:

- Retrieval-Augmented Generation (RAG)
- Natural Language Processing (NLP)
- Gemini API
- Hugging Face
- Model Integration

**6. DevOps & Tools**

Contoh:

- Git
- GitHub
- Linux
- VPS Deployment
- Vercel
- Postman
- Figma

Daftar tersebut merupakan contoh kategori dan teknologi yang dapat dipertimbangkan. Pemilik harus memastikan setiap skill yang ditampilkan benar-benar pernah digunakan dan dapat dijelaskan ketika interview.

### Functional Requirements

- **FR-SKL-1:** Skill dikelompokkan ke dalam enam kategori.
- **FR-SKL-2:** Setiap skill ditampilkan sebagai chip atau pill.
- **FR-SKL-3:** Setiap kategori memiliki judul yang mudah dibaca.
- **FR-SKL-4:** Skill diambil dari data `content/portfolio.ts`.
- **FR-SKL-5:** Tidak menggunakan persentase keahlian yang tidak memiliki dasar pengukuran.
- **FR-SKL-6:** Indikator tingkat keahlian bersifat opsional dan tidak wajib digunakan.
- **FR-SKL-7:** Kategori yang tidak memiliki data tidak perlu dirender.
- **FR-SKL-8:** Hindari menampilkan terlalu banyak teknologi yang hanya pernah dicoba sekali tanpa pemahaman yang memadai.

## 5.7 Contact Section (FR-CTC)

Contact Section menjadi sarana utama bagi pengunjung untuk menghubungi pemilik.

### A. Contact Form

Form memiliki tiga field utama:

- Name.
- Email.
- Message.

Contoh placeholder:

- Name: `Your name`
- Email: `Your email address`
- Message: `What's your project about?`

Tombol utama:

`Send Message`

### B. Validation

- **FR-CTC-1:** Nama wajib diisi.
- **FR-CTC-2:** Nama minimal 2 karakter dan maksimal 80 karakter.
- **FR-CTC-3:** Email wajib memiliki format valid.
- **FR-CTC-4:** Pesan minimal 10 karakter dan maksimal 2000 karakter.
- **FR-CTC-5:** Validasi dilakukan di sisi klien dan server menggunakan skema yang konsisten.
- **FR-CTC-6:** Pesan error ditampilkan di bawah field terkait.
- **FR-CTC-7:** Pesan error dapat dibaca oleh screen reader melalui `aria-live`.
- **FR-CTC-8:** Form tidak boleh dikirim apabila data belum valid.

### C. Submission State

- **FR-CTC-9:** Saat pengiriman berlangsung, tombol berubah menjadi loading state.
- **FR-CTC-10:** Tombol tidak dapat ditekan berulang kali selama proses pengiriman.
- **FR-CTC-11:** Jika berhasil, tampilkan konfirmasi bahwa pesan sudah terkirim.
- **FR-CTC-12:** Form dikosongkan setelah pengiriman berhasil.
- **FR-CTC-13:** Jika gagal, tampilkan pesan kesalahan yang mudah dipahami.
- **FR-CTC-14:** Data yang telah diisi tidak boleh hilang ketika pengiriman gagal.
- **FR-CTC-15:** Sediakan alternatif menghubungi pemilik melalui email secara langsung menggunakan `mailto:`.

### D. Backend Integration

- **FR-CTC-16:** Form menggunakan endpoint `POST /api/contact`.
- **FR-CTC-17:** Server memvalidasi seluruh data menggunakan Zod.
- **FR-CTC-18:** Endpoint dilengkapi honeypot untuk mengurangi spam.
- **FR-CTC-19:** Endpoint menggunakan rate limiting.
- **FR-CTC-20:** Email dikirim menggunakan Resend.
- **FR-CTC-21:** Informasi API key tidak boleh terekspos ke client.

### E. Social Links

Di bawah form tersedia:

- GitHub.
- LinkedIn.
- Email.

Tautan hanya ditampilkan jika datanya tersedia.

### F. Footer

Footer menampilkan:

- Copyright.
- Nama pemilik.
- Tahun yang dihitung secara otomatis.

---

# 6. TECHNICAL REQUIREMENTS

Implementasi menggunakan satu aplikasi Next.js dengan App Router.

Website sebisa mungkin dirender secara statis. Komponen client hanya digunakan apabila membutuhkan interaksi browser.

## 6.1 Tech Stack

| Kebutuhan            | Teknologi            | Keterangan                                                    |
| -------------------- | -------------------- | ------------------------------------------------------------- |
| Framework            | Next.js (App Router) | Gunakan versi stable yang kompatibel saat development dimulai |
| Programming Language | TypeScript           | Strict mode                                                   |
| Styling              | Tailwind CSS v4      | Menggunakan design tokens                                     |
| Icon                 | lucide-react         | Ikon interface                                                |
| Font                 | Inter                | Menggunakan next/font                                         |
| Form Management      | React Hook Form      | Pengelolaan form                                              |
| Validation           | Zod                  | Validasi client dan server                                    |
| Email Service        | Resend               | Pengiriman email                                              |
| Testing E2E          | Playwright           | Pengujian interaksi website                                   |
| Unit Testing         | Vitest               | Pengujian fungsi dan utilitas                                 |
| Code Quality         | ESLint dan Prettier  | Konsistensi kode                                              |
| Deployment           | Vercel               | Hosting website                                               |

Gunakan versi stabil yang saling kompatibel. Jangan memaksakan versi framework yang sudah tidak sesuai dengan dependency lain hanya karena tercantum dalam contoh atau dokumentasi lama.

Apabila diperlukan perubahan stack, perubahan harus dijelaskan sebelum implementasi dimulai.

## 6.2 Application Architecture

Arsitektur website dibuat sederhana dengan pemisahan komponen, data, dan fungsi utilitas.

Ketentuan:

1. Halaman utama menggunakan Server Component.
2. Konten profil dibaca dari `content/portfolio.ts`.
3. Komponen interaktif menggunakan Client Component hanya ketika diperlukan.
4. Tab Bar menggunakan Client Component karena membutuhkan scroll-spy.
5. Contact Form menggunakan Client Component.
6. Share Button menggunakan browser API.
7. Endpoint `POST /api/contact` menggunakan Route Handler.
8. Tidak menggunakan database untuk menyimpan konten portofolio.
9. Tidak membuat API endpoint tambahan tanpa kebutuhan yang jelas.

## 6.3 Contact API Architecture

Endpoint:

`POST /api/contact`

Alur pengiriman:

1. Pengguna mengisi formulir.
2. Client melakukan validasi awal menggunakan Zod.
3. Form mengirimkan request ke endpoint.
4. Server memvalidasi ulang data.
5. Server memeriksa honeypot.
6. Server memeriksa rate limit berdasarkan IP.
7. Apabila semua pemeriksaan lolos, server mengirim email melalui Resend.
8. Server mengembalikan response JSON sesuai status pengiriman.
9. Client menampilkan notifikasi berhasil atau gagal.

Contoh response sukses:

```json
{
  "ok": true,
  "message": "Message sent successfully."
}
```

Contoh response gagal:

```json
{
  "ok": false,
  "error": "Unable to send your message. Please try again later."
}
```

Status HTTP harus sesuai dengan kondisi sebenarnya, misalnya 200 untuk sukses, 400 untuk input tidak valid, 429 untuk rate limit, dan 500 untuk kesalahan server.

### Rate Limiting

Batas awal:

- Maksimal 5 request dari satu IP dalam 10 menit.
- Request selanjutnya ditolak sampai window pembatasan berakhir.

Karena deployment menggunakan Vercel yang dapat menjalankan fungsi secara serverless, rate limiting production harus menggunakan penyimpanan terdistribusi atau layanan rate limit yang konsisten, misalnya Upstash Redis.

Jangan mengandalkan in-memory rate limiting sebagai proteksi utama di production karena state dapat berbeda antar-instance dan tidak selalu bertahan.

IP harus diperoleh melalui mekanisme header yang dipercaya dari platform deployment. Jangan menerima alamat IP dari request body yang dikendalikan pengguna.

## 6.4 Security Requirements

- API key Resend hanya disimpan di server environment variable.
- Tidak ada secret atau credential di repository.
- Validasi server wajib dilakukan meskipun client sudah melakukan validasi.
- Input pengguna harus di-escape atau dibersihkan sebelum digunakan pada template email.
- Hindari memasukkan input pengguna langsung ke HTML email tanpa escaping.
- Honeypot field tidak boleh terlihat atau mengganggu pengguna.
- Rate limit diterapkan pada endpoint.
- Gunakan header keamanan dasar.
- Semua external link yang dibuka di tab baru memakai `rel="noopener noreferrer"`.
- Jangan menyimpan isi pesan atau data pribadi pengguna dalam log aplikasi apabila tidak diperlukan.
- Jangan menampilkan informasi internal server atau API key pada response error.
- Jangan membuat mekanisme keamanan yang kompleks di luar kebutuhan website.

## 6.5 Struktur Folder

Gunakan struktur folder berikut sebagai acuan:

```text
.
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── globals.css
│   ├── sitemap.ts
│   ├── robots.ts
│   └── api/
│       └── contact/
│           └── route.ts
│
├── components/
│   ├── TopBar.tsx
│   ├── ProfileHeader.tsx
│   ├── TabBar.tsx
│   ├── ProjectsSection.tsx
│   ├── ProjectCard.tsx
│   ├── FeaturedProject.tsx
│   ├── ExperienceSection.tsx
│   ├── ExperienceItem.tsx
│   ├── SkillsSection.tsx
│   ├── SkillGroup.tsx
│   ├── ContactSection.tsx
│   │
│   └── ui/
│       ├── Button.tsx
│       ├── Chip.tsx
│       ├── Toast.tsx
│       └── SectionHeading.tsx
│
├── content/
│   └── portfolio.ts
│
├── lib/
│   ├── schema.ts
│   ├── rateLimit.ts
│   ├── email.ts
│   └── utils.ts
│
├── public/
│   ├── cv.pdf
│   ├── og.png
│   ├── favicon.ico
│   ├── avatar.png
│   ├── banner.png
│   └── projects/
│
├── tests/
│   ├── e2e/
│   └── unit/
│
├── .env.example
├── README.md
├── package.json
└── tsconfig.json
```

Struktur boleh disesuaikan apabila terdapat kebutuhan teknis yang jelas, tetapi hindari membuat terlalu banyak folder dan abstraction yang tidak diperlukan.

## 6.6 Environment Variables

| Variable                   | Fungsi                                             |
| -------------------------- | -------------------------------------------------- |
| `RESEND_API_KEY`           | API key Resend                                     |
| `CONTACT_TO_EMAIL`         | Email penerima pesan                               |
| `CONTACT_FROM_EMAIL`       | Email pengirim dari domain yang sudah diverifikasi |
| `NEXT_PUBLIC_SITE_URL`     | URL website production                             |
| `UPSTASH_REDIS_REST_URL`   | URL Upstash Redis                                  |
| `UPSTASH_REDIS_REST_TOKEN` | Token Upstash Redis                                |

Catatan:

- Variabel yang bersifat rahasia tidak menggunakan prefix `NEXT_PUBLIC_`.
- Seluruh variabel dicantumkan dalam `.env.example` menggunakan nilai contoh.
- `.env.local` tidak boleh di-commit ke repository.
- Dokumentasi pengaturan environment variable harus tersedia di README.

---

# 7. DATA MODEL KONTEN

Seluruh informasi website disimpan dalam satu sumber data utama:

`content/portfolio.ts`

Tujuannya agar perubahan konten tidak mengharuskan developer mengedit banyak komponen.

Data harus menggunakan TypeScript type yang jelas.

## 7.1 Type Definitions

```ts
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

  start: string;
  end: string | "present";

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

export type Portfolio = {
  profile: Profile;
  projects: Project[];
  experience: Experience[];
  skills: SkillGroup[];
};
```

## 7.2 Contoh Struktur Data

Contoh berikut hanya berfungsi sebagai template struktur. Pemilik harus mengisi nilai yang sesuai dengan data aktual.

```ts
export const portfolio: Portfolio = {
  profile: {
    name: "Your Name",
    handle: "yourhandle",
    title: "Software Engineer",
    bio: "Informatics Engineering graduate passionate about building practical software solutions.",

    location: "Indonesia",

    technicalHighlights: [
      "Full Stack Development",
      "Backend Engineering",
      "AI Integration",
    ],

    github: "https://github.com/yourusername",
    linkedin: "https://linkedin.com/in/yourusername",
    email: "your@email.com",

    avatar: "/avatar.png",
    banner: "/banner.png",
    cvUrl: "/cv.pdf",

    openToWork: true,
  },

  projects: [
    {
      id: "pelesir-palembang",
      title: "Pelesir Palembang",
      year: 2026,
      featured: true,

      description:
        "A tourism web application featuring destination discovery, AI-powered recommendations, and itinerary planning.",

      problem: "Describe the actual problem addressed by the project.",

      solution: "Describe the solution implemented.",

      contribution: [
        "Describe your actual contribution.",
        "Explain the features you developed.",
      ],

      technicalDetails: [
        "Explain the frontend architecture.",
        "Explain the backend and API integration.",
        "Explain the AI or database implementation if applicable.",
      ],

      challenges: ["Describe an actual technical challenge."],

      outcomes: ["Describe the actual project outcome."],

      image: {
        src: "/projects/pelesir-palembang.png",
        alt: "Pelesir Palembang application preview",
        width: 1200,
        height: 675,
      },

      stack: ["React", "Node.js", "Express.js", "MySQL"],

      liveUrl: "",
      repoUrl: "",
    },
  ],

  experience: [],

  skills: [
    {
      group: "Programming Languages",
      skills: [
        { name: "JavaScript" },
        { name: "TypeScript" },
        { name: "Python" },
      ],
    },
    {
      group: "Frontend Development",
      skills: [
        { name: "React" },
        { name: "Next.js" },
        { name: "Tailwind CSS" },
      ],
    },
    {
      group: "Backend Development",
      skills: [
        { name: "Node.js" },
        { name: "Express.js" },
        { name: "FastAPI" },
      ],
    },
    {
      group: "Database & Storage",
      skills: [{ name: "MySQL" }, { name: "PostgreSQL" }, { name: "Supabase" }],
    },
    {
      group: "AI & Machine Learning",
      skills: [{ name: "RAG" }, { name: "NLP" }, { name: "Gemini API" }],
    },
    {
      group: "DevOps & Tools",
      skills: [
        { name: "Git" },
        { name: "GitHub" },
        { name: "Linux" },
        { name: "VPS" },
        { name: "Vercel" },
      ],
    },
  ],
};
```

Jangan menampilkan contoh data sebagai informasi final apabila belum dikonfirmasi oleh pemilik.

## 7.3 Data Validation

- Gunakan Zod untuk memvalidasi struktur data.
- Field wajib tidak boleh kosong.
- URL harus memiliki format valid.
- ID project harus unik.
- Project dengan `featured: true` harus dibatasi satu project utama.
- Skill harus dikelompokkan berdasarkan kategori yang tersedia.
- Periode pengalaman harus memiliki format yang konsisten.
- Gambar harus memiliki path dan alt text.
- Build harus memberikan error yang jelas apabila terdapat data wajib yang tidak valid.

## 7.4 Derived Data

Informasi turunan dihitung otomatis dari data.

| Data               | Sumber                          |
| ------------------ | ------------------------------- |
| Total Projects     | `projects.length`               |
| Featured Project   | Project dengan `featured: true` |
| Skill Groups       | `skills`                        |
| Total Technologies | Jumlah skill unik               |
| Current Experience | Item dengan `end: "present"`    |
| Current Year       | Tahun saat ini                  |

Jangan menulis angka statistik secara manual apabila angka tersebut dapat dihitung dari data yang tersedia.

---

# 8. NON-FUNCTIONAL REQUIREMENTS

## 8.1 Performance

- Halaman utama harus memiliki performa yang baik di perangkat mobile.
- Target Lighthouse Performance minimal 90.
- Target LCP di bawah 2,5 detik.
- Target CLS di bawah 0,1.
- Target total JavaScript awal di bawah 150 KB gzip jika realistis dengan kebutuhan framework dan fitur.
- Hindari penggunaan library animasi atau UI yang tidak diperlukan.
- Gunakan `next/image` untuk optimasi gambar.
- Gunakan format gambar modern seperti WebP atau AVIF jika didukung.
- Ukuran gambar harus responsif.
- Prioritaskan hanya gambar utama yang memang berada di atas fold.
- Hindari request pihak ketiga yang tidak diperlukan.

## 8.2 Accessibility

Target standar: WCAG 2.2 AA.

Ketentuan:

- Struktur heading harus berurutan.
- Hanya ada satu `h1` utama.
- Setiap section menggunakan `h2`.
- Semua kontrol dapat digunakan melalui keyboard.
- Focus indicator harus terlihat.
- Gunakan semantic HTML.
- Setiap input memiliki label.
- Setiap ikon interaktif mempunyai accessible name.
- Gambar mempunyai alt text yang sesuai.
- Gunakan `aria-live` untuk status pengiriman form.
- Jangan mengandalkan warna saja untuk menyampaikan informasi.
- Kontras teks minimal 4,5:1 untuk teks normal.
- Kontras komponen interaktif dan elemen penting mengikuti ketentuan WCAG yang berlaku.
- Hormati `prefers-reduced-motion`.

## 8.3 SEO

- Metadata title dan description.
- Canonical URL.
- Open Graph metadata.
- Twitter Card metadata.
- Favicon.
- `og.png` dengan ukuran 1200 x 630.
- JSON-LD menggunakan tipe `Person`.
- `sitemap.xml`.
- `robots.txt`.
- Gunakan semantic HTML.
- Pastikan seluruh konten utama dapat dibaca oleh crawler.
- Hindari penggunaan placeholder dalam metadata production.

## 8.4 Security

- Tidak ada API key di client-side.
- Endpoint Contact Form dilindungi validasi server dan rate limiting.
- Gunakan honeypot untuk mengurangi spam.
- Gunakan header keamanan yang wajar.
- Hindari menampilkan stack trace kepada pengunjung.
- Bersihkan input sebelum digunakan di template email.
- Hindari menyimpan data pribadi pengunjung tanpa kebutuhan.
- Seluruh environment variable sensitif disimpan di platform deployment.

## 8.5 Compatibility

Website harus diuji pada:

- Chrome.
- Firefox.
- Safari.
- Microsoft Edge.
- iOS Safari.
- Chrome Android.

Prioritaskan dua versi terbaru browser desktop yang relevan serta browser mobile yang umum digunakan.

## 8.6 Maintainability

- Gunakan TypeScript strict mode.
- Hindari penggunaan `any`.
- Pisahkan komponen berdasarkan tanggung jawab.
- Simpan konten dalam satu sumber data.
- Gunakan design tokens.
- Hindari duplikasi kode.
- Gunakan penamaan file dan variabel yang konsisten.
- Jangan membuat abstraction berlebihan.
- Setiap dependency tambahan harus memiliki alasan yang jelas.
- Pastikan instruksi menjalankan project tersedia di README.

---

# 9. RENCANA IMPLEMENTASI UNTUK AI AGENTS

Pengembangan dibagi menjadi tujuh milestone. Setiap milestone harus diselesaikan dan diverifikasi sebelum melanjutkan ke milestone berikutnya.

## 9.1 Aturan Kerja untuk AI Agents

1. Baca seluruh dokumen PRD sebelum melakukan implementasi.
2. Gunakan dokumen ini sebagai single source of truth.
3. Jangan menambahkan fitur di luar scope.
4. Jangan mengubah desain utama tanpa alasan yang jelas.
5. Jangan menulis warna, spacing, dan konten secara sembarangan langsung di banyak komponen.
6. Gunakan data dari `content/portfolio.ts`.
7. Gunakan TypeScript strict mode.
8. Hindari penggunaan `any`.
9. Jangan menambahkan dependency tanpa kebutuhan yang jelas.
10. Jangan membuat komponen terlalu kompleks.
11. Pastikan setiap fitur memiliki state dan behavior yang benar.
12. Jangan membuat tombol yang hanya bersifat dekoratif tanpa fungsi.
13. Jangan menggunakan dummy interaction yang seolah-olah berhasil.
14. Jangan menampilkan data yang dibuat-buat sebagai fakta.
15. Jangan menaruh secret di repository.
16. Jalankan lint, typecheck, test, dan build setelah perubahan penting.
17. Catat keputusan teknis yang tidak dijelaskan secara eksplisit dalam PRD ke bagian Decisions di README.
18. Jangan melanjutkan ke milestone berikutnya apabila ada error penting pada milestone sebelumnya.

## 9.2 Milestone Development

### M1 — Project Foundation

Pekerjaan:

- Inisialisasi Next.js.
- Setup TypeScript strict mode.
- Setup Tailwind CSS v4.
- Setup ESLint dan Prettier.
- Membuat struktur folder utama.
- Membuat design tokens.
- Membuat layout dasar.
- Mengatur font.
- Membuat background dan container utama.

Acceptance:

- Project berhasil dijalankan.
- Build berhasil.
- Halaman memiliki background gelap.
- Kolom utama berada di tengah.
- Layout responsif dasar sudah tersedia.

### M2 — Data Model dan UI Components

Pekerjaan:

- Membuat TypeScript types.
- Membuat skema Zod.
- Membuat `content/portfolio.ts`.
- Membuat Button.
- Membuat Chip.
- Membuat Toast.
- Membuat Section Heading.
- Membuat komponen reusable yang dibutuhkan.

Acceptance:

- Data tervalidasi.
- Komponen dapat digunakan kembali.
- Tidak ada penggunaan `any` yang tidak diperlukan.
- Tidak ada data konten yang ditulis berulang pada banyak komponen.

### M3 — Top Bar dan Profile Header

Pekerjaan:

- Implementasi Top Bar.
- Implementasi banner dan avatar.
- Implementasi nama dan professional title.
- Implementasi bio.
- Implementasi Technical Highlights.
- Implementasi Download CV.
- Implementasi Hire Me.
- Implementasi informasi sosial.

Acceptance:

- Semua data berasal dari konfigurasi.
- Download CV berfungsi.
- Hire Me menuju Contact.
- Header responsif pada mobile dan desktop.

### M4 — Tab Bar dan Scroll-Spy

Pekerjaan:

- Membuat Tab Bar.
- Implementasi sticky navigation.
- Implementasi smooth scrolling.
- Implementasi IntersectionObserver.
- Implementasi hash URL.
- Implementasi reduced motion.
- Implementasi keyboard accessibility.

Acceptance:

- Semua tab menuju section yang benar.
- Tab aktif mengikuti posisi scroll.
- Hash URL sinkron.
- Judul section tidak tertutup sticky navigation.
- Tidak ada horizontal overflow pada mobile.

### M5 — Projects, Experience, dan Skills

Pekerjaan:

- Implementasi Featured Project.
- Implementasi Project Card.
- Implementasi Project Detail / Technical Overview.
- Implementasi Live Demo dan GitHub.
- Implementasi Share.
- Implementasi Experience.
- Implementasi Education & Training.
- Implementasi Leadership & Activities.
- Implementasi Skills Categories.

Acceptance:

- Seluruh section dirender berdasarkan data.
- Featured Project mendapat penekanan visual.
- Detail project dapat dibuka atau di-expand.
- Link kosong tidak dirender.
- Share berfungsi dan memiliki fallback.
- Experience dibedakan berdasarkan kategori.
- Skills tampil dalam enam kategori.

### M6 — Contact Form dan API

Pekerjaan:

- Membuat Contact Form.
- Implementasi React Hook Form.
- Implementasi validasi Zod.
- Membuat endpoint `POST /api/contact`.
- Integrasi Resend.
- Implementasi honeypot.
- Implementasi distributed rate limiting.
- Implementasi loading, success, dan error state.
- Implementasi alternatif email `mailto:`.

Acceptance:

- Validasi client dan server berjalan.
- Email dapat terkirim.
- Rate limiting berjalan.
- Honeypot berjalan.
- Error ditampilkan dengan benar.
- Form tidak menghapus data ketika pengiriman gagal.
- API key tidak terekspos di browser.

### M7 — Polish, Testing, SEO, dan Deployment

Pekerjaan:

- Implementasi SEO metadata.
- Open Graph.
- JSON-LD.
- Sitemap dan robots.
- Optimasi gambar.
- Responsive testing.
- Accessibility testing.
- Unit testing.
- E2E testing.
- Lighthouse testing.
- Deployment ke Vercel.
- Menulis README.

Acceptance:

- Seluruh functional requirements terpenuhi.
- Semua pengujian lolos.
- Tidak ada placeholder pada production.
- Environment variable production sudah dikonfigurasi.
- Website dapat diakses melalui domain production.

## 9.3 Format Laporan Milestone

Setiap milestone harus diakhiri dengan laporan yang berisi:

1. Ringkasan pekerjaan.
2. File atau komponen yang dibuat.
3. Requirement ID yang berhasil dipenuhi.
4. Hasil lint dan typecheck.
5. Hasil unit test atau E2E test jika relevan.
6. Hasil build.
7. Keputusan teknis yang diambil.
8. Masalah yang belum diselesaikan.

---

# 10. ACCEPTANCE CRITERIA DAN DEFINITION OF DONE

Project dianggap selesai apabila seluruh kriteria berikut terpenuhi.

## 10.1 Visual

- [ ] Website hanya menampilkan satu kolom utama.
- [ ] Tidak ada sidebar kiri atau kanan.
- [ ] Tidak ada bottom navigation.
- [ ] Tampilan sesuai design system.
- [ ] Tampilan desktop dan mobile konsisten.
- [ ] Tidak ada horizontal overflow pada lebar 320 px.
- [ ] Featured Project terlihat lebih menonjol.
- [ ] Tidak ada badge verified yang menyesatkan.
- [ ] Tidak ada statistik Followers atau Following palsu.
- [ ] Seluruh gambar memiliki ukuran dan alt text yang sesuai.

## 10.2 Navigation

- [ ] Klik Projects mengarah ke Projects Section.
- [ ] Klik Experience mengarah ke Experience Section.
- [ ] Klik Skills mengarah ke Skills Section.
- [ ] Klik Contact mengarah ke Contact Section.
- [ ] Sticky navigation berfungsi.
- [ ] Scroll-spy berfungsi.
- [ ] Hash URL diperbarui.
- [ ] Direct URL dengan hash bekerja.
- [ ] Reduced motion dihormati.
- [ ] Keyboard navigation berfungsi.

## 10.3 Profile Header

- [ ] Nama pemilik tampil.
- [ ] Professional title tampil.
- [ ] Bio tampil.
- [ ] Technical Highlights tampil.
- [ ] Download CV berfungsi.
- [ ] Hire Me mengarah ke Contact.
- [ ] Link sosial berfungsi.
- [ ] Open to Work hanya tampil jika diaktifkan.

## 10.4 Projects

- [ ] Project dirender dari data.
- [ ] Project diurutkan dari terbaru.
- [ ] Featured Project ditampilkan dengan benar.
- [ ] Project memiliki deskripsi dan teknologi.
- [ ] Informasi teknis dapat ditampilkan sesuai kebutuhan.
- [ ] Link Live Demo hanya tampil jika tersedia.
- [ ] Link GitHub hanya tampil jika tersedia.
- [ ] Link Case Study hanya tampil jika tersedia.
- [ ] Share menggunakan Web Share API atau Clipboard API.
- [ ] Toast hanya muncul setelah operasi berhasil.
- [ ] Tidak ada link mati.

## 10.5 Experience

- [ ] Professional Experience memiliki kategori tersendiri.
- [ ] Education & Training memiliki kategori tersendiri.
- [ ] Leadership & Activities memiliki kategori tersendiri.
- [ ] Setiap item memiliki periode.
- [ ] Setiap item memiliki deskripsi atau highlights.
- [ ] Pelatihan tidak ditampilkan sebagai pengalaman kerja.
- [ ] Bagian kosong tidak dirender.

## 10.6 Skills

- [ ] Skills dikelompokkan menjadi enam kategori.
- [ ] Skill ditampilkan sebagai chip.
- [ ] Tidak ada persentase skill yang tidak memiliki dasar.
- [ ] Kategori kosong tidak dirender.
- [ ] Semua skill dapat dipertanggungjawabkan oleh pemilik.

## 10.7 Contact Form

- [ ] Nama wajib diisi.
- [ ] Email divalidasi.
- [ ] Pesan divalidasi.
- [ ] Validasi client berfungsi.
- [ ] Validasi server berfungsi.
- [ ] Loading state muncul.
- [ ] Success state muncul.
- [ ] Error state muncul.
- [ ] Data tetap tersedia apabila request gagal.
- [ ] Email berhasil diterima oleh pemilik.
- [ ] Honeypot berfungsi.
- [ ] Rate limit berfungsi.
- [ ] Rate limit melewati batas dan menghasilkan HTTP 429.
- [ ] Tidak ada API key di sisi client.
- [ ] Alternatif kontak menggunakan `mailto:` tersedia.

## 10.8 Code Quality dan Testing

- [ ] `npm run lint` berhasil.
- [ ] `npm run typecheck` berhasil.
- [ ] `npm run test` berhasil.
- [ ] `npm run build` berhasil.
- [ ] Tidak ada error penting di browser console.
- [ ] Tidak ada TypeScript error.
- [ ] Unit test berjalan.
- [ ] E2E test untuk fitur utama berjalan.
- [ ] Semua dependency memiliki alasan penggunaan yang jelas.

## 10.9 Performance dan Accessibility

- [ ] Lighthouse Performance mobile minimal 90.
- [ ] Lighthouse Accessibility minimal 95.
- [ ] Lighthouse SEO minimal 95.
- [ ] Lighthouse Best Practices minimal 95.
- [ ] LCP di bawah 2,5 detik.
- [ ] CLS di bawah 0,1.
- [ ] Kontras warna sesuai WCAG 2.2 AA.
- [ ] Keyboard navigation berjalan.
- [ ] Focus indicator terlihat.
- [ ] Reduced motion berjalan.

## 10.10 Deployment

- [ ] Website berhasil di-deploy ke Vercel.
- [ ] Environment variable production sudah diatur.
- [ ] Contact Form dapat mengirim email pada production.
- [ ] Domain production sudah dikonfigurasi.
- [ ] Metadata dan Open Graph tervalidasi.
- [ ] Tidak ada placeholder yang tertinggal.
- [ ] README berisi petunjuk instalasi, development, dan deployment.

---

# 11. PLACEHOLDER DAN KONTEN YANG HARUS DISEDIAKAN

Data berikut harus disiapkan atau dikonfirmasi oleh pemilik sebelum website dipublikasikan.

| Item                    | Data yang Dibutuhkan                        |
| ----------------------- | ------------------------------------------- |
| Full Name               | Nama lengkap                                |
| Handle                  | Username opsional                           |
| Professional Title      | Software Engineer                           |
| Bio                     | Deskripsi profesional singkat               |
| Location                | Kota atau negara                            |
| Avatar                  | Foto profil                                 |
| Banner                  | Gambar banner                               |
| CV                      | File PDF terbaru                            |
| GitHub                  | URL profil GitHub                           |
| LinkedIn                | URL profil LinkedIn                         |
| Email                   | Alamat email profesional                    |
| Featured Project        | Informasi Pelesir Palembang                 |
| Other Projects          | 2–5 project tambahan yang relevan           |
| Project Images          | Screenshot aplikasi aktual                  |
| Live Demo               | Link deployment jika tersedia               |
| Repository              | Link GitHub jika tersedia                   |
| Professional Experience | Riwayat kerja atau internship jika tersedia |
| Education               | Pendidikan formal                           |
| Training                | Bootcamp dan program pembelajaran           |
| Leadership & Activities | Kegiatan organisasi dan kepemimpinan        |
| Skills                  | Teknologi yang benar-benar dikuasai         |
| Domain                  | Domain production                           |

## 11.1 Aturan Penggunaan Konten

- Jangan menggunakan lorem ipsum pada production.
- Jangan mengarang perusahaan, jabatan, periode kerja, atau pencapaian.
- Jangan menampilkan pelatihan sebagai pekerjaan formal.
- Jangan menampilkan teknologi yang belum pernah digunakan sebagai keahlian.
- Gunakan screenshot aplikasi yang benar-benar dibuat.
- Pastikan link repository dan demo dapat dibuka.
- Jangan menampilkan informasi pribadi yang tidak relevan dengan tujuan profesional website.
- Hindari klaim hasil yang tidak dapat dibuktikan.

---

# 12. KEPUTUSAN PRODUK DAN OPEN QUESTIONS

Untuk menghindari ambiguitas saat development, keputusan awal V2 ditetapkan sebagai berikut.

| Aspek                     | Keputusan V2                                                            |
| ------------------------- | ----------------------------------------------------------------------- |
| Website Layout            | Single-page, center column                                              |
| Design Inspiration        | X (Twitter) profile                                                     |
| Theme                     | Dark mode only                                                          |
| Primary Positioning       | Software Engineer                                                       |
| Supporting Specialization | Full Stack Development, Backend Systems, AI Integration                 |
| Main Language             | English                                                                 |
| Navigation                | Anchor navigation dengan scroll-spy                                     |
| Featured Project          | Pelesir Palembang                                                       |
| Project Detail            | Expandable section dalam halaman yang sama                              |
| Experience Structure      | Professional Experience, Education & Training, Leadership & Activities  |
| Skills Structure          | Enam kategori teknis                                                    |
| Database                  | Tidak diperlukan untuk konten portofolio                                |
| Contact Service           | Resend                                                                  |
| Rate Limiting             | Distributed rate limiting menggunakan Upstash Redis atau layanan setara |
| Hosting                   | Vercel                                                                  |
| Analytics                 | Tidak digunakan pada versi awal                                         |
| Verified Badge            | Tidak digunakan                                                         |
| Fake Social Statistics    | Tidak digunakan                                                         |
| Open to Work              | Opsional, berdasarkan kondisi aktual                                    |
| CMS                       | Tidak digunakan                                                         |
| Multi-language            | Tidak termasuk scope                                                    |

---

# 13. FINAL DEVELOPMENT DIRECTIVE

Dokumen PRD V2.0 ini merupakan acuan utama selama proses pengembangan.

Seluruh keputusan desain, struktur komponen, data, perilaku fitur, dan implementasi teknis harus mengikuti requirement yang telah dijelaskan.

Prioritas pengembangan adalah:

1. **Correctness:** Semua fitur harus bekerja sesuai kebutuhan.
2. **Maintainability:** Kode harus mudah dibaca, diubah, dan dikembangkan.
3. **Performance:** Website harus cepat dan efisien.
4. **Accessibility:** Website dapat digunakan oleh berbagai pengguna.
5. **Visual Quality:** Desain harus konsisten, minimalis, dan profesional.
6. **Security:** Seluruh endpoint dan data pengguna harus ditangani dengan aman.

Jangan menambahkan fitur hanya untuk membuat website terlihat lebih kompleks. Setiap komponen dan interaksi harus memiliki fungsi yang jelas.

Hasil akhir yang diharapkan adalah sebuah personal portfolio website yang modern, profesional, responsif, dan mampu merepresentasikan kemampuan pemilik sebagai **Software Engineer (Generalist)** melalui informasi yang kredibel serta kualitas implementasi teknis website itu sendiri.

data pada bagian contoh portfolio.ts masih berupa template dan harus disesuaikan dengan informasi aktual. Khususnya daftar skill, pengalaman, tautan demo, repository, serta pencapaian proyek. Dengan begitu, jangan menganggap contoh data sebagai informasi final dan jangan membuat klaim yang belum tentu benar.

**End of PRD — Version 2.0**
