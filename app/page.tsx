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

export default function Page() {
  return (
    <div className="relative min-h-svh bg-background text-foreground">
      <a
        href="#konten-utama"
        className="sr-only rounded-xl bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground shadow-lg focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:outline-2 focus:outline-offset-2 focus:outline-white"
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
