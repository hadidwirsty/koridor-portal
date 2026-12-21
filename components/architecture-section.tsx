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
        className="bg-muted/40 py-12 text-foreground sm:py-14 lg:py-18"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            sectionKey="alur"
            eyebrow="Rancangan Alur Data"
            headingId="heading-alur"
            title="Rancangan aliran dari koordinat GPS sampai layar pengguna."
            headingClassName="sm:text-4xl lg:text-4xl"
          />

          <PipelineStats />

          <PipelineTrack>
            <ol className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6 xl:grid-cols-5">
              {PIPELINE_STEPS.map((item, idx) => {
                const spanClass =
                  idx === PIPELINE_STEPS.length - 1
                    ? "sm:col-span-2 lg:col-span-3 xl:col-span-1"
                    : idx >= 3
                      ? "lg:col-span-3 xl:col-span-1"
                      : "lg:col-span-2 xl:col-span-1"
                return (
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
                    className={`min-w-0 ${spanClass}`}
                  >
                    <Card className="relative h-full p-4 shadow-none">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs font-semibold text-primary-ink">
                          TAHAP {item.step}
                        </span>
                        <span
                          aria-hidden="true"
                          className="h-1 w-8 rounded-full bg-primary/30"
                        />
                      </div>
                      <h3 className="mt-3 font-heading text-base font-semibold text-card-foreground">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                        {renderSlashAwareText(item.detail)}
                      </p>
                    </Card>
                  </motion.li>
                )
              })}
            </ol>
          </PipelineTrack>
        </div>
      </section>

      {/* Section 04: Pembagian Lima Repositori */}
      <section
        id="arsitektur"
        aria-labelledby="heading-arsitektur"
        className="bg-background py-12 text-foreground sm:py-14 lg:py-18"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            sectionKey="arsitektur"
            eyebrow="Arsitektur"
            headingId="heading-arsitektur"
            title="Tiga frontend, dua backend Go."
            headingClassName="sm:text-4xl lg:text-4xl"
            description={
              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                Tiap aplikasi memakai repositori dan basis data terpisah agar
                migrasi tetap mandiri.
              </p>
            }
          />

          <EvidenceBento />

          <ul className="mt-8 grid gap-3 md:hidden">
            {PORTFOLIO_REPOS.map((row) => (
              <li key={row.repo}>
                <Card className="p-4 shadow-none">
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

          <Reveal className="mt-6 hidden md:block lg:mt-8">
            <Card className="shadow-none">
              <Table className="min-w-160 text-sm">
                <TableHeader>
                  <TableRow className="border-b border-border bg-muted/50 font-mono text-xs hover:bg-muted/50">
                    <TableHead className="px-3.5 py-2.5 text-muted-foreground lg:px-4 lg:py-3">
                      Produk
                    </TableHead>
                    <TableHead className="px-3.5 py-2.5 text-muted-foreground lg:px-4 lg:py-3">
                      Repositori
                    </TableHead>
                    <TableHead className="px-3.5 py-2.5 text-muted-foreground lg:px-4 lg:py-3">
                      Teknologi
                    </TableHead>
                    <TableHead className="px-3.5 py-2.5 text-muted-foreground lg:px-4 lg:py-3">
                      Target Rilis
                    </TableHead>
                    <TableHead className="px-3.5 py-2.5 text-muted-foreground lg:px-4 lg:py-3">
                      Akses
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody className="divide-y divide-border">
                  {PORTFOLIO_REPOS.map((row) => (
                    <TableRow key={row.repo} className="hover:bg-muted/30">
                      <TableCell className="px-3.5 py-2.5 font-medium whitespace-normal text-foreground lg:px-4 lg:py-3">
                        {row.product}
                      </TableCell>
                      <TableCell className="px-3.5 py-2.5 font-mono text-xs text-primary-ink lg:px-4 lg:py-3">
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
                      <TableCell className="px-3.5 py-2.5 text-xs whitespace-normal text-muted-foreground sm:text-sm lg:px-4 lg:py-3">
                        {row.stack}
                      </TableCell>
                      <TableCell className="px-3.5 py-2.5 font-mono text-xs text-foreground lg:px-4 lg:py-3">
                        {row.target}
                      </TableCell>
                      <TableCell className="px-3.5 py-2.5 text-xs whitespace-normal text-muted-foreground sm:text-sm lg:px-4 lg:py-3">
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
