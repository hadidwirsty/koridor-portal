export const GITHUB_OWNER = "hadidwirsty"

export function getRepoUrl(repo: string) {
  return `https://github.com/${GITHUB_OWNER}/${repo}`
}

export const CONTACT = {
  name: "Muhammad Hadid Wiransetyo",
  headline:
    "Terbuka untuk peluang kerja sebagai Software Engineer dan kolaborasi proyek.",
  location: "Semarang, Indonesia",
  email: "m.hadid.2001@gmail.com",
  website: "https://hadidwirsty.vercel.app/",
  websiteLabel: "hadidwirsty.vercel.app",
  github: "https://github.com/hadidwirsty",
  linkedin: "https://linkedin.com/in/hadidwirsty",
  cv: "https://hadidwirsty.vercel.app/cv/Muhammad-Hadid-Wiransetyo-CV-2026-ID.pdf",
} as const

export interface HeroPhase {
  id: string
  step: string
  chapter: string
  label: string
  title: string
  description: string
  image: string
  alt: string
  videoSrc: string | null
}

export interface ProjectCaseStudy {
  id: "armada" | "halte"
  code: string
  name: string
  subtitle: string
  role: string
  statusLabel: string
  isDemoReady: boolean
  demoLabel: string
  demoHref: string | null
  accessNote: string
  miniatureImage: string
  miniatureAlt: string
  modelSrc: string | null
  summary: string
  storyHeadline: string
  storyParagraphs: string[]
  keySpecs: { label: string; value: string }[]
  layers: { layer: string; detail: string }[]
  repos: { frontend: string; backend: string }
}

export interface ArmadaPoint {
  unix: number
  timeWib: string
  latitude: string
  longitude: string
  inSampleRange: boolean
}

export interface HalteFacilityState {
  door: string
  facility: string
  status: string
  observedAt: string
  reviewedAt: string
  note: string
}

export interface HalteTimelineStep {
  id: "initial" | "disruption" | "late-report"
  timeLabel: string
  title: string
  summary: string
  rows: HalteFacilityState[]
}

export interface EvidenceFact {
  tag: string
  metric: string
  title: string
  detail: string
  spanClass: string
}

export const HERO_PHASES: HeroPhase[] = [
  {
    id: "koridor",
    step: "01",
    chapter: "Bab 01",
    label: "Pantauan Koridor",
    title: "Satu bus, satu titik koordinat.",
    description:
      "Dari simulasi posisi sampai layar pengguna, lewat Go, MQTT, RabbitMQ, dan React.",
    image: "/hero/videos/phase-01-poster.webp",
    alt: "Ilustrasi 3D bus transit biru-putih berangkat dari halte modern menuju jalur koridor layang",
    videoSrc: "/hero/videos/phase-01.mp4",
  },
  {
    id: "depot",
    step: "02",
    chapter: "Bab 02",
    label: "Pagar Geografis Depot",
    title: "Batasnya lima puluh meter.",
    description:
      "Melewati pagar geografis melahirkan satu kejadian yang menunggu di antrean RabbitMQ.",
    image: "/hero/videos/phase-02-poster.webp",
    alt: "Ilustrasi 3D bus transit gandeng berhenti di dalam area depot dengan garis pagar geografis biru menyala",
    videoSrc: "/hero/videos/phase-02.mp4",
  },
  {
    id: "halte",
    step: "03",
    chapter: "Bab 03",
    label: "Aksesibilitas Halte",
    title: "Pintu mana yang bisa saya lewati?",
    description:
      "Informasi jalur tanpa tangga per pintu masuk, dari observasi yang dapat ditelusuri waktunya.",
    image: "/hero/videos/phase-03-poster.webp",
    alt: "Ilustrasi 3D halte transit modern dengan jalur landai tanpa tangga dan lift kaca menyala hangat",
    videoSrc: "/hero/videos/phase-03.mp4",
  },
  {
    id: "jaringan",
    step: "04",
    chapter: "Bab 04",
    label: "Arsitektur Lima Repositori",
    title: "Lima repositori, satu jalur.",
    description:
      "Dua studi kasus, satu standar verifikasi: kueri PostgreSQL, kontrak REST API Go, hingga papan ketik di React.",
    image: "/hero/videos/phase-04-poster.webp",
    alt: "Ilustrasi 3D pandangan udara jaringan koridor layang dan simpul transit malam hari dengan bus melaju terpadu",
    videoSrc: "/hero/videos/phase-04.mp4",
  },
]

export const PORTFOLIO_PROJECTS: ProjectCaseStudy[] = [
  {
    id: "armada",
    code: "PROYEK 01",
    name: "Koridor Armada",
    subtitle: "Dasbor posisi dan riwayat GPS bus",
    role: "Dasbor Armada Bus / Petugas operasional depot",
    statusLabel: "Dalam pengembangan",
    isDemoReady: false,
    demoLabel: "Masuk Dasbor",
    demoHref: null,
    accessNote:
      "Saat rilis, pengunjung masuk sebagai Operator Simulasi (hanya lihat) di /login.",
    miniatureImage: "/projects/miniature-armada.webp",
    miniatureAlt:
      "Diorama miniatur 3D isometrik bus transit gandeng biru-putih di atas blok beton bergaris pagar geografis biru",
    modelSrc: "/projects/miniature-armada-v3.glb",
    summary:
      "Coba peran petugas depot dengan data GPS simulasi. Lihat posisi terakhir sebuah bus, lalu pilih rentang waktu untuk memeriksa jejak perjalanannya.",
    storyHeadline: "Satu klik penyaring riwayat dari React sampai PostgreSQL",
    storyParagraphs: [
      "Dasbor Armada Bus memisahkan dua kebutuhan petugas depot melalui dua titik akses API Go: /location mengambil cap waktu terbesar untuk bus yang dipilih, sedangkan /history mengambil semua titik dalam rentang waktu secara berurutan.",
      "Pada data contoh bus B1234XYZ, memilih Rentang contoh menyaring 5 titik menjadi 3 titik yang berakhir pukul 20.51.02 WIB, sementara kartu posisi terakhir tetap menampilkan 20.51.04 WIB karena sampel terbaru berada di luar rentang penyaring.",
    ],
    keySpecs: [
      { label: "Kendaraan contoh", value: "B1234XYZ (5 titik simulasi)" },
      {
        label: "Titik akses API Go",
        value: "GET /vehicles/:id/location & /history",
      },
      {
        label: "Aliran IoT lokal",
        value: "Simulator pengirim -> Mosquitto -> Go -> PostgreSQL & RabbitMQ",
      },
      {
        label: "Akses rilis publik",
        value: "Sesi Operator Simulasi (hanya lihat)",
      },
    ],
    layers: [
      {
        layer: "React",
        detail:
          "Mengirim batas waktu detik Unix ke titik akses riwayat tanpa menimpa kartu posisi terakhir.",
      },
      {
        layer: "Go / Gin",
        detail:
          "Memvalidasi vehicle_id, start < end, lalu meneruskan parameter kueri berparameter.",
      },
      {
        layer: "PostgreSQL",
        detail:
          "Menyimpan riwayat pada tabel vehicle_locations dengan indeks vehicle_id dan timestamp.",
      },
      {
        layer: "RabbitMQ",
        detail:
          "Menyalurkan kejadian geofence_entry pada exchange fleet.events ke antrean geofence_alerts.",
      },
    ],
    repos: {
      frontend: "dashboard-armada-bus-frontend",
      backend: "dashboard-armada-bus-backend",
    },
  },
  {
    id: "halte",
    code: "PROYEK 02",
    name: "Koridor Halte",
    subtitle: "Panduan akses halte per pintu masuk",
    role: "Panduan Akses Halte / Penumpang & moderator simulasi",
    statusLabel: "Dalam pengembangan",
    isDemoReady: false,
    demoLabel: "Cari Halte",
    demoHref: null,
    accessNote:
      "Saat rilis, pencarian dan detail halte terbuka tanpa akun di /halte.",
    miniatureImage: "/projects/miniature-halte.webp",
    miniatureAlt:
      "Diorama miniatur 3D isometrik halte kaca-baja modern dengan jalur landai tanpa tangga dan lift penumpang",
    modelSrc: "/projects/miniature-halte-v3.glb",
    summary:
      "Cari halte latihan dan lihat status fasilitas per pintu masuk beserta waktu pengamatannya. Laporan lama yang baru diterima tetap masuk riwayat tanpa menimpa kondisi yang diamati paling baru.",
    storyHeadline:
      "Memisahkan waktu pengamatan dari waktu peninjauan moderator",
    storyParagraphs: [
      "Di Halte Latihan Merpati, gangguan jalur tanpa tangga Pintu Utara diamati pukul 09.00 WIB dan diterima moderator pukul 09.10 WIB. Ketika laporan lama dengan status Tersedia (diamati 08.30 WIB) baru diterima pukul 09.20 WIB, catatan itu masuk ke riwayat observasi.",
      "API Go menyimpan keputusan moderator dan observasi terbit dalam satu transaksi PostgreSQL. Saat detail halte dimuat ulang, kueri mengurutkan berdasarkan waktu pengamatan terbaru sehingga kartu publik tetap menampilkan Terganggu (diamati 09.00 WIB).",
    ],
    keySpecs: [
      {
        label: "Halte contoh",
        value: "Halte Latihan Merpati (Pintu Utara & Selatan)",
      },
      {
        label: "Aturan urutan SQL",
        value: "diamati_pada DESC, ditinjau_pada DESC NULLS LAST, id DESC",
      },
      {
        label: "Fokus kualitas",
        value:
          "Uji papan ketik, pembaca layar, perbesaran 200%, dan kontras WCAG 2.2",
      },
      {
        label: "Akses rilis publik",
        value: "Pencarian & detail terbuka tanpa akun; /moderasi di lab lokal",
      },
    ],
    layers: [
      {
        layer: "React",
        detail:
          "Menampilkan status fasilitas dalam teks jelas beserta label diamati pada dan ditinjau pada (WIB).",
      },
      {
        layer: "Go / Transaksi",
        detail:
          "Menyimpan perubahan status laporan dan baris observasi terbit secara atomik dalam satu transaksi.",
      },
      {
        layer: "PostgreSQL",
        detail:
          "Memilih observasi terbit paling baru berdasarkan waktu pengamatan, bukan waktu persetujuan.",
      },
      {
        layer: "Aksesibilitas",
        detail:
          "Membedakan status Tersedia, Terganggu, dan Belum ada informasi terverifikasi tanpa bergantung pada warna saja.",
      },
    ],
    repos: {
      frontend: "panduan-akses-halte-frontend",
      backend: "panduan-akses-halte-backend",
    },
  },
]

export const ARMADA_FIXTURE_POINTS: ArmadaPoint[] = [
  {
    unix: 1715003456,
    timeWib: "20.50.56 WIB",
    latitude: "-6.2080",
    longitude: "106.8456",
    inSampleRange: false,
  },
  {
    unix: 1715003458,
    timeWib: "20.50.58 WIB",
    latitude: "-6.2088",
    longitude: "106.8456",
    inSampleRange: true,
  },
  {
    unix: 1715003460,
    timeWib: "20.51.00 WIB",
    latitude: "-6.2087",
    longitude: "106.8456",
    inSampleRange: true,
  },
  {
    unix: 1715003462,
    timeWib: "20.51.02 WIB",
    latitude: "-6.2080",
    longitude: "106.8456",
    inSampleRange: true,
  },
  {
    unix: 1715003464,
    timeWib: "20.51.04 WIB",
    latitude: "-6.2088",
    longitude: "106.8456",
    inSampleRange: false,
  },
]

export const HALTE_FIXTURE_TIMELINE: HalteTimelineStep[] = [
  {
    id: "initial",
    timeLabel: "08.00 WIB",
    title: "Data awal (08.00 WIB)",
    summary:
      "Kondisi awal hari simulasi: jalur tanpa tangga Pintu Utara tersedia; lift Pintu Selatan belum pernah diperiksa.",
    rows: [
      {
        door: "Pintu Utara",
        facility: "Jalur tanpa tangga ke area tunggu",
        status: "Tersedia",
        observedAt: "08.00 WIB",
        reviewedAt: "Data awal simulasi",
        note: "Observasi awal pada hari simulasi.",
      },
      {
        door: "Pintu Selatan",
        facility: "Lift penumpang",
        status: "Belum ada informasi terverifikasi",
        observedAt: "Belum dicatat",
        reviewedAt: "Belum ada observasi terbit",
        note: "Fasilitas terdaftar, menunggu pemeriksaan pertama.",
      },
    ],
  },
  {
    id: "disruption",
    timeLabel: "09.10 WIB",
    title: "Gangguan baru (09.10 WIB)",
    summary:
      "Gangguan Pintu Utara diamati pukul 09.00 WIB dan diterima moderator pukul 09.10 WIB; halaman publik langsung menampilkan Terganggu.",
    rows: [
      {
        door: "Pintu Utara",
        facility: "Jalur tanpa tangga ke area tunggu",
        status: "Terganggu",
        observedAt: "09.00 WIB",
        reviewedAt: "Ditinjau 09.10 WIB",
        note: "Laporan gangguan diterbitkan sebagai observasi aktif berdasarkan waktu pengamatan 09.00 WIB.",
      },
      {
        door: "Pintu Selatan",
        facility: "Lift penumpang",
        status: "Belum ada informasi terverifikasi",
        observedAt: "Belum dicatat",
        reviewedAt: "Belum ada observasi terbit",
        note: "Status tetap terpisah per pintu masuk.",
      },
    ],
  },
  {
    id: "late-report",
    timeLabel: "09.20 WIB",
    title: "Laporan lama (09.20 WIB)",
    summary:
      "Laporan lama Tersedia (diamati 08.30 WIB) baru disetujui pukul 09.20 WIB. Kueri mengurutkan berdasarkan waktu pengamatan sehingga 09.00 WIB tetap aktif.",
    rows: [
      {
        door: "Pintu Utara",
        facility: "Jalur tanpa tangga ke area tunggu",
        status: "Terganggu",
        observedAt: "09.00 WIB",
        reviewedAt: "Ditinjau 09.10 WIB",
        note: "Laporan lama Tersedia (diamati 08.30, ditinjau 09.20) masuk riwayat tanpa menimpa kondisi 09.00 WIB.",
      },
      {
        door: "Pintu Selatan",
        facility: "Lift penumpang",
        status: "Belum ada informasi terverifikasi",
        observedAt: "Belum dicatat",
        reviewedAt: "Belum ada observasi terbit",
        note: "Status tetap terpisah per pintu masuk.",
      },
    ],
  },
]

// Sumber angka: cmd/publisher/main.go (2 dtk), internal/mqtt/subscriber.go (50 m & geofence_entry), tasks/rencana-deploy.md (5 repo).
export const EVIDENCE_FACTS: EvidenceFact[] = [
  {
    tag: "ALIRAN DATA IOT",
    metric: "2 dtk · 50 m",
    title: "Simulator pengirim dan pagar geografis",
    detail:
      "Simulator Go mengirim koordinat 3 kendaraan contoh tiap 2 detik ke topik MQTT QoS 1; radius 50 meter menerbitkan kejadian geofence_entry ke RabbitMQ.",
    spanClass: "md:col-span-7",
  },
  {
    tag: "KONDISI HALTE",
    metric: "3 status jelas",
    title: "Tanpa bergantung pada warna saja",
    detail:
      "Setiap pintu masuk memisahkan status Tersedia, Terganggu, dan Belum ada informasi terverifikasi lengkap dengan jam pengamatan WIB.",
    spanClass: "md:col-span-5",
  },
  {
    tag: "AKSESIBILITAS & GERAK",
    metric: "WCAG 2.2 AA",
    title: "Operabel lewat papan ketik dan preferensi gerak",
    detail:
      "Navigasi Tab dan panah, fokus terlihat, dialog dapat ditutup dengan Escape, serta menonaktifkan gerak saat preferensi pengurangan animasi aktif.",
    spanClass: "md:col-span-5",
  },
  {
    tag: "ARSITEKTUR RILIS GRATIS",
    metric: "5 repositori",
    title: "Terpisah antara antarmuka web dan layanan peladen",
    detail:
      "Tiga antarmuka web di Vercel Hobby dan dua layanan Go + PostgreSQL di Render Free serta Neon Free agar migrasi dan data awal tetap mandiri.",
    spanClass: "md:col-span-7",
  },
]

export const PIPELINE_STEPS = [
  {
    step: "01",
    title: "Simulator GPS",
    detail:
      "Mengirim muatan data JSON koordinat bus simulasi setiap 2 detik ke topik MQTT.",
  },
  {
    step: "02",
    title: "Perantara Pesan Mosquitto",
    detail:
      "Menerima pesan QoS 1 pada topik /fleet/vehicle/{vehicle_id}/location.",
  },
  {
    step: "03",
    title: "Layanan Go / Gin",
    detail:
      "Memvalidasi koordinat, menyimpan ke PostgreSQL, dan memeriksa radius pagar geografis 50 m.",
  },
  {
    step: "04",
    title: "RabbitMQ & Pekerja Antrean",
    detail:
      "Meneruskan kejadian geofence_entry melalui exchange fleet.events ke antrean geofence_alerts.",
  },
  {
    step: "05",
    title: "Antarmuka React",
    detail:
      "Menyajikan posisi terakhir, penyaring riwayat waktu, serta status akses fasilitas halte.",
  },
]

export const PORTFOLIO_REPOS = [
  {
    product: "Koridor (Portal Portofolio)",
    repo: "portofolio-transportasi-frontend",
    stack: "Next.js, Tailwind CSS v4, Motion",
    target: "Vercel Hobby",
    access: "Terbuka untuk publik",
  },
  {
    product: "Koridor Armada (Antarmuka Web)",
    repo: "dashboard-armada-bus-frontend",
    stack: "React, TypeScript, Tailwind CSS",
    target: "Vercel Hobby",
    access: "Masuk Operator Simulasi (/login)",
  },
  {
    product: "Koridor Armada (Layanan Peladen)",
    repo: "dashboard-armada-bus-backend",
    stack: "Go, Gin, PostgreSQL, MQTT, RabbitMQ",
    target: "Render Free + Neon Free",
    access: "Verifikasi sesi + IoT lokal Compose",
  },
  {
    product: "Koridor Halte (Antarmuka Web)",
    repo: "panduan-akses-halte-frontend",
    stack: "React, TypeScript, Uji WCAG 2.2",
    target: "Vercel Hobby",
    access: "Pencarian & detail publik (/halte)",
  },
  {
    product: "Koridor Halte (Layanan Peladen)",
    repo: "panduan-akses-halte-backend",
    stack: "Go, PostgreSQL, Transaksi Moderasi",
    target: "Render Free + Neon Free",
    access: "API publik + /moderasi di lab lokal",
  },
]
