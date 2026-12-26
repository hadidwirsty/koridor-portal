import { ArchitectureSection } from "@/components/architecture-section"
import { ContactSection } from "@/components/contact-section"
import { HeroShowcase } from "@/components/hero-showcase"
import { Navbar } from "@/components/navbar"
import { ProjectSection } from "@/components/project-section"
import { RouteSpine } from "@/components/route-spine"
import { SimulationBoard } from "@/components/simulation-board"
import { SiteFooter } from "@/components/site-footer"
import { SmoothScrollHandler } from "@/components/smooth-scroll-handler"
import { TechMarquee } from "@/components/tech-marquee"
import { getSiteUrl, KORIDOR_STATUS } from "@/lib/portfolio-data"

const siteUrl = getSiteUrl()

const homePageJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": `${siteUrl}/#webpage`,
  url: siteUrl,
  name: "Koridor | Portofolio Sistem Transportasi",
  description: KORIDOR_STATUS,
  inLanguage: "id-ID",
  isPartOf: {
    "@id": `${siteUrl}/#website`,
  },
  author: {
    "@id": `${siteUrl}/#person`,
  },
  primaryImageOfPage: `${siteUrl}/og-koridor.jpg`,
}

export default function Page() {
  return (
    <div className="relative min-h-svh bg-background text-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(homePageJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <a
        href="#konten-utama"
        className="sr-only rounded-xl bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground shadow-lg focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-60 focus:outline-2 focus:outline-offset-2 focus:outline-white"
      >
        Lewati ke konten utama
      </a>
      <SmoothScrollHandler />
      <RouteSpine />
      <Navbar />
      <main id="konten-utama">
        <HeroShowcase />
        <TechMarquee />
        <ProjectSection />
        <SimulationBoard />
        <ArchitectureSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </div>
  )
}
