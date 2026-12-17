# Koridor — Portofolio Sistem Transportasi

Antarmuka utama (**Koridor**) untuk portofolio rekayasa fullstack sistem transportasi publik oleh Muhammad Hadid Wiransetyo. Halaman ini menyajikan dua studi kasus berbasis data simulasi: **Koridor Armada** (Dasbor Armada Bus) dan **Koridor Halte** (Panduan Akses Halte), lengkap dengan papan simulasi interaktif, diorama 3D, dan ringkasan arsitektur.

**Demo langsung:** [koridor.vercel.app](https://koridor.vercel.app)

## Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org/) (App Router) & [React 19](https://react.dev/)
- **Bahasa:** TypeScript (`strict`)
- **Styling & UI:** Tailwind CSS v4, [shadcn/ui](https://ui.shadcn.com/) (`base-luma`, `@base-ui/react`), Lucide Icons
- **Tipografi:** `Archivo` (heading), `Instrument Sans` (isi), `IBM Plex Mono` (data teknis) via `next/font/google`
- **Tema, Animasi & 3D:** `next-themes`, `motion`, `@google/model-viewer`
- **Tooling:** pnpm, ESLint 10 (`eslint-config-next`), Prettier 3

## Memulai Pengembangan Lokal

### Prasyarat

- Node.js 20+
- `pnpm`

### Instalasi & Menjalankan Server

```bash
pnpm install
pnpm dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser.

### Variabel Lingkungan

| Variabel | Wajib | Default | Deskripsi |
| --- | --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Tidak | `http://localhost:3000` | URL dasar untuk metadata Open Graph, Twitter, canonical, `robots.txt`, dan `sitemap.xml` |

Buat file `.env.local` bila perlu mengatur nilai lokal (file `.env*` sudah dikecualikan di `.gitignore`).

## Perintah Tersedia

```bash
pnpm dev        # Menjalankan server pengembangan lokal
pnpm build      # Membangun aplikasi untuk produksi
pnpm start      # Menjalankan hasil build produksi
pnpm typecheck  # Memeriksa tipe TypeScript (tsc --noEmit)
pnpm lint       # Menjalankan ESLint
pnpm format     # Memformat file TypeScript/TSX dengan Prettier
```

## Menambahkan Komponen UI

Komponen UI dikelola dengan `shadcn/ui` (konfigurasi di `components.json`):

```bash
pnpm dlx shadcn@latest add button
```

Komponen akan ditempatkan di `components/ui/` dan dapat diimpor melalui alias `@/`:

```tsx
import { Button } from "@/components/ui/button"
```

## Struktur Direktori

```text
├── app/          # Layout, halaman utama, stylesheet global, dan ikon aplikasi
├── components/   # Section halaman, modul hero editorial, garis rute, navigasi (nav/), diorama 3D, animasi (motion/), dan primitif UI (ui/)
├── hooks/        # Custom React hooks (use-active-section.ts, use-island-hover.ts, use-island-nav-state.ts)
├── lib/          # Data simulasi & konfigurasi portofolio (portfolio-data.ts), smooth scroll (smooth-scroll.ts), serta utilitas (utils.ts)
├── public/       # Aset statis teroptimasi (video/poster hero, ikon teknologi SVG, model 3D GLB, logo outline Koridor)
├── scripts/      # Skrip optimasi media dan generator diorama
└── types/        # Deklarasi tipe TypeScript tambahan
```
