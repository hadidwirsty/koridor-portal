export const GITHUB_OWNER = "hadidwirsty"

export function getRepoUrl(repo: string) {
  return `https://github.com/${GITHUB_OWNER}/${repo}`
}

export function getSiteUrl(): string {
  const rawUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim()
  return (rawUrl || "http://localhost:3000").replace(/\/+$/, "")
}

export const CONTACT = {
  name: "Muhammad Hadid Wiransetyo",
  headline:
    "Terbuka untuk peluang kerja Software Engineer dan kolaborasi proyek.",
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
  shortLabel: string
  title: string
  description: string
  image: string
  alt: string
  videoSrc: string | null
}

export interface ProjectCaseStudy {
  id: "armada" | "halte"
  slug: string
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
  ogImage: string
  ogImageAlt: string
  seoTitle: string
  seoDescription: string
  ogDescription: string
  highlightMetric: string
  highlightLabel: string
  summary: string
  storyHeadline: string
  storyParagraphs: string[]
  workflowTitle: string
  workflowSteps: { step: string; title: string; detail: string }[]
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
    shortLabel: "Koridor",
    title: "Satu bus, satu titik koordinat.",
    description:
      "Aliran posisi bus simulasi lewat Go, MQTT, RabbitMQ, dan React.",
    image: "/hero/videos/phase-01-poster.webp",
    alt: "Ilustrasi 3D bus transit biru-putih berangkat dari halte modern menuju jalur koridor layang",
    videoSrc: "/hero/videos/phase-01.mp4",
  },
  {
    id: "depot",
    step: "02",
    chapter: "Bab 02",
    label: "Geofence Depot",
    shortLabel: "Geofence 50 m",
    title: "Batasnya lima puluh meter.",
    description:
      "Masuk radius 50 meter depot memicu kejadian ke antrean RabbitMQ.",
    image: "/hero/videos/phase-02-poster.webp",
    alt: "Ilustrasi 3D bus transit gandeng berhenti di dalam area depot dengan garis geofence biru menyala",
    videoSrc: "/hero/videos/phase-02.mp4",
  },
  {
    id: "halte",
    step: "03",
    chapter: "Bab 03",
    label: "Aksesibilitas Halte",
    shortLabel: "Akses Halte",
    title: "Pintu mana yang bisa saya lewati?",
    description:
      "Status jalur tanpa tangga per pintu masuk sesuai waktu pengamatan.",
    image: "/hero/videos/phase-03-poster.webp",
    alt: "Ilustrasi 3D halte transit modern dengan jalur landai tanpa tangga dan lift kaca menyala hangat",
    videoSrc: "/hero/videos/phase-03.mp4",
  },
  {
    id: "jaringan",
    step: "04",
    chapter: "Bab 04",
    label: "Arsitektur Lima Repositori",
    shortLabel: "5 Repositori",
    title: "Lima repositori, satu jalur.",
    description:
      "Dua studi kasus fullstack dengan PostgreSQL, REST API Go, dan frontend React.",
    image: "/hero/videos/phase-04-poster.webp",
    alt: "Ilustrasi 3D pandangan udara jaringan koridor layang dan simpul transit malam hari dengan bus melaju terpadu",
    videoSrc: "/hero/videos/phase-04.mp4",
  },
]

export const PORTFOLIO_PROJECTS: ProjectCaseStudy[] = [
  {
    id: "armada",
    slug: "koridor-armada",
    code: "PROYEK 01",
    name: "Koridor Armada",
    subtitle: "Dashboard posisi dan riwayat GPS bus",
    role: "Petugas operasional depot",
    statusLabel: "Dalam pengembangan",
    isDemoReady: false,
    demoLabel: "Masuk Dashboard",
    demoHref: null,
    accessNote: "Akses rilis: Operator Simulasi di /login.",
    miniatureImage: "/projects/miniature-armada.webp",
    miniatureAlt:
      "Diorama miniatur 3D isometrik bus transit gandeng biru-putih di atas blok beton bergaris geofence biru",
    modelSrc: "/projects/miniature-armada-v3.glb",
    ogImage: "/og-koridor-armada.jpg",
    ogImageAlt:
      "Kartu pratinjau studi kasus Koridor Armada dengan tombol Baca Studi Kasus dan diorama 3D bus transit",
    seoTitle: "Koridor Armada | Studi Kasus Koridor",
    seoDescription:
      "Studi kasus fullstack Koridor Armada: pantauan posisi GPS bus, filter riwayat rentang waktu, dan geofence 50 m berbasis Go, MQTT, RabbitMQ, dan React.",
    ogDescription:
      "Studi kasus Koridor Armada: pantauan GPS bus dan filter riwayat berbasis Go, MQTT, RabbitMQ, dan React.",
    highlightMetric: "5 titik GPS",
    highlightLabel: "interval kirim 2 detik · radius geofence 50 m",
    summary:
      "Pantau posisi terakhir bus dan saring riwayat GPS per rentang waktu.",
    storyHeadline: "Satu klik filter riwayat dari React sampai PostgreSQL",
    storyParagraphs: [
      "Dashboard Armada Bus memisahkan dua kebutuhan petugas depot melalui dua endpoint API Go: /location mengambil timestamp terbesar untuk bus yang dipilih, sedangkan /history mengambil semua titik dalam rentang waktu secara berurutan.",
      "Pada data contoh bus B1234XYZ, memilih Rentang 20.50.58 - 20.51.02 menyaring 5 titik menjadi 3 titik yang berakhir pukul 20.51.02 WIB, sementara kartu posisi terakhir tetap menampilkan 20.51.04 WIB karena sampel terbaru berada di luar rentang filter.",
    ],
    workflowTitle: "Alur pantauan dan filter riwayat GPS",
    workflowSteps: [
      {
        step: "1",
        title: "Kirim koordinat simulasi",
        detail:
          "Simulator Go mengirim payload JSON posisi 3 bus setiap 2 detik ke topik MQTT QoS 1 (/fleet/vehicle/{vehicle_id}/location).",
      },
      {
        step: "2",
        title: "Validasi, simpan, dan cek geofence",
        detail:
          "Layanan Go/Gin memvalidasi koordinat, menyimpan ke tabel vehicle_locations di PostgreSQL, lalu menerbitkan geofence_entry ke RabbitMQ saat bus masuk radius 50 m.",
      },
      {
        step: "3",
        title: "Pisahkan posisi terakhir dan riwayat",
        detail:
          "Frontend React memanggil /location dan /history secara terpisah agar penyaringan rentang waktu tidak menimpa kartu posisi terakhir bus.",
      },
    ],
    keySpecs: [
      { label: "Kendaraan contoh", value: "B1234XYZ (5 titik)" },
      {
        label: "Endpoint API",
        value: "GET /vehicles/:id/location & /history",
      },
      {
        label: "Aliran IoT",
        value: "Simulator -> Mosquitto -> Go -> PostgreSQL & RabbitMQ",
      },
      {
        label: "Akses rilis",
        value: "Operator Simulasi (hanya lihat)",
      },
    ],
    layers: [
      {
        layer: "React",
        detail:
          "Mengirim batas waktu detik Unix ke endpoint riwayat tanpa menimpa kartu posisi terakhir.",
      },
      {
        layer: "Go / Gin",
        detail:
          "Memvalidasi vehicle_id, start < end, lalu meneruskan parameter query berparameter.",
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
    slug: "koridor-halte",
    code: "PROYEK 02",
    name: "Koridor Halte",
    subtitle: "Panduan akses halte per pintu masuk",
    role: "Penumpang & moderator",
    statusLabel: "Dalam pengembangan",
    isDemoReady: false,
    demoLabel: "Cari Halte",
    demoHref: null,
    accessNote: "Akses rilis: pencarian halte terbuka di /halte.",
    miniatureImage: "/projects/miniature-halte.webp",
    miniatureAlt:
      "Diorama miniatur 3D isometrik halte kaca-baja modern dengan jalur landai tanpa tangga dan lift penumpang",
    modelSrc: "/projects/miniature-halte-v3.glb",
    ogImage: "/og-koridor-halte.jpg",
    ogImageAlt:
      "Kartu pratinjau studi kasus Koridor Halte dengan tombol Baca Studi Kasus dan diorama 3D halte transit",
    seoTitle: "Koridor Halte | Studi Kasus Koridor",
    seoDescription:
      "Studi kasus fullstack Koridor Halte: panduan aksesibilitas jalur tanpa tangga dan lift per pintu masuk dengan urutan SQL waktu pengamatan terbaru WIB.",
    ogDescription:
      "Studi kasus Koridor Halte: panduan jalur tanpa tangga dan lift per pintu sesuai waktu pengamatan terbaru.",
    highlightMetric: "3 status jelas",
    highlightLabel: "Tersedia, Terganggu, Belum terverifikasi per pintu",
    summary:
      "Cek status jalur tanpa tangga dan lift per pintu sesuai waktu pengamatan terbaru.",
    storyHeadline:
      "Memisahkan waktu pengamatan dari waktu peninjauan moderator",
    storyParagraphs: [
      "Di Halte Latihan Merpati, gangguan jalur tanpa tangga Pintu Utara diamati pukul 09.00 WIB dan diterima moderator pukul 09.10 WIB. Ketika laporan lama dengan status Tersedia (diamati 08.30 WIB) baru diterima pukul 09.20 WIB, catatan itu masuk ke riwayat observasi.",
      "API Go menyimpan keputusan moderator dan observasi terbit dalam satu transaksi PostgreSQL. Saat detail halte dimuat ulang, query mengurutkan berdasarkan waktu pengamatan terbaru sehingga kartu publik tetap menampilkan Terganggu (diamati 09.00 WIB).",
    ],
    workflowTitle: "Alur observasi dan publikasi status halte",
    workflowSteps: [
      {
        step: "1",
        title: "Catat kondisi per pintu masuk",
        detail:
          "Status jalur tanpa tangga dan lift dicatat terpisah untuk Pintu Utara dan Pintu Selatan lengkap dengan waktu pengamatan (WIB).",
      },
      {
        step: "2",
        title: "Tinjau dalam satu transaksi",
        detail:
          "API Go menyimpan keputusan moderator dan baris observasi terbit secara atomik di PostgreSQL agar status publik selalu konsisten.",
      },
      {
        step: "3",
        title: "Urutkan berdasar waktu pengamatan",
        detail:
          "Urutan diamati_pada DESC, ditinjau_pada DESC NULLS LAST, id DESC menjaga laporan lama yang baru ditinjau tidak menimpa gangguan terbaru.",
      },
    ],
    keySpecs: [
      {
        label: "Halte contoh",
        value: "Halte Latihan Merpati (Utara & Selatan)",
      },
      {
        label: "Urutan SQL",
        value: "diamati_pada DESC, ditinjau_pada DESC NULLS LAST, id DESC",
      },
      {
        label: "Aksesibilitas",
        value: "Keyboard, screen reader, kontras WCAG 2.2",
      },
      {
        label: "Akses rilis",
        value: "Terbuka di /halte; /moderasi di lab lokal",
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
          "Membedakan status Tersedia, Terganggu, dan Belum terverifikasi dengan teks jelas, bukan warna saja.",
      },
    ],
    repos: {
      frontend: "panduan-akses-halte-frontend",
      backend: "panduan-akses-halte-backend",
    },
  },
]

export function getProjectBySlug(slug: string): ProjectCaseStudy | undefined {
  return PORTFOLIO_PROJECTS.find((project) => project.slug === slug)
}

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
      "Kondisi awal: jalur Pintu Utara tersedia; lift Pintu Selatan belum pernah diperiksa.",
    rows: [
      {
        door: "Pintu Utara",
        facility: "Jalur tanpa tangga ke area tunggu",
        status: "Tersedia",
        observedAt: "08.00 WIB",
        reviewedAt: "Data awal",
        note: "Observasi awal hari simulasi.",
      },
      {
        door: "Pintu Selatan",
        facility: "Lift penumpang",
        status: "Belum terverifikasi",
        observedAt: "Belum dicatat",
        reviewedAt: "Belum terbit",
        note: "Menunggu pemeriksaan pertama.",
      },
    ],
  },
  {
    id: "disruption",
    timeLabel: "09.10 WIB",
    title: "Gangguan baru (09.10 WIB)",
    summary:
      "Gangguan Pintu Utara diamati 09.00 WIB dan diterima 09.10 WIB; status publik berubah menjadi Terganggu.",
    rows: [
      {
        door: "Pintu Utara",
        facility: "Jalur tanpa tangga ke area tunggu",
        status: "Terganggu",
        observedAt: "09.00 WIB",
        reviewedAt: "09.10 WIB",
        note: "Laporan gangguan aktif sesuai waktu pengamatan 09.00 WIB.",
      },
      {
        door: "Pintu Selatan",
        facility: "Lift penumpang",
        status: "Belum terverifikasi",
        observedAt: "Belum dicatat",
        reviewedAt: "Belum terbit",
        note: "Status terpisah per pintu masuk.",
      },
    ],
  },
  {
    id: "late-report",
    timeLabel: "09.20 WIB",
    title: "Laporan lama (09.20 WIB)",
    summary:
      "Laporan lama Tersedia (08.30 WIB) disetujui 09.20 WIB, namun status tetap Terganggu karena 09.00 WIB lebih baru.",
    rows: [
      {
        door: "Pintu Utara",
        facility: "Jalur tanpa tangga ke area tunggu",
        status: "Terganggu",
        observedAt: "09.00 WIB",
        reviewedAt: "09.10 WIB",
        note: "Laporan 08.30 WIB masuk riwayat tanpa menimpa kondisi 09.00 WIB.",
      },
      {
        door: "Pintu Selatan",
        facility: "Lift penumpang",
        status: "Belum terverifikasi",
        observedAt: "Belum dicatat",
        reviewedAt: "Belum terbit",
        note: "Status terpisah per pintu masuk.",
      },
    ],
  },
]

// Sumber angka: cmd/publisher/main.go (2 dtk), internal/mqtt/subscriber.go (50 m & geofence_entry), tasks/rencana-deploy.md (5 repo).
export const EVIDENCE_FACTS: EvidenceFact[] = [
  {
    tag: "ALIRAN DATA IOT",
    metric: "2 dtk · 50 m",
    title: "Publisher IoT & geofence",
    detail:
      "Simulator Go mengirim posisi 3 bus tiap 2 detik ke MQTT QoS 1; radius 50 m memicu kejadian ke RabbitMQ.",
    spanClass: "lg:col-span-7",
  },
  {
    tag: "KONDISI HALTE",
    metric: "3 status jelas",
    title: "Teks status per pintu",
    detail:
      "Memisahkan Tersedia, Terganggu, dan Belum terverifikasi dengan jam pengamatan WIB.",
    spanClass: "lg:col-span-5",
  },
  {
    tag: "AKSESIBILITAS",
    metric: "Keyboard & Motion",
    title: "Fokus jelas & gerak minimal",
    detail:
      "Dapat dioperasikan lewat Tab, panah, dan Escape, serta mengikuti prefers-reduced-motion.",
    spanClass: "lg:col-span-5",
  },
  {
    tag: "ARSITEKTUR",
    metric: "5 repositori",
    title: "Frontend & backend Go terpisah",
    detail:
      "Tiga frontend di Vercel Hobby; dua backend Go dan PostgreSQL di Render serta Neon.",
    spanClass: "lg:col-span-7",
  },
]

export const PIPELINE_STEPS = [
  {
    step: "01",
    title: "Simulator GPS",
    detail: "Mengirim koordinat JSON tiap 2 detik ke topik MQTT.",
  },
  {
    step: "02",
    title: "Mosquitto MQTT",
    detail: "Menerima pesan QoS 1 di /fleet/vehicle/{vehicle_id}/location.",
  },
  {
    step: "03",
    title: "Backend Go / Gin",
    detail: "Validasi koordinat, simpan ke PostgreSQL, cek radius 50 m.",
  },
  {
    step: "04",
    title: "RabbitMQ",
    detail: "Meneruskan geofence_entry lewat fleet.events ke geofence_alerts.",
  },
  {
    step: "05",
    title: "Frontend React",
    detail: "Menampilkan posisi terakhir, riwayat waktu, dan status halte.",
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
    product: "Koridor Armada (Frontend)",
    repo: "dashboard-armada-bus-frontend",
    stack: "React, TypeScript, Tailwind CSS",
    target: "Vercel Hobby",
    access: "Masuk Operator Simulasi (/login)",
  },
  {
    product: "Koridor Armada (Backend)",
    repo: "dashboard-armada-bus-backend",
    stack: "Go, Gin, PostgreSQL, MQTT, RabbitMQ",
    target: "Render Free + Neon Free",
    access: "Verifikasi sesi + IoT lokal Compose",
  },
  {
    product: "Koridor Halte (Frontend)",
    repo: "panduan-akses-halte-frontend",
    stack: "React, TypeScript, Uji WCAG 2.2",
    target: "Vercel Hobby",
    access: "Pencarian & detail publik (/halte)",
  },
  {
    product: "Koridor Halte (Backend)",
    repo: "panduan-akses-halte-backend",
    stack: "Go, PostgreSQL, Transaksi Moderasi",
    target: "Render Free + Neon Free",
    access: "API publik + /moderasi di lab lokal",
  },
]
