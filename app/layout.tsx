import type { Metadata } from "next"
import { Geist_Mono, Inter } from "next/font/google"

import { ThemeProvider } from "@/components/theme-provider"
import { cn } from "@/lib/utils"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
})

const fontMono = Geist_Mono({
  subsets: ["latin"],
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
      "Dua studi kasus sistem transportasi publik berbasis data simulasi: Koridor Armada (Dasbor Armada Bus) dan Koridor Halte (Panduan Akses Halte).",
    type: "website",
    locale: "id_ID",
    images: [
      {
        url: "/hero/hero-01-corridor.webp",
        width: 1344,
        height: 756,
        alt: "Ilustrasi 3D bus transit modern melaju di jalur koridor kota pada senja hari",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Koridor | Portofolio Sistem Transportasi",
    description:
      "Studi kasus Software Engineer untuk Koridor Armada dan Koridor Halte dengan data simulasi oleh Muhammad Hadid Wiransetyo.",
    images: ["/hero/hero-01-corridor.webp"],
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
        fontMono.variable,
        "font-sans",
        inter.variable
      )}
    >
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  )
}
