"use client"

import * as React from "react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"

import { FleetMiniMap } from "@/components/fleet-mini-map"
import { Reveal } from "@/components/motion/reveal"
import { RevealHeading } from "@/components/motion/reveal-heading"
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
      className="bg-background py-20 text-foreground sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div className="mb-4 flex items-center gap-3 font-mono text-xs">
              <Badge className="h-auto rounded-md px-2.5 py-1 font-mono text-xs font-semibold">
                02
              </Badge>
              <span className="tracking-wider text-muted-foreground uppercase">
                Papan Status Simulasi
              </span>
            </div>
            <RevealHeading
              id="heading-simulasi"
              className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl"
            >
              {"Uji langsung aturan data dari kedua studi kasus."}
            </RevealHeading>
          </div>
          <Reveal delay={0.08} className="lg:col-span-5">
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              Papan di bawah mengikuti skenario data contoh dari rancangan
              layanan Go dan kueri PostgreSQL. Geser garis waktu masing-masing
              studi kasus untuk melihat bagaimana penyaring riwayat dan urutan
              waktu pengamatan bekerja.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* Papan 1: Koridor Armada */}
          <Reveal>
            <Card className="h-full gap-0 rounded-2xl border border-border bg-card p-6 shadow-xs ring-0 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
                <div>
                  <p className="font-mono text-xs text-primary dark:text-blue-400">
                    ARMADA / DATA SIMULASI
                  </p>
                  <h3 className="mt-1 text-xl font-semibold text-foreground">
                    Bus B1234XYZ (6 Mei 2024)
                  </h3>
                </div>
                <div className="rounded-lg border border-primary/40 bg-muted/50 px-3 py-2 text-right font-mono">
                  <p className="text-[11px] text-muted-foreground">
                    POSISI TERAKHIR
                  </p>
                  <p className="text-sm font-semibold text-foreground">
                    20.51.04 WIB
                  </p>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                <Button
                  type="button"
                  variant={armadaMode === "all" ? "default" : "outline"}
                  aria-pressed={armadaMode === "all"}
                  onClick={() => handleChangeArmadaMode("all")}
                  className="min-h-11 rounded-xl px-4 font-mono text-xs"
                >
                  Semua titik (5)
                </Button>
                <Button
                  type="button"
                  variant={armadaMode === "sample" ? "default" : "outline"}
                  aria-pressed={armadaMode === "sample"}
                  onClick={() => handleChangeArmadaMode("sample")}
                  className="min-h-11 rounded-xl px-4 font-mono text-xs"
                >
                  Rentang contoh (20.50.58 s.d. 20.51.02)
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
                        const isLatest = point.unix === 1715003464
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
                              duration: shouldReduceMotion ? 0 : 0.2,
                            }}
                            className={
                              isInspected
                                ? "bg-primary/15"
                                : point.inSampleRange
                                  ? "bg-primary/[0.06]"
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
                                  className="h-auto rounded border-primary/40 bg-primary/15 px-2 py-0.5 text-[11px] text-primary dark:text-blue-200"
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
                className="mt-4 rounded-xl border border-border bg-muted/50 p-3.5 text-xs leading-relaxed text-muted-foreground"
              >
                {armadaMode === "sample"
                  ? "Riwayat tersaring menjadi 3 titik dan berakhir pukul 20.51.02 WIB, sedangkan kartu posisi terakhir tetap 20.51.04 WIB karena titik akses /location membaca sampel terbaru tanpa batas penyaring."
                  : "Menampilkan 5 titik kronologis lengkap dari 20.50.56 sampai 20.51.04 WIB. Pilih Rentang contoh untuk membandingkan /history dan /location."}
              </p>
            </Card>
          </Reveal>

          {/* Papan 2: Koridor Halte */}
          <Reveal delay={0.08}>
            <Card className="h-full gap-0 rounded-2xl border border-border bg-card p-6 shadow-xs ring-0 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
                <div>
                  <p className="font-mono text-xs text-primary dark:text-blue-400">
                    HALTE / DATA SIMULASI
                  </p>
                  <h3 className="mt-1 text-xl font-semibold text-foreground">
                    Halte Latihan Merpati
                  </h3>
                </div>
                <div className="rounded-lg border border-border bg-muted/50 px-3 py-2 text-right font-mono">
                  <p className="text-[11px] text-muted-foreground">
                    ATURAN PILIH
                  </p>
                  <p className="text-xs font-semibold text-foreground">
                    diamati_pada DESC
                  </p>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {HALTE_FIXTURE_TIMELINE.map((step, index) => (
                  <Button
                    key={step.id}
                    type="button"
                    variant={halteStepIndex === index ? "default" : "outline"}
                    aria-pressed={halteStepIndex === index}
                    onClick={() => setHalteStepIndex(index)}
                    className="min-h-11 rounded-xl px-3.5 font-mono text-xs"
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
                  <span className="text-primary dark:text-blue-400">
                    Tahap {halteStepIndex + 1} / {HALTE_FIXTURE_TIMELINE.length}{" "}
                    · {halteStep.timeLabel}
                  </span>
                </div>
                <div className="mt-2 flex min-h-9 items-center">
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

              <div className="mt-5 space-y-3">
                {halteStep.rows.map((row) => {
                  const statusStyle = getHalteStatusStyle(row.status)
                  return (
                    <motion.div
                      key={`${halteStep.id}-${row.door}`}
                      initial={
                        shouldReduceMotion ? false : { opacity: 0, y: 4 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: shouldReduceMotion ? 0 : 0.22,
                      }}
                      className="rounded-xl border border-border bg-muted/50 p-4"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-xs font-semibold text-foreground">
                          {row.door}
                        </span>
                        <Badge
                          variant="outline"
                          className={`h-auto gap-1.5 rounded-md px-2.5 py-1 font-mono text-xs font-medium ${statusStyle.badge}`}
                        >
                          <span
                            aria-hidden="true"
                            className={`size-1.5 rounded-full ${statusStyle.dot}`}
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
