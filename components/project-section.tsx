"use client"

import * as React from "react"
import { ArrowUpRight, FileText } from "lucide-react"

import { DioramaViewer } from "@/components/diorama-viewer"
import { TiltCard } from "@/components/motion/tilt-card"
import { SectionHeader } from "@/components/section-header"
import { Badge } from "@/components/ui/badge"
import { Button, buttonVariants } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Separator } from "@/components/ui/separator"
import {
  getRepoUrl,
  PORTFOLIO_PROJECTS,
  type ProjectCaseStudy,
} from "@/lib/portfolio-data"
import { cn } from "@/lib/utils"

export function ProjectSection() {
  const [selectedProject, setSelectedProject] =
    React.useState<ProjectCaseStudy | null>(null)

  return (
    <section
      id="aplikasi"
      aria-labelledby="heading-aplikasi"
      className="bg-background py-20 text-foreground sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          sectionKey="aplikasi"
          eyebrow="Dua Aplikasi Portofolio"
          headingId="heading-aplikasi"
          title="Pilih peran yang ingin Anda pelajari."
          description={
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              Kedua proyek menggunakan data simulasi dan dibangun dalam
              repositori antarmuka web serta layanan peladen Go terpisah. Saat
              ini keduanya berstatus{" "}
              <strong className="font-medium text-foreground">
                Dalam pengembangan
              </strong>
              ; Anda dapat membaca rincian studi kasus dan mencoba papan
              simulasi di bawah.
            </p>
          }
        />

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {PORTFOLIO_PROJECTS.map((project, idx) => (
            <TiltCard
              key={project.id}
              delay={idx * 0.08}
              className="group flex h-full flex-col justify-between rounded-2xl border border-border bg-card p-6 shadow-sm transition-colors hover:border-primary/40 sm:p-8"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-5">
                  <span className="font-mono text-xs font-semibold tracking-wider text-muted-foreground">
                    {project.code}
                  </span>
                  <Badge
                    variant="outline"
                    className="h-auto rounded-md bg-muted px-2.5 py-1 font-mono text-xs font-medium"
                  >
                    {project.statusLabel}
                  </Badge>
                </div>

                {/* Panggung diorama miniatur 3D interaktif */}
                <DioramaViewer
                  posterImage={project.miniatureImage}
                  modelSrc={project.modelSrc}
                  alt={project.miniatureAlt}
                />

                <h3 className="mt-6 font-heading text-2xl font-semibold tracking-tight text-card-foreground sm:text-3xl">
                  {project.name}
                </h3>
                <p className="mt-1 text-base font-medium text-foreground">
                  {project.subtitle}
                </p>
                <p className="mt-2 font-mono text-xs text-primary-ink">
                  {project.role}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {project.summary}
                </p>

                <dl className="mt-6 grid grid-cols-1 gap-3 border-t border-border pt-6 sm:grid-cols-2">
                  {project.keySpecs.map((spec) => (
                    <div
                      key={spec.label}
                      className="rounded-xl border border-border/80 bg-muted/40 p-3.5"
                    >
                      <dt className="font-mono text-[11px] tracking-wider text-muted-foreground uppercase">
                        {spec.label}
                      </dt>
                      <dd className="mt-1 text-xs leading-snug font-medium text-foreground sm:text-sm">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="mt-8 border-t border-border pt-6">
                <p className="text-xs text-muted-foreground">
                  {project.accessNote}
                </p>
                <p className="mt-2 flex flex-wrap gap-x-4 font-mono text-xs">
                  <a
                    href={getRepoUrl(project.repos.frontend)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center text-primary-ink underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                  >
                    Repositori antarmuka
                    <span className="sr-only"> (buka di tab baru)</span>
                  </a>
                  <a
                    href={getRepoUrl(project.repos.backend)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center text-primary-ink underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                  >
                    Repositori peladen
                    <span className="sr-only"> (buka di tab baru)</span>
                  </a>
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <Button
                    type="button"
                    size="lg"
                    onClick={() => setSelectedProject(project)}
                    className="min-h-11 gap-2 px-4"
                  >
                    <FileText className="size-4" aria-hidden="true" />
                    <span>Lihat studi kasus</span>
                  </Button>

                  {project.isDemoReady && project.demoHref ? (
                    <a
                      href={project.demoHref}
                      className={cn(
                        buttonVariants({ variant: "outline", size: "lg" }),
                        "min-h-11 gap-2 px-4"
                      )}
                    >
                      <span>{project.demoLabel}</span>
                      <ArrowUpRight className="size-4" aria-hidden="true" />
                    </a>
                  ) : (
                    <Badge
                      variant="outline"
                      className="min-h-11 rounded-xl border-dashed px-4 font-mono text-xs text-muted-foreground"
                    >
                      {project.demoLabel} (segera hadir)
                    </Badge>
                  )}
                </div>
              </div>
            </TiltCard>
          ))}
        </div>
      </div>

      {/* Dialog rincian studi kasus berbasis shadcn Dialog */}
      <Dialog
        open={Boolean(selectedProject)}
        onOpenChange={(open) => {
          if (!open) setSelectedProject(null)
        }}
      >
        {selectedProject && (
          <DialogContent className="max-h-[86svh] gap-4 overflow-y-auto p-5 sm:max-w-[min(42rem,calc(100%-2rem))] sm:p-6">
            <DialogHeader className="pr-12">
              <p className="font-mono text-xs text-primary-ink">
                {selectedProject.code} / {selectedProject.statusLabel}
              </p>
              <DialogTitle className="text-xl font-semibold tracking-tight sm:text-2xl">
                {selectedProject.name}
              </DialogTitle>
              <DialogDescription className="text-sm font-medium text-foreground">
                {selectedProject.storyHeadline}
              </DialogDescription>
            </DialogHeader>

            <Separator />

            <div className="space-y-2.5">
              {selectedProject.storyParagraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-sm leading-relaxed text-muted-foreground"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div>
              <h4 className="font-mono text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                Tanggung Jawab per Lapisan
              </h4>
              <ul className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {selectedProject.layers.map((item) => (
                  <li
                    key={item.layer}
                    className="rounded-xl border border-border bg-muted/40 px-3.5 py-2.5 text-sm"
                  >
                    <span className="font-mono text-xs font-semibold text-primary-ink">
                      {item.layer}
                    </span>
                    <p className="mt-0.5 text-xs leading-relaxed text-foreground">
                      {item.detail}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            <Separator />

            <DialogFooter className="items-stretch justify-between gap-3 sm:items-center sm:justify-between">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-muted-foreground">
                <span>Repositori:</span>
                <a
                  href={getRepoUrl(selectedProject.repos.frontend)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center rounded-md break-all text-primary-ink underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  {selectedProject.repos.frontend}
                  <span className="sr-only"> (buka di tab baru)</span>
                </a>
                <span aria-hidden="true">&amp;</span>
                <a
                  href={getRepoUrl(selectedProject.repos.backend)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center rounded-md break-all text-primary-ink underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  {selectedProject.repos.backend}
                  <span className="sr-only"> (buka di tab baru)</span>
                </a>
              </div>
              <DialogClose
                render={
                  <Button type="button" size="lg" className="min-h-11 px-4" />
                }
              >
                Tutup
              </DialogClose>
            </DialogFooter>
          </DialogContent>
        )}
      </Dialog>
    </section>
  )
}
