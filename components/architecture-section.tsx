"use client"

import * as React from "react"
import { motion, useReducedMotion } from "motion/react"

import { EvidenceBento } from "@/components/evidence-bento"
import {
  MOTION_DISTANCE,
  MOTION_DURATION,
  REVEAL_EASE,
  REVEAL_VIEWPORT,
} from "@/components/motion/motion-config"
import { Reveal } from "@/components/motion/reveal"
import { PipelineStats, PipelineTrack } from "@/components/pipeline-progress"
import { SectionHeader } from "@/components/section-header"
import { Card } from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  getRepoUrl,
  PIPELINE_STEPS,
  PORTFOLIO_REPOS,
} from "@/lib/portfolio-data"

// Sisipkan peluang pindah baris tepat setelah '/' agar path topik tidak terpotong di tengah kata
function renderSlashAwareText(text: string) {
  if (!text.includes("/")) return text
  const parts = text.split("/")
  return parts.map((part, idx) => (
    <React.Fragment key={`${idx}-${part}`}>
      {part}
      {idx < parts.length - 1 ? (
        <>
          /<wbr />
        </>
      ) : null}
    </React.Fragment>
  ))
}

export function ArchitectureSection() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <>
      {/* Section 03: Alur Teknis */}
      <section
        id="alur"
        aria-labelledby="heading-alur"
        className="bg-muted/40 py-20 text-foreground sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            sectionKey="alur"
            eyebrow="Alur Data Lintas Lapisan"
            headingId="heading-alur"
            title="Dari paket koordinat simulasi sampai layar pengguna."
            headingClassName="sm:text-4xl lg:text-4xl"
          />

          <PipelineStats />

          <PipelineTrack>
            <ol className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {PIPELINE_STEPS.map((item, idx) => (
                <motion.li
                  key={item.step}
                  initial={
                    shouldReduceMotion
                      ? false
                      : { opacity: 0, y: MOTION_DISTANCE.md }
                  }
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={REVEAL_VIEWPORT}
                  transition={{
                    duration: shouldReduceMotion ? 0 : MOTION_DURATION.medium,
                    delay: shouldReduceMotion ? 0 : idx * 0.06,
                    ease: REVEAL_EASE,
                  }}
                  className="min-w-0"
                >
                  <Card className="relative flex h-full flex-col gap-0 rounded-2xl border border-border bg-card p-5 shadow-none ring-0">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-semibold text-primary-ink">
                        TAHAP {item.step}
                      </span>
                      <span
                        aria-hidden="true"
                        className="h-1 w-8 rounded-full bg-primary/30"
                      />
                    </div>
                    <h3 className="mt-4 text-base font-semibold text-card-foreground">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                      {renderSlashAwareText(item.detail)}
                    </p>
                  </Card>
                </motion.li>
              ))}
            </ol>
          </PipelineTrack>
        </div>
      </section>

      {/* Section 04: Pembagian Lima Repositori */}
      <section
        id="arsitektur"
        aria-labelledby="heading-arsitektur"
        className="bg-background py-20 text-foreground sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            sectionKey="arsitektur"
            eyebrow="Pembagian Lima Repositori"
            headingId="heading-arsitektur"
            title="Tiga antarmuka publik, dua layanan Go, biaya rilis Rp0."
            headingClassName="sm:text-4xl lg:text-4xl"
            description={
              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                Setiap aplikasi memiliki repositori dan basis data Neon terpisah
                agar migrasi, data awal simulasi, dan pengujian ulang dari
                README tetap mandiri.
              </p>
            }
          />

          <EvidenceBento />

          <ul className="mt-10 grid gap-3 md:hidden">
            {PORTFOLIO_REPOS.map((row) => (
              <li key={row.repo}>
                <Card className="gap-0 rounded-2xl border border-border bg-card p-4 shadow-none ring-0">
                  <p className="text-sm font-medium text-foreground">
                    {row.product}
                  </p>
                  <a
                    href={getRepoUrl(row.repo)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex min-h-11 items-center font-mono text-xs break-all text-primary-ink underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                  >
                    {row.repo}
                    <span className="sr-only"> (buka di tab baru)</span>
                  </a>
                  <dl className="mt-2 space-y-1 text-xs">
                    <div>
                      <dt className="inline font-medium text-foreground">
                        Teknologi:{" "}
                      </dt>
                      <dd className="inline text-muted-foreground">
                        {row.stack}
                      </dd>
                    </div>
                    <div>
                      <dt className="inline font-medium text-foreground">
                        Target rilis:{" "}
                      </dt>
                      <dd className="inline text-muted-foreground">
                        {row.target}
                      </dd>
                    </div>
                    <div>
                      <dt className="inline font-medium text-foreground">
                        Akses:{" "}
                      </dt>
                      <dd className="inline text-muted-foreground">
                        {row.access}
                      </dd>
                    </div>
                  </dl>
                </Card>
              </li>
            ))}
          </ul>

          <Reveal className="mt-10 hidden md:block">
            <Card className="gap-0 overflow-hidden rounded-2xl border border-border bg-card py-0 shadow-none ring-0">
              <Table className="min-w-160 text-sm">
                <TableHeader>
                  <TableRow className="border-b border-border bg-muted/50 font-mono text-xs hover:bg-muted/50">
                    <TableHead className="px-5 py-3.5 text-muted-foreground">
                      Produk
                    </TableHead>
                    <TableHead className="px-5 py-3.5 text-muted-foreground">
                      Repositori
                    </TableHead>
                    <TableHead className="px-5 py-3.5 text-muted-foreground">
                      Teknologi
                    </TableHead>
                    <TableHead className="px-5 py-3.5 text-muted-foreground">
                      Target Rilis
                    </TableHead>
                    <TableHead className="px-5 py-3.5 text-muted-foreground">
                      Akses
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody className="divide-y divide-border">
                  {PORTFOLIO_REPOS.map((row) => (
                    <TableRow key={row.repo} className="hover:bg-muted/30">
                      <TableCell className="px-5 py-4 font-medium whitespace-normal text-foreground">
                        {row.product}
                      </TableCell>
                      <TableCell className="px-5 py-4 font-mono text-xs text-primary-ink">
                        <a
                          href={getRepoUrl(row.repo)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-11 items-center underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                        >
                          {row.repo}
                          <span className="sr-only"> (buka di tab baru)</span>
                        </a>
                      </TableCell>
                      <TableCell className="px-5 py-4 text-xs whitespace-normal text-muted-foreground sm:text-sm">
                        {row.stack}
                      </TableCell>
                      <TableCell className="px-5 py-4 font-mono text-xs text-foreground">
                        {row.target}
                      </TableCell>
                      <TableCell className="px-5 py-4 text-xs whitespace-normal text-muted-foreground sm:text-sm">
                        {row.access}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Card>
          </Reveal>
        </div>
      </section>
    </>
  )
}
