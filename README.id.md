[English](README.md) · **Bahasa Indonesia**

# Koridor

![Beranda Koridor dengan bab pembuka tentang koordinat bus](docs/assets/readme/hero.webp)

Saat riwayat GPS bus disaring ke waktu yang lebih awal, di mana posisi terakhir bus seharusnya ditampilkan? Di Koridor, Anda bisa menguji pertanyaan ini sekaligus melihat pengaruh laporan yang terlambat terhadap informasi akses halte.

[Coba simulasi](https://koridor.vercel.app/#simulasi) · [Telusuri data](lib/portfolio-data.ts) · [Lihat pengujian](tests/portfolio-data.test.mjs)

> Repositori ini memuat antarmuka web berbahasa Indonesia. Kedua simulasi berjalan di peramban dengan data contoh. Studi kasus menjelaskan rancangan layanan. Untuk informasi perjalanan terkini, periksa kanal resmi operator.

## Dua percobaan

1. **[Koridor Armada](https://koridor.vercel.app/studi-kasus/koridor-armada)** — Pilih **Rentang 08.00.03 - 08.00.09**. Riwayat menyusut dari lima titik GPS menjadi tiga. Posisi terakhir tetap mengacu pada pukul 08.00.12 WIB.
2. **[Koridor Halte](https://koridor.vercel.app/studi-kasus/koridor-halte)** — Pilih **Gangguan baru**, lalu **Laporan lama**. Laporan yang disetujui pukul 09.20 menggambarkan kondisi pukul 08.30. Pengamatan pukul 09.00 tetap menentukan status Pintu Utara.

![Riwayat GPS setelah penyaringan dan riwayat akses Halte Latihan Merpati](docs/assets/readme/desktop.webp)

Bandingkan waktu pada baris terakhir tabel dengan **Posisi terakhir**. Di sebelah kanan, status Pintu Utara tetap **Terganggu**, sementara kondisi lift Pintu Selatan belum terverifikasi.

<details>
<summary>Tampilan ponsel · Status pintu dan waktu pengamatan</summary>

<img src="docs/assets/readme/mobile.webp" width="358" alt="Akses Pintu Utara terganggu dan lift Pintu Selatan belum terverifikasi setelah laporan lama masuk">

</details>

## Arsitektur

Next.js 16 menghasilkan halaman statis untuk setiap studi kasus saat aplikasi dibangun. Di beranda, React 19 menangani penyaringan dan garis waktu secara lokal.

```mermaid
flowchart TD
  D["Data lokal"] --> P["Beranda"]
  D --> S["Studi kasus"]
  P --> B["Papan simulasi"]
  S --> V["Model 3D"]
  B --> T["Pilih rentang GPS atau laporan halte"]
  T --> R["Riwayat GPS dan akses halte"]
```

- [Papan simulasi](components/simulation-board.tsx) memisahkan rentang riwayat GPS dari posisi terakhir. Garis waktu halte memakai data kondisi yang sudah disiapkan untuk setiap tahap peninjauan.
- [Halaman studi kasus](app/studi-kasus/%5Bslug%5D/page.tsx) menyandingkan rancangan sistem dengan [penampil 3D interaktif](components/diorama-viewer.tsx). Anda bisa memutar dan memperbesar model bus serta halte.
- [Beranda](app/page.tsx) memuat empat bab pembuka, simulasi, dan gambaran arsitektur. Tailwind CSS 4 dan Motion mengatur tata letak dan transisi.

## Menjalankan aplikasi secara lokal

Gunakan Node.js seri 22 mulai versi 22.18 dan pnpm 10 agar pengujian bisa membaca TypeScript secara langsung.

```sh
git clone https://github.com/hadidwirsty/portofolio-transportasi-frontend.git
cd portofolio-transportasi-frontend
pnpm install --frozen-lockfile
pnpm dev
```

Buka [localhost:3000](http://localhost:3000). Atur `NEXT_PUBLIC_SITE_URL` di `.env.local` untuk mengganti alamat dasar metadata dan peta situs.

## Verifikasi

```sh
pnpm test
pnpm typecheck
pnpm lint
pnpm build
pnpm start
```

[Muhammad Hadid Wiransetyo](https://github.com/hadidwirsty) · [Koridor](https://koridor.vercel.app) · [LinkedIn](https://linkedin.com/in/hadidwirsty)

© 2026 Muhammad Hadid Wiransetyo. Seluruh hak cipta dilindungi undang-undang.
