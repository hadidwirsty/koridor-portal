import Link from "next/link"
import { ArrowUpRight, FileText, Globe, Mail, MapPin } from "lucide-react"

import { ArmadaBlueprintSvg } from "@/components/koridor-blueprints"
import { KoridorLogo } from "@/components/koridor-logo"
import { Reveal } from "@/components/motion/reveal"
import { GithubIcon, LinkedinIcon } from "@/components/social-icons"
import { ThemeModeSwitch } from "@/components/theme-mode-switch"
import { Separator } from "@/components/ui/separator"
import { CONTACT, getRepoUrl, PORTFOLIO_REPOS } from "@/lib/portfolio-data"

const FOOTER_NAV_LINKS = [
  { label: "Beranda", href: "#hero" },
  { label: "Aplikasi", href: "#aplikasi" },
  { label: "Papan Simulasi", href: "#simulasi" },
  { label: "Alur Data", href: "#alur" },
  { label: "Arsitektur", href: "#arsitektur" },
  { label: "Kontak", href: "#kontak" },
] as const

const LINK_CLASS =
  "inline-flex min-h-11 max-w-full items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"

interface SiteFooterProps {
  linkPrefix?: string
}

/**
 * Site footer uniting structured navigation, repositories, contact info,
 * and a Koridor Armada wireframe bus elevation above the colophon bar.
 */
export function SiteFooter({ linkPrefix = "" }: SiteFooterProps) {
  return (
    <footer className="overflow-hidden border-t border-border bg-background pt-10 pb-6 text-muted-foreground sm:pt-12 lg:pt-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-5 pb-6 sm:gap-6 md:flex-row md:items-start lg:pb-8">
            <div className="max-w-sm">
              <div className="flex items-center gap-2.5">
                <KoridorLogo className="h-7 w-auto shrink-0" />
                <p className="font-mono text-xs font-semibold tracking-[0.18em] text-foreground uppercase">
                  Koridor
                </p>
              </div>
              <p className="mt-2.5 text-lg font-medium text-foreground sm:mt-3">
                {CONTACT.name}
              </p>
              <p className="mt-1 font-mono text-xs text-muted-foreground">
                Software Engineer · Portofolio Sistem Transportasi
              </p>
            </div>

            <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
              Dua rancangan studi kasus sistem transportasi publik berbasis Go,
              MQTT, RabbitMQ, dan React. Seluruh rute, posisi bus, dan status
              halte adalah data simulasi.
            </p>
          </div>
        </Reveal>

        <Separator />

        <div className="mt-6 grid grid-cols-1 gap-x-6 gap-y-6 sm:mt-7 sm:grid-cols-2 md:grid-cols-[0.75fr_1.35fr_1.15fr] lg:mt-8 lg:grid-cols-[0.85fr_1.35fr_1.2fr] lg:gap-x-8">
          <div>
            <h2 className="font-mono text-xs font-semibold tracking-wider text-foreground uppercase">
              Navigasi
            </h2>
            <nav aria-label="Navigasi kaki halaman" className="mt-2.5 sm:mt-3">
              <ul className="grid grid-cols-2 gap-x-4 gap-y-0.5 sm:grid-cols-1">
                {FOOTER_NAV_LINKS.map((item) => (
                  <li key={item.href}>
                    {linkPrefix ? (
                      <Link
                        href={`${linkPrefix}${item.href}`}
                        className={LINK_CLASS}
                      >
                        {item.label}
                      </Link>
                    ) : (
                      <a href={item.href} className={LINK_CLASS}>
                        {item.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="min-w-0">
            <h2 className="font-mono text-xs font-semibold tracking-wider text-foreground uppercase">
              Repositori
            </h2>
            <ul className="mt-3 space-y-0.5">
              {PORTFOLIO_REPOS.map((row) => (
                <li key={row.repo} className="min-w-0">
                  <a
                    href={getRepoUrl(row.repo)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${LINK_CLASS} font-mono text-xs sm:text-[13px]`}
                  >
                    <span className="truncate">{row.repo}</span>
                    <ArrowUpRight
                      className="size-3.5 shrink-0 opacity-70"
                      aria-hidden="true"
                    />
                    <span className="sr-only"> (buka di tab baru)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="min-w-0 sm:col-span-2 md:col-span-1">
            <h2 className="font-mono text-xs font-semibold tracking-wider text-foreground uppercase">
              Hubungi Langsung
            </h2>
            <ul className="mt-3 space-y-1">
              <li className="min-w-0">
                <a href={`mailto:${CONTACT.email}`} className={LINK_CLASS}>
                  <Mail className="size-4 shrink-0" aria-hidden="true" />
                  <span className="break-all">{CONTACT.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={CONTACT.cv}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={LINK_CLASS}
                >
                  <FileText className="size-4 shrink-0" aria-hidden="true" />
                  <span>Unduh CV (PDF)</span>
                  <span className="sr-only"> (buka di tab baru)</span>
                </a>
              </li>
              <li>
                <a
                  href={CONTACT.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={LINK_CLASS}
                >
                  <Globe className="size-4 shrink-0" aria-hidden="true" />
                  <span>{CONTACT.websiteLabel}</span>
                  <ArrowUpRight
                    className="size-3.5 shrink-0 opacity-70"
                    aria-hidden="true"
                  />
                  <span className="sr-only"> (buka di tab baru)</span>
                </a>
              </li>
              <li className="flex items-start gap-2 pt-2.5 text-sm text-muted-foreground">
                <MapPin className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                <span>
                  {CONTACT.name}
                  <br />
                  {CONTACT.location}
                </span>
              </li>
              <li className="flex flex-wrap gap-x-5 pt-1">
                <a
                  href={CONTACT.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={LINK_CLASS}
                >
                  <GithubIcon className="size-4 shrink-0" />
                  <span>GitHub</span>
                  <ArrowUpRight
                    className="size-3.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span className="sr-only"> (buka di tab baru)</span>
                </a>
                <a
                  href={CONTACT.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={LINK_CLASS}
                >
                  <LinkedinIcon className="size-4 shrink-0" />
                  <span>LinkedIn</span>
                  <ArrowUpRight
                    className="size-3.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span className="sr-only"> (buka di tab baru)</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-6 sm:mt-8 lg:mt-10">
          <ArmadaBlueprintSvg />
        </div>

        <Separator className="mt-4 sm:mt-5 lg:mt-6" />

        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 font-mono text-[11px] text-muted-foreground sm:gap-4 sm:pt-5 sm:text-xs">
          <span className="wrap-break-word">2026 Koridor / {CONTACT.name}</span>
          <span>Data simulasi · Next.js + Motion</span>
          <ThemeModeSwitch placement="inline" className="ml-auto" />
        </div>
      </div>
    </footer>
  )
}
