import type { Metadata } from "next"
import { Archivo, IBM_Plex_Mono, Instrument_Sans } from "next/font/google"

import { ThemeProvider } from "@/components/theme-provider"
import { CONTACT, getSiteUrl } from "@/lib/portfolio-data"
import { cn } from "@/lib/utils"
import "./globals.css"

const siteUrl = getSiteUrl()
const siteTitle = "Koridor | Portofolio Sistem Transportasi"
const siteDescription =
  "Koridor adalah portofolio Software Engineer oleh Muhammad Hadid Wiransetyo menggunakan Go, PostgreSQL, MQTT, RabbitMQ, dan React: Koridor Armada dan Koridor Halte berbasis data simulasi."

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
  metadataBase: new URL(siteUrl),
  title: siteTitle,
  description: siteDescription,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: siteTitle,
    description:
      "Dua studi kasus sistem transportasi publik berbasis data simulasi: Koridor Armada (Dashboard Armada Bus) dan Koridor Halte (Panduan Akses Halte).",
    url: "/",
    siteName: "Koridor",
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
    title: siteTitle,
    description:
      "Studi kasus Software Engineer untuk Koridor Armada dan Koridor Halte dengan data simulasi oleh Muhammad Hadid Wiransetyo.",
    images: ["/hero/videos/phase-01-poster.webp"],
  },
}

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: CONTACT.name,
      jobTitle: "Software Engineer",
      url: CONTACT.website,
      email: `mailto:${CONTACT.email}`,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Semarang",
        addressCountry: "ID",
      },
      sameAs: [CONTACT.website, CONTACT.github, CONTACT.linkedin],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: siteTitle,
      description: siteDescription,
      inLanguage: "id-ID",
      author: {
        "@id": `${siteUrl}/#person`,
      },
    },
    {
      "@type": "WebPage",
      "@id": `${siteUrl}/#webpage`,
      url: siteUrl,
      name: siteTitle,
      description: siteDescription,
      inLanguage: "id-ID",
      isPartOf: {
        "@id": `${siteUrl}/#website`,
      },
      author: {
        "@id": `${siteUrl}/#person`,
      },
      primaryImageOfPage: `${siteUrl}/hero/videos/phase-01-poster.webp`,
    },
  ],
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  )
}
