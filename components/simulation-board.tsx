"use client"

import * as React from "react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"

import {
  MOTION_DISTANCE,
  MOTION_DURATION,
} from "@/components/motion/motion-config"
import { FleetMiniMap } from "@/components/fleet-mini-map"
import { Reveal } from "@/components/motion/reveal"
import { SectionHeader } from "@/components/section-header"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Slider } from "@/components/ui/slider"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  ARMADA_FIXTURE_POINTS,
  HALTE_FIXTURE_TIMELINE,
} from "@/lib/portfolio-data"

function getHalteStatusStyle(status: string) {
  if (status === "Tersedia") {
    return {
      badge:
        "border-emerald-600/40 bg-emerald-50 text-emerald-800 dark:border-emerald-500/35 dark:bg-emerald-500/15 dark:text-emerald-200",
      dot: "bg-emerald-600 dark:bg-emerald-400",
    }
  }
  if (status === "Terganggu") {
    return {
      badge:
        "border-amber-600/40 bg-amber-50 text-amber-900 dark:border-amber-500/35 dark:bg-amber-500/15 dark:text-amber-200",
      dot: "bg-amber-600 dark:bg-amber-400",
    }
  }
  return {
    badge: "border-border bg-muted text-muted-foreground",
    dot: "bg-zinc-500 dark:bg-zinc-400",
  }
}

export function SimulationBoard() {
  const shouldReduceMotion = useReducedMotion()
  const [armadaMode, setArmadaMode] = React.useState<"all" | "sample">("all")
  const [armadaPointIndex, setArmadaPointIndex] = React.useState(0)
  const [isMapPaused, setIsMapPaused] = React.useState(false)
  const [halteStepIndex, setHalteStepIndex] = React.useState(0)

  const visiblePoints = React.useMemo(
    () =>
      armadaMode === "sample"
        ? ARMADA_FIXTURE_POINTS.filter((point) => point.inSampleRange)
        : ARMADA_FIXTURE_POINTS,
    [armadaMode]
  )

  const latestUnix = ARMADA_FIXTURE_POINTS.reduce(
    (max, point) => Math.max(max, point.unix),
    0
  )
  const safeArmadaIndex = Math.min(armadaPointIndex, visiblePoints.length - 1)
  const inspectedPoint = visiblePoints[safeArmadaIndex]
  const halteStep = HALTE_FIXTURE_TIMELINE[halteStepIndex]

  const handleAdvancePoint = React.useCallback(() => {
    setArmadaPointIndex((prev) => (prev + 1) % visiblePoints.length)
  }, [visiblePoints.length])

  function handleChangeArmadaMode(mode: "all" | "sample") {
    setArmadaMode(mode)
    setArmadaPointIndex(0)
  }

  function handleSelectArmadaPoint(index: number) {
    setIsMapPaused(true)
    setArmadaPointIndex(index)
  }

  return (
    <section
      id="simulasi"
      aria-labelledby="heading-simulasi"
      className="bg-background py-12 text-foreground sm:py-14 lg:py-18"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          sectionKey="simulasi"
          eyebrow="Papan Simulasi"
          headingId="heading-simulasi"
          title="Uji aturan data kedua aplikasi."
          description={
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              Geser garis waktu untuk melihat filter riwayat GPS dan urutan
              observasi halte.
            </p>
          }
        />

        <div className="mt-6 grid grid-cols-1 gap-5 sm:mt-8 sm:gap-6 lg:grid-cols-2">
          {/* Papan 1: Koridor Armada */}
          <Reveal className="min-w-0">
            <Card className="h-full p-4 sm:p-5 lg:p-6">
              <div className="flex flex-col gap-3 border-b border-border pb-3.5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
                <div>
                  <p className="font-mono text-xs text-primary-ink">ARMADA</p>
                  <h3 className="mt-1 font-heading text-xl font-semibold text-foreground">
                    Bus KRD-014 (1 Desember 2026)
                  </h3>
                </div>
                <div className="w-full rounded-lg border border-primary/40 bg-muted/50 px-3 py-2 text-left font-mono sm:w-auto sm:text-right">
                  <p className="text-[11px] text-muted-foreground">
                    POSISI TERAKHIR
                  </p>
                  <p className="text-sm font-semibold text-foreground">
                    08.00.12 WIB
                  </p>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-2 sm:flex sm:flex-wrap">
                <Button
                  type="button"
                  variant={armadaMode === "all" ? "default" : "outline"}
                  aria-pressed={armadaMode === "all"}
                  onClick={() => handleChangeArmadaMode("all")}
                  className="h-auto min-h-11 w-full justify-center px-3.5 py-2.5 font-mono text-xs whitespace-normal sm:w-auto"
                >
                  Semua titik (5)
                </Button>
                <Button
                  type="button"
                  variant={armadaMode === "sample" ? "default" : "outline"}
                  aria-pressed={armadaMode === "sample"}
                  onClick={() => handleChangeArmadaMode("sample")}
                  className="h-auto min-h-11 w-full justify-center px-3.5 py-2.5 text-center font-mono text-xs whitespace-normal sm:w-auto"
                >
                  Rentang 08.00.03 - 08.00.09
                </Button>
              </div>

              <FleetMiniMap
                points={ARMADA_FIXTURE_POINTS}
                visiblePoints={visiblePoints}
                activeIndex={safeArmadaIndex}
                isPaused={isMapPaused}
                onAdvance={handleAdvancePoint}
                onSelectIndex={handleSelectArmadaPoint}
                onTogglePause={() => setIsMapPaused((prev) => !prev)}
              />

              <div className="mt-5">
                <Table className="font-mono text-xs">
                  <TableHeader>
                    <TableRow className="border-b border-border text-muted-foreground hover:bg-transparent">
                      <TableHead className="h-auto py-2.5 pr-3 pl-0 text-muted-foreground">
                        Waktu WIB
                      </TableHead>
                      <TableHead className="h-auto py-2.5 pr-3 pl-0 text-muted-foreground">
                        Unix
                      </TableHead>
                      <TableHead className="h-auto py-2.5 pr-3 pl-0 text-muted-foreground">
                        Koordinat
                      </TableHead>
                      <TableHead className="h-auto px-0 py-2.5 text-right text-muted-foreground">
                        Status
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody className="divide-y divide-border text-foreground">
                    <AnimatePresence initial={false}>
                      {visiblePoints.map((point) => {
                        const isLatest = point.unix === latestUnix
                        const isInspected = point.unix === inspectedPoint.unix
                        return (
                          <motion.tr
                            key={point.unix}
                            initial={
                              shouldReduceMotion ? false : { opacity: 0 }
                            }
                            animate={{ opacity: 1 }}
                            exit={
                              shouldReduceMotion ? undefined : { opacity: 0 }
                            }
                            layout={shouldReduceMotion ? false : "position"}
                            transition={{
                              duration: shouldReduceMotion
                                ? 0
                                : MOTION_DURATION.fast,
                            }}
                            className={
                              isInspected
                                ? "bg-primary/15"
                                : point.inSampleRange
                                  ? "bg-primary/6"
                                  : undefined
                            }
                          >
                            <TableCell className="py-2.5 pr-3 pl-0 font-semibold text-foreground">
                              {point.timeWib}
                            </TableCell>
                            <TableCell className="py-2.5 pr-3 pl-0 text-muted-foreground">
                              {point.unix}
                            </TableCell>
                            <TableCell className="py-2.5 pr-3 pl-0">
                              {point.latitude}, {point.longitude}
                            </TableCell>
                            <TableCell className="px-0 py-2.5 text-right">
                              {point.inSampleRange ? (
                                <Badge
                                  variant="outline"
                                  className="h-auto rounded border-primary/40 bg-primary/15 px-2 py-0.5 text-[11px] text-primary-ink"
                                >
                                  Masuk rentang
                                </Badge>
                              ) : isLatest ? (
                                <Badge
                                  variant="secondary"
                                  className="h-auto rounded border border-border px-2 py-0.5 text-[11px]"
                                >
                                  Terbaru
                                </Badge>
                              ) : (
                                <Badge
                                  variant="outline"
                                  className="h-auto rounded bg-muted/50 px-2 py-0.5 text-[11px] text-muted-foreground"
                                >
                                  Luar rentang
                                </Badge>
                              )}
                            </TableCell>
                          </motion.tr>
                        )
                      })}
                    </AnimatePresence>
                  </TableBody>
                </Table>
              </div>

              <p
                aria-live="polite"
                className="mt-3.5 rounded-xl border border-border bg-muted/50 p-3 text-xs leading-relaxed text-muted-foreground"
              >
                {armadaMode === "sample"
                  ? "Tersaring 3 titik (s.d. 08.00.09 WIB); posisi terakhir tetap 08.00.12 WIB."
                  : "Menampilkan 5 titik (08.00.00 - 08.00.12 WIB). Pilih rentang untuk membandingkan rancangan /buses/:id/trail dan /buses/:id/position."}
              </p>
            </Card>
          </Reveal>

          {/* Papan 2: Koridor Halte */}
          <Reveal delay={0.08} className="min-w-0">
            <Card className="h-full p-4 sm:p-5 lg:p-6">
              <div className="flex flex-col gap-3 border-b border-border pb-3.5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
                <div>
                  <p className="font-mono text-xs text-primary-ink">HALTE</p>
                  <h3 className="mt-1 font-heading text-xl font-semibold text-foreground">
                    Halte Latihan Merpati
                  </h3>
                </div>
                <div className="w-full rounded-lg border border-border bg-muted/50 px-3 py-2 text-left font-mono sm:w-auto sm:text-right">
                  <p className="text-[11px] text-muted-foreground">
                    ATURAN PILIH
                  </p>
                  <p className="text-xs font-semibold text-foreground">
                    diamati_pada DESC
                  </p>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-2 sm:flex sm:flex-wrap">
                {HALTE_FIXTURE_TIMELINE.map((step, index) => (
                  <Button
                    key={step.id}
                    type="button"
                    variant={halteStepIndex === index ? "default" : "outline"}
                    aria-pressed={halteStepIndex === index}
                    onClick={() => setHalteStepIndex(index)}
                    className="h-auto min-h-11 w-full justify-center px-3.5 py-2.5 font-mono text-xs whitespace-normal sm:w-auto"
                  >
                    {step.title}
                  </Button>
                ))}
              </div>

              <div className="mt-4 rounded-xl border border-border bg-muted/50 p-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
                  <span
                    id="halte-timeline-label"
                    className="font-medium text-foreground"
                  >
                    Garis waktu observasi halte
                  </span>
                  <span className="text-primary-ink">
                    Tahap {halteStepIndex + 1} / {HALTE_FIXTURE_TIMELINE.length}{" "}
                    · {halteStep.timeLabel}
                  </span>
                </div>
                <div className="mt-2 flex min-h-11 items-center">
                  <Slider
                    min={0}
                    max={HALTE_FIXTURE_TIMELINE.length - 1}
                    step={1}
                    value={[halteStepIndex]}
                    aria-labelledby="halte-timeline-label"
                    onValueChange={(val) => {
                      const next = Array.isArray(val) ? val[0] : val
                      if (typeof next === "number") setHalteStepIndex(next)
                    }}
                  />
                </div>
              </div>

              <div className="mt-4 space-y-2.5">
                {halteStep.rows.map((row) => {
                  const statusStyle = getHalteStatusStyle(row.status)
                  return (
                    <motion.div
                      key={`${halteStep.id}-${row.door}`}
                      initial={
                        shouldReduceMotion
                          ? false
                          : { opacity: 0, y: MOTION_DISTANCE.sm }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: shouldReduceMotion ? 0 : MOTION_DURATION.fast,
                      }}
                      className="rounded-xl border border-border bg-muted/50 p-3.5 sm:p-4"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-xs font-semibold text-foreground">
                          {row.door}
                        </span>
                        <Badge
                          variant="outline"
                          className={`h-auto max-w-full gap-1.5 rounded-md px-2.5 py-1 font-mono text-[11px] font-medium whitespace-normal sm:text-xs ${statusStyle.badge}`}
                        >
                          <span
                            aria-hidden="true"
                            className={`size-1.5 shrink-0 rounded-full ${statusStyle.dot}`}
                          />
                          <span>{row.status}</span>
                        </Badge>
                      </div>
                      <p className="mt-2 text-sm text-foreground">
                        {row.facility}
                      </p>
                      <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[11px] text-muted-foreground">
                        <span>Diamati: {row.observedAt}</span>
                        <span>Tinjauan: {row.reviewedAt}</span>
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                        {row.note}
                      </p>
                    </motion.div>
                  )
                })}
              </div>

              <p
                aria-live="polite"
                className="mt-4 rounded-xl border border-border bg-muted/50 p-3.5 text-xs leading-relaxed text-muted-foreground"
              >
                {halteStep.summary}
              </p>
            </Card>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
