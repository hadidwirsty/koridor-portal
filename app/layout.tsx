import type { Metadata } from "next"
import { Archivo, IBM_Plex_Mono, Instrument_Sans } from "next/font/google"

import { ThemeProvider } from "@/components/theme-provider"
import { cn } from "@/lib/utils"
import "./globals.css"

const archivo = Archivo({
  subsets: ["latin"],
  weight: "variable",
  axes: ["wdth"],
  variable: "--font-heading",
})

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  weight: "variable",
  variable: "--font-sans",
})

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
})

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
  ),
  title: "Koridor | Portofolio Sistem Transportasi",
  description:
    "Koridor adalah portofolio Software Engineer oleh Muhammad Hadid Wiransetyo menggunakan Go, PostgreSQL, MQTT, RabbitMQ, dan React: Koridor Armada dan Koridor Halte berbasis data simulasi.",
  openGraph: {
    title: "Koridor | Portofolio Sistem Transportasi",
    description:
      "Dua studi kasus sistem transportasi publik berbasis data simulasi: Koridor Armada (Dashboard Armada Bus) dan Koridor Halte (Panduan Akses Halte).",
    type: "website",
    locale: "id_ID",
    images: [
      {
        url: "/hero/videos/phase-01-poster.webp",
        width: 1920,
        height: 1080,
        alt: "Ilustrasi 3D bus transit biru-putih berangkat dari halte modern menuju jalur koridor layang",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Koridor | Portofolio Sistem Transportasi",
    description:
      "Studi kasus Software Engineer untuk Koridor Armada dan Koridor Halte dengan data simulasi oleh Muhammad Hadid Wiransetyo.",
    images: ["/hero/videos/phase-01-poster.webp"],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="id"
      suppressHydrationWarning
      className={cn(
        "antialiased",
        instrumentSans.variable,
        archivo.variable,
        ibmPlexMono.variable,
        "font-sans"
      )}
    >
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  )
}
