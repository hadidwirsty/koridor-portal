<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Project Guide: Koridor (`koridor-portal`)

## Overview

Landing page portofolio sistem transportasi publik (**Koridor**) yang menampilkan dua studi kasus berbasis data simulasi (**Koridor Armada** dan **Koridor Halte**): portal frontend aktif, backend Armada tahap awal, dan repositori Halte belum dibangun.

## Tech Stack

- **Framework:** Next.js 16 (App Router), React 19, TypeScript (`strict: true`)
- **Package Manager:** `pnpm`
- **Styling & UI:** Tailwind CSS v4, `shadcn` (`base-luma`, `@base-ui/react`), `lucide-react`, `class-variance-authority`, `cn` (`@/lib/utils`)
- **Theme, Motion & 3D:** `next-themes`, `motion`, `@google/model-viewer` (`types/model-viewer.d.ts`)
- **Quality Tools:** ESLint 10 (`eslint-config-next`), Prettier 3 + `prettier-plugin-tailwindcss`

## Commands

- `pnpm dev` — Menjalankan server pengembangan lokal
- `pnpm build` — Build produksi Next.js
- `pnpm start` — Menjalankan hasil build produksi
- `pnpm typecheck` — Pemeriksaan tipe TypeScript (`tsc --noEmit`)
- `pnpm test` — Pengujian unit data dan kontrak teks (`node --test tests/**/*.test.mjs`)
- `pnpm lint` — Pemeriksaan lint (`eslint`)
- `pnpm format` — Format kode (`prettier --write "**/*.{ts,tsx}"`)

## Directory Map

- `app/` — Entry point App Router (`layout.tsx` dengan `Archivo` + `Instrument Sans` + `IBM Plex Mono`, `page.tsx`, `studi-kasus/[slug]/page.tsx`, `robots.ts`, `sitemap.ts`, `globals.css`, ikon aplikasi)
- `components/` — Section halaman, header seksi (`section-header.tsx`), garis rute (`route-spine.tsx`), modul hero (`hero-*.tsx`), komponen navigasi (`components/nav/`), viewer 3D (`diorama-viewer.tsx`), animasi (`components/motion/`), dan primitif UI (`components/ui/`)
- `lib/` — Data & tipe portofolio terpusat (`portfolio-data.ts`), utilitas smooth scroll (`smooth-scroll.ts`), serta utilitas (`utils.ts`)
- `hooks/` — Custom React hooks (`use-active-section.ts`, `use-island-hover.ts`, `use-island-nav-state.ts`)
- `types/` — Deklarasi tipe tambahan (termasuk JSX `<model-viewer>`)
- `tests/` — Pengujian unit data, invarian simulasi, helper URL, dan kontrak teks (`portfolio-data.test.mjs`)
- `docs/` — Aset visual dokumentasi README (`docs/assets/readme/`)
- `public/` — Aset statis teroptimasi (`hero/`, `icons/`, `projects/`, `og-koridor*.jpg`, `logo-outline.webp`)
- `scripts/` — Utilitas persiapan aset media (`prepare-hero-video.sh`, `generate-dioramas-v3.mjs`)

## Conventions

- **Formatting:** Ikuti `.prettierrc` (tanpa titik koma, kutip ganda, indentasi 2 spasi, `printWidth: 80`, urutan class Tailwind otomatis).
- **Imports & Aliases:** Gunakan alias `@/*` untuk impor internal; gunakan `cn()` dari `@/lib/utils` untuk penggabungan className kondisional.
- **Design & Motion Tokens:** Gunakan token tipografi (`--font-heading`, `--font-sans`, `--font-mono`), warna akses (`--primary-ink` / `text-primary-ink`), varian tombol `link`, serta token gerak terpusat di `components/motion/motion-config.ts`.
- **UI Copywriting:** Seluruh teks antarmuka pengguna menggunakan Bahasa Indonesia yang konsisten (kecuali nama produk, teknologi, nama repo, dan identifier teknis).
- **Accessibility & Motion:** Pertahankan skip-link (`#konten-utama`), navigasi keyboard, kontras tema terang/gelap, serta hormati `prefers-reduced-motion`.
- **Environment:** Gunakan `NEXT_PUBLIC_SITE_URL` untuk `metadataBase` (fallback `http://localhost:3000`).

## Boundaries

- Jangan pernah commit file `.env*`, kredensial/secret, aset mentah (`/assets-raw/`), atau artefak proses development lokal (`.agents/`, `docs/plans/`, cache IDE/AI).
- Jangan menghapus blok `<!-- BEGIN:nextjs-agent-rules -->` di bagian atas file ini.
- Jalankan minimal `pnpm test`, `pnpm typecheck`, `pnpm lint`, dan `pnpm build` sebelum menyatakan perubahan kode selesai.
- Jangan menjalankan perintah Git destruktif tanpa persetujuan eksplisit.
