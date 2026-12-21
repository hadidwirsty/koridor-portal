<div align="center">

# Koridor: Portofolio Sistem Transportasi

Portal studi kasus sistem transportasi publik berbasis data simulasi oleh **Muhammad Hadid Wiransetyo** (portal frontend aktif, backend Armada tahap awal, repositori Halte belum dibangun).  
Menampilkan arsitektur **Koridor Armada** (Dasbor Armada Bus) dan **Koridor Halte** (Panduan Akses Halte) dengan simulasi interaktif dan diorama 3D.

[![Website](https://img.shields.io/badge/Live_Demo-koridor.vercel.app-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://koridor.vercel.app)
[![Next.js](https://img.shields.io/badge/Next.js_16-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript_5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_v4-38B2AC?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Motion](https://img.shields.io/badge/Motion_15-black?style=for-the-badge&logo=framer&logoColor=white)](https://motion.dev/)

<p align="center">
  <a href="https://koridor.vercel.app"><strong>Kunjungi Situs Web »</strong></a>
  <br />
  <br />
  <a href="https://koridor.vercel.app/studi-kasus/koridor-armada">Studi Kasus Koridor Armada</a>
  ·
  <a href="https://koridor.vercel.app/studi-kasus/koridor-halte">Studi Kasus Koridor Halte</a>
  ·
  <a href="https://hadidwirsty.vercel.app">Portofolio Personal</a>
  ·
  <a href="https://linkedin.com/in/hadidwirsty">LinkedIn</a>
  ·
  <a href="mailto:m.hadid.2001@gmail.com">Kirim Email</a>
</p>

</div>

---

## 🌟 Sekilas Proyek

Koridor Armada berawal dari latihan backend. Penyimpanan riwayat di PostgreSQL masih dirancang.

Repositori ini memuat kode sumber portal utama **Koridor** yang dibangun dengan **Next.js 16 (App Router)**, **React 19**, **TypeScript** (_strict mode_), dan **Tailwind CSS v4**. Portal ini mendokumentasikan arsitektur sistem transportasi publik berbasis data simulasi untuk dua studi kasus utama: **Koridor Armada** (pemantauan armada bus, riwayat lokasi GPS, dan deteksi geofence depot) serta **Koridor Halte** (informasi aksesibilitas fasilitas halte bagi penumpang).

---

## ✨ Fitur Unggulan

- 🎬 **Hero editorial 4 bab & Dynamic Island.** Video latar 4 fase berurutan (`01` Pantauan Koridor hingga `04` Arsitektur Lima Repositori) lengkap dengan navigasi Dynamic Island yang mengikuti bagian aktif di layar.
- 🚌 **Dua halaman studi kasus SSG.** Rute statis `/studi-kasus/koridor-armada` dan `/studi-kasus/koridor-halte` memaparkan alur kerja 3 tahap, spesifikasi teknis, keputusan rekayasa per lapisan, dan tautan lintas studi kasus.
- 📊 **Papan simulasi interaktif.** Pengunjung dapat mencoba filter rentang waktu GPS (`Unix` ke `WIB`) dan rancangan batas area depot pada Koridor Armada, serta menelusuri timeline status akses fasilitas halte pada Koridor Halte.
- 🧊 **Diorama 3D interaktif.** Model 3D armada bus dan halte ditampilkan langsung di browser menggunakan `@google/model-viewer` dengan kontrol putar dan zoom.
- 🎨 **Tema & aksesibilitas.** Mendukung mode gelap dan terang via `next-themes`, skip-link `#konten-utama`, navigasi keyboard, serta kepatuhan pada `prefers-reduced-motion`.
- 🔍 **SEO teknis & Open Graph.** Dilengkapi `robots.ts`, `sitemap.ts`, canonical URL, skema JSON-LD (`Person`, `WebSite`, `TechArticle`, `BreadcrumbList`), dan kartu Open Graph `1200x630` terpisah untuk beranda dan setiap studi kasus.

---

## 🛠️ Tech Stack

| Kategori            | Teknologi                           | Keterangan                                                                   |
| ------------------- | ----------------------------------- | ---------------------------------------------------------------------------- |
| **Framework**       | Next.js 16.4.6 (App Router)         | Server Components, SSG prerendering (`/studi-kasus/[slug]`), & Metadata API  |
| **UI Runtime**      | React & React DOM 19.3.1            | React 19 primitives & pemisahan Server/Client boundaries                     |
| **Bahasa**          | TypeScript ^5                       | Strict mode aktif dengan deklarasi tipe tambahan untuk `<model-viewer>`      |
| **Styling**         | Tailwind CSS v4 + tw-animate-css    | Token `@theme`, variabel tema gelap/terang, & helper `cn()`                  |
| **Animasi**         | Motion ^15.0.2                      | Transisi scroll-reveal terpusat di `components/motion/motion-config.ts`      |
| **Primitif UI**     | shadcn/ui (`base-luma` style)       | Komponen primitif berbasis `@base-ui/react` dan `class-variance-authority`   |
| **Viewer 3D**       | @google/model-viewer ^4.4.0         | Render diorama 3D `.glb` untuk armada bus dan halte                          |
| **Tipografi**       | Google Fonts via `next/font/google` | `Archivo` (Heading), `Instrument Sans` (Body), `IBM Plex Mono` (Data teknis) |
| **Ikon**            | Lucide React ^1.91.0                | Ikon UI modular & ikon merek SVG kustom                                      |
| **Tema**            | next-themes ^0.4.6                  | Pengelolaan tema gelap dan terang berbasis class                             |
| **Package Manager** | pnpm                                | Manajemen dependensi & skrip proyek                                          |
| **Kualitas Kode**   | ESLint 10 & Prettier 3              | `eslint-config-next` & `prettier-plugin-tailwindcss`                         |

---

## 🔗 Ekosistem Repositori

Portal ini menghubungkan dokumentasi dan simulasi interaktif ke empat repositori aplikasi pendukung (backend Armada tahap awal; frontend Armada dan repositori Halte belum dibangun):

| Studi Kasus        | Layer    | Repositori                                                                                    |
| ------------------ | -------- | --------------------------------------------------------------------------------------------- |
| **Koridor Armada** | Frontend | [dashboard-armada-bus-frontend](https://github.com/hadidwirsty/dashboard-armada-bus-frontend) |
| **Koridor Armada** | Backend  | [dashboard-armada-bus-backend](https://github.com/hadidwirsty/dashboard-armada-bus-backend)   |
| **Koridor Halte**  | Frontend | [panduan-akses-halte-frontend](https://github.com/hadidwirsty/panduan-akses-halte-frontend)   |
| **Koridor Halte**  | Backend  | [panduan-akses-halte-backend](https://github.com/hadidwirsty/panduan-akses-halte-backend)     |

---

## 📁 Struktur Direktori

```text
portofolio-transportasi-frontend/
├── app/
│   ├── studi-kasus/
│   │   └── [slug]/        # Halaman studi kasus SSG (koridor-armada & koridor-halte)
│   ├── globals.css        # Token tema Tailwind CSS v4 & variabel warna
│   ├── layout.tsx         # Root layout, font, metadata Open Graph, & JSON-LD
│   ├── page.tsx           # Halaman utama Koridor
│   ├── robots.ts          # Konfigurasi robots.txt
│   └── sitemap.ts         # Peta situs XML dinamis
├── components/
│   ├── motion/            # Primitif animasi & token motion terpusat
│   ├── nav/               # Subkomponen Dynamic Island Navigation
│   ├── ui/                # Primitif UI shadcn/ui (base-luma)
│   ├── diorama-viewer.tsx # Pembungkus @google/model-viewer 3D
│   ├── hero-*.tsx         # Modul hero editorial 4 bab & pemutar video
│   ├── simulation-board.tsx # Papan simulasi interaktif Armada & Halte
│   └── site-footer.tsx    # Footer dengan ilustrasi rute & tautan kontak
├── hooks/                 # Custom React hooks (section aktif & state navigasi)
├── lib/
│   ├── portfolio-data.ts  # Sumber data terpusat proyek, spesifikasi, & simulasi
│   ├── smooth-scroll.ts   # Utilitas smooth scroll dengan dukungan reduced motion
│   └── utils.ts           # Helper cn()
├── public/
│   ├── hero/              # Video & poster 4 fase hero
│   ├── icons/             # Ikon teknologi SVG
│   ├── projects/          # Model 3D (.glb) & aset studi kasus
│   └── og-koridor*.jpg    # Kartu Open Graph (1200x630)
├── scripts/               # Utilitas optimasi video hero & generator diorama
└── types/                 # Deklarasi tipe TypeScript tambahan (<model-viewer>)
```

---

## 🚀 Menjalankan Secara Lokal

Gunakan **Node.js 20 atau lebih baru** dan **`pnpm`**.

```bash
# 1. Clone repositori
git clone https://github.com/hadidwirsty/portofolio-transportasi-frontend.git
cd portofolio-transportasi-frontend

# 2. Pasang dependensi
pnpm install

# 3. Jalankan development server
pnpm dev
```

Buka [http://localhost:3000](http://localhost:3000) pada browser Anda.

### Perintah Kualitas Kode & Build

```bash
# Validasi tipe TypeScript
pnpm typecheck

# Audit kode dengan ESLint
pnpm lint

# Format kode otomatis dengan Prettier
pnpm format

# Kompilasi dan jalankan build produksi secara lokal
pnpm build
pnpm start
```

### Variabel Lingkungan

| Variabel               | Wajib | Default                 | Deskripsi                                                                                |
| ---------------------- | ----- | ----------------------- | ---------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL` | Tidak | `http://localhost:3000` | URL dasar untuk metadata Open Graph, Twitter, canonical, `robots.txt`, dan `sitemap.xml` |

Buat file `.env.local` bila perlu mengatur nilai lokal (file `.env*` sudah dikecualikan di `.gitignore`).

### Menambahkan Komponen UI

Komponen UI dikelola dengan `shadcn/ui` (konfigurasi di `components.json`):

```bash
pnpm dlx shadcn@latest add button
```

---

## 👤 Kontak & Profil

- **Nama:** Muhammad Hadid Wiransetyo
- **Peran:** Frontend Engineer
- **Lokasi:** Semarang, Indonesia
- **Situs Web:** [hadidwirsty.vercel.app](https://hadidwirsty.vercel.app)
- **LinkedIn:** [linkedin.com/in/hadidwirsty](https://linkedin.com/in/hadidwirsty)
- **GitHub:** [github.com/hadidwirsty](https://github.com/hadidwirsty)
- **Email:** [m.hadid.2001@gmail.com](mailto:m.hadid.2001@gmail.com)

---

## 📄 Lisensi & Hak Cipta

© 2026 Muhammad Hadid Wiransetyo. Seluruh hak cipta dilindungi undang-undang.
