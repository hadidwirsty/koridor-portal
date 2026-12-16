import { ArrowUpRight, FileText, Globe, Mail, MapPin } from "lucide-react"

import { HalteBlueprintSvg } from "@/components/koridor-blueprints"
import { Reveal } from "@/components/motion/reveal"
import { SectionHeader } from "@/components/section-header"
import { GithubIcon, LinkedinIcon } from "@/components/social-icons"
import { buttonVariants } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { CONTACT } from "@/lib/portfolio-data"
import { cn } from "@/lib/utils"

const SECONDARY_LINK_CLASS = cn(
  buttonVariants({ variant: "outline", size: "lg" }),
  "min-h-11 w-full justify-center gap-2 px-3.5"
)

/**
 * Contact section (#kontak) styled with Koridor Halte architectural cues
 * and an elevation wireframe shelter along the lower platform edge.
 */
export function ContactSection() {
  return (
    <section
      id="kontak"
      aria-labelledby="heading-kontak"
      className="overflow-hidden border-t border-border bg-muted/25 pt-20 pb-0 text-foreground sm:pt-24 dark:bg-zinc-950/60"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <SectionHeader
            sectionKey="kontak"
            eyebrow="Kontak · Koridor Halte"
            headingId="heading-kontak"
            title="Mari berdiskusi tentang peluang kerja."
            className="max-w-none lg:col-span-7"
            belowHeading={
              <Reveal delay={0.08}>
                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {CONTACT.headline} Seluruh data di situs ini adalah simulasi
                  untuk studi kasus rekayasa perangkat lunak.
                </p>
                <p className="mt-4 inline-flex items-center gap-2 font-mono text-xs text-muted-foreground">
                  <MapPin className="size-4 shrink-0" aria-hidden="true" />
                  {CONTACT.name} · {CONTACT.location}
                </p>
              </Reveal>
            }
          />

          <Reveal delay={0.12} className="lg:col-span-5">
            <Card className="gap-0 rounded-2xl border border-border bg-card p-5 shadow-xs ring-0 sm:p-6">
              <div className="flex items-center gap-2 pb-3 font-mono text-[11px] text-muted-foreground">
                <span className="inline-flex items-center gap-2 text-foreground">
                  <span
                    aria-hidden="true"
                    className="size-2 rounded-full bg-primary"
                  />
                  Kanal Komunikasi · Aktif
                </span>
              </div>

              <Separator className="mb-4" />

              <a
                href={`mailto:${CONTACT.email}`}
                className={cn(
                  buttonVariants({ variant: "default", size: "lg" }),
                  "min-h-12 w-full justify-between gap-3 px-4 sm:px-5"
                )}
              >
                <span className="inline-flex min-w-0 items-center gap-2.5">
                  <Mail className="size-4 shrink-0" aria-hidden="true" />
                  <span className="truncate">{CONTACT.email}</span>
                </span>
                <span className="hidden shrink-0 font-mono text-xs opacity-90 sm:inline">
                  Kirim surel
                </span>
              </a>

              <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <li>
                  <a
                    href={CONTACT.cv}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={SECONDARY_LINK_CLASS}
                  >
                    <FileText className="size-4 shrink-0" aria-hidden="true" />
                    <span>Unduh CV</span>
                    <span className="sr-only"> (buka di tab baru)</span>
                  </a>
                </li>
                <li>
                  <a
                    href={CONTACT.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={SECONDARY_LINK_CLASS}
                  >
                    <Globe className="size-4 shrink-0" aria-hidden="true" />
                    <span>Situs Web</span>
                    <ArrowUpRight
                      className="size-4 shrink-0"
                      aria-hidden="true"
                    />
                    <span className="sr-only"> (buka di tab baru)</span>
                  </a>
                </li>
                <li>
                  <a
                    href={CONTACT.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={SECONDARY_LINK_CLASS}
                  >
                    <GithubIcon className="size-4 shrink-0" />
                    <span>GitHub</span>
                    <ArrowUpRight
                      className="size-4 shrink-0"
                      aria-hidden="true"
                    />
                    <span className="sr-only"> (buka di tab baru)</span>
                  </a>
                </li>
                <li>
                  <a
                    href={CONTACT.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={SECONDARY_LINK_CLASS}
                  >
                    <LinkedinIcon className="size-4 shrink-0" />
                    <span>LinkedIn</span>
                    <ArrowUpRight
                      className="size-4 shrink-0"
                      aria-hidden="true"
                    />
                    <span className="sr-only"> (buka di tab baru)</span>
                  </a>
                </li>
              </ul>
            </Card>
          </Reveal>
        </div>
      </div>

      <div className="mt-12 sm:mt-16">
        <HalteBlueprintSvg />
      </div>
    </section>
  )
}
