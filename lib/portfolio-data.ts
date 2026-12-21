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
      "Rancangan aliran posisi bus simulasi lewat Go, MQTT, RabbitMQ, dan React.",
    image: "/hero/videos/phase-01-poster.webp",
    alt: "Ilustrasi 3D bus transit biru-putih berangkat dari halte modern menuju jalur koridor layang",
    videoSrc: "/hero/videos/phase-01.mp4",
  },
  {
    id: "depot",
    step: "02",
    chapter: "Bab 02",
    label: "Geofence Depot",
    shortLabel: "Geofence 75 m",
    title: "Batasnya tujuh puluh lima meter.",
    description:
      "Rancangan geofence: masuk radius 75 meter depot memicu kejadian ke antrean RabbitMQ.",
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
      "Rancangan status jalur tanpa tangga per pintu masuk sesuai waktu pengamatan.",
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
      "Portal frontend aktif; backend Armada tahap awal, repositori Halte belum dibangun.",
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
      "Studi kasus Koridor Armada (rancangan arsitektur, backend tahap awal): pantauan posisi GPS bus, filter riwayat rentang waktu, dan geofence 75 m dengan Go, MQTT, RabbitMQ, dan React.",
    ogDescription:
      "Studi kasus Koridor Armada: rancangan pantauan GPS bus dan filter riwayat berbasis Go, MQTT, RabbitMQ, dan React.",
    highlightMetric: "5 titik GPS",
    highlightLabel: "rancangan interval kirim 3 detik · radius geofence 75 m",
    summary:
      "Rancangan pemantauan posisi terakhir bus dan filter riwayat GPS per rentang waktu.",
    storyHeadline: "Satu klik filter riwayat dari React sampai PostgreSQL",
    storyParagraphs: [
      "Dalam rancangan Dashboard Armada Bus, dua kebutuhan petugas depot dipisah melalui dua endpoint API Go: /buses/:id/position mengambil recorded_at terbesar untuk bus yang dipilih, sedangkan /buses/:id/trail mengambil semua titik dalam rentang waktu secara berurutan. Saat ini backend masih tahap awal (endpoint GET /health berbasis net/http dan helper validasi, posisi terbaru, serta filter rentang in-memory).",
      "Pada data contoh bus KRD-014 (1 Desember 2026), memilih Rentang 08.00.03 - 08.00.09 menyaring 5 titik menjadi 3 titik yang berakhir pukul 08.00.09 WIB, sementara kartu posisi terakhir tetap menampilkan 08.00.12 WIB karena sampel terbaru berada di luar rentang filter.",
    ],
    workflowTitle: "Rancangan alur pantauan dan filter riwayat GPS",
    workflowSteps: [
      {
        step: "1",
        title: "Kirim koordinat simulasi",
        detail:
          "Rancangan: simulator Go mengirim payload JSON posisi 4 bus setiap 3 detik ke topik MQTT QoS 1 (koridor/armada/{bus_id}/posisi).",
      },
      {
        step: "2",
        title: "Validasi, simpan, dan cek geofence",
        detail:
          "Rancangan: layanan Go/Gin memvalidasi koordinat, menyimpan ke tabel bus_positions di PostgreSQL, lalu menerbitkan zona_depot_masuk ke RabbitMQ saat bus masuk radius 75 m.",
      },
      {
        step: "3",
        title: "Pisahkan posisi terakhir dan riwayat",
        detail:
          "Rancangan: frontend React memanggil /buses/:id/position dan /buses/:id/trail secara terpisah agar penyaringan rentang waktu tidak menimpa kartu posisi terakhir bus.",
      },
    ],
    keySpecs: [
      { label: "Bus contoh", value: "KRD-014 (5 titik)" },
      {
        label: "Rancangan API",
        value: "GET /buses/:id/position & /buses/:id/trail",
      },
      {
        label: "Rancangan IoT",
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
          "Rancangan: mengirim batas waktu detik Unix ke endpoint /buses/:id/trail tanpa menimpa kartu posisi terakhir.",
      },
      {
        layer: "Go / Gin",
        detail:
          "Tahap awal (GET /health & helper lokasi in-memory); rancangan memvalidasi bus_id, start < end, lalu meneruskan parameter query berparameter.",
      },
      {
        layer: "PostgreSQL",
        detail:
          "Rancangan: menyimpan riwayat pada tabel bus_positions dengan indeks bus_id dan recorded_at.",
      },
      {
        layer: "RabbitMQ",
        detail:
          "Rancangan: menyalurkan kejadian zona_depot_masuk pada exchange koridor.events ke antrean armada.geofence.",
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
      "Studi kasus Koridor Halte (rancangan arsitektur, repositori belum dibangun): panduan aksesibilitas jalur tanpa tangga dan lift per pintu masuk dengan urutan SQL waktu pengamatan terbaru WIB.",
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
        value:
          "Target WCAG 2.2 AA (keyboard, pembaca layar, kontras); pengujian direncanakan",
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
    unix: 1796086800,
    timeWib: "08.00.00 WIB",
    latitude: "-6.9850",
    longitude: "110.4088",
    inSampleRange: false,
  },
  {
    unix: 1796086803,
    timeWib: "08.00.03 WIB",
    latitude: "-6.9848",
    longitude: "110.4089",
    inSampleRange: true,
  },
  {
    unix: 1796086806,
    timeWib: "08.00.06 WIB",
    latitude: "-6.9845",
    longitude: "110.4090",
    inSampleRange: true,
  },
  {
    unix: 1796086809,
    timeWib: "08.00.09 WIB",
    latitude: "-6.9842",
    longitude: "110.4090",
    inSampleRange: true,
  },
  {
    unix: 1796086812,
    timeWib: "08.00.12 WIB",
    latitude: "-6.9840",
    longitude: "110.4090",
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

export const EVIDENCE_FACTS: EvidenceFact[] = [
  {
    tag: "RANCANGAN ALIRAN IOT",
    metric: "3 dtk · 75 m",
    title: "Rancangan publisher IoT & geofence",
    detail:
      "Rancangan simulator Go mengirim posisi 4 bus tiap 3 detik ke MQTT QoS 1; radius 75 m memicu kejadian ke RabbitMQ.",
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
    title: "Keyboard & gerak minimal",
    detail:
      "Dapat dioperasikan lewat keyboard (Tab, panah, Escape) dan menghormati prefers-reduced-motion.",
    spanClass: "lg:col-span-5",
  },
  {
    tag: "ARSITEKTUR",
    metric: "5 repositori",
    title: "Frontend & backend Go terpisah",
    detail:
      "Portal frontend aktif; backend Armada tahap awal (GET /health & helper in-memory); repositori Halte dan frontend Armada belum dibangun.",
    spanClass: "lg:col-span-7",
  },
]

export const PIPELINE_STEPS = [
  {
    step: "01",
    title: "Simulator GPS",
    detail: "Rancangan: mengirim koordinat JSON tiap 3 detik ke topik MQTT.",
  },
  {
    step: "02",
    title: "Mosquitto MQTT",
    detail:
      "Rancangan: menerima pesan QoS 1 di koridor/armada/{bus_id}/posisi.",
  },
  {
    step: "03",
    title: "Backend Go / Gin",
    detail:
      "Tahap awal (GET /health & helper in-memory); rancangan validasi koordinat, simpan ke PostgreSQL, cek radius 75 m.",
  },
  {
    step: "04",
    title: "RabbitMQ",
    detail:
      "Rancangan: meneruskan zona_depot_masuk lewat koridor.events ke armada.geofence.",
  },
  {
    step: "05",
    title: "Frontend React",
    detail:
      "Rancangan: menampilkan posisi terakhir, riwayat waktu, dan status halte.",
  },
]

export const PORTFOLIO_REPOS = [
  {
    product: "Koridor (Portal Portofolio)",
    repo: "portofolio-transportasi-frontend",
    stack: "Next.js, Tailwind CSS v4, Motion",
    target: "Vercel Hobby",
    access: "Aktif, terbuka untuk publik",
  },
  {
    product: "Koridor Armada (Frontend)",
    repo: "dashboard-armada-bus-frontend",
    stack: "Rancangan: React, TypeScript, Tailwind CSS",
    target: "Vercel Hobby",
    access: "Belum dibangun (rancangan /login)",
  },
  {
    product: "Koridor Armada (Backend)",
    repo: "dashboard-armada-bus-backend",
    stack: "Go (tahap awal); rancangan Gin, PostgreSQL, MQTT, RabbitMQ",
    target: "Render Free + Neon Free",
    access: "Tahap awal (GET /health & helper in-memory)",
  },
  {
    product: "Koridor Halte (Frontend)",
    repo: "panduan-akses-halte-frontend",
    stack: "Rancangan: React, TypeScript, Target WCAG 2.2 AA",
    target: "Vercel Hobby",
    access: "Belum dibangun (rancangan /halte)",
  },
  {
    product: "Koridor Halte (Backend)",
    repo: "panduan-akses-halte-backend",
    stack: "Rancangan: Go, PostgreSQL, Transaksi Moderasi",
    target: "Render Free + Neon Free",
    access: "Belum dibangun (rancangan API & /moderasi)",
  },
]
