"use client"

import * as React from "react"
import { Pause, Play } from "lucide-react"
import { useReducedMotion } from "motion/react"

import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import type { ArmadaPoint } from "@/lib/portfolio-data"

const WIDTH = 320
const HEIGHT = 96
const PAD_X = 16
const PAD_Y = 14
const STEP_MS = 1600

interface FleetMiniMapProps {
  points: ArmadaPoint[]
  visiblePoints: ArmadaPoint[]
  activeIndex: number
  isPaused: boolean
  onAdvance: () => void
  onSelectIndex: (index: number) => void
  onTogglePause: () => void
}

/** Grafik lintang terhadap waktu; titik bus berpindah sinkron dengan penggeser garis waktu Armada. */
export function FleetMiniMap({
  points,
  visiblePoints,
  activeIndex,
  isPaused,
  onAdvance,
  onSelectIndex,
  onTogglePause,
}: FleetMiniMapProps) {
  const shouldReduceMotion = useReducedMotion()
  const canAnimate =
    !shouldReduceMotion && !isPaused && visiblePoints.length > 1

  React.useEffect(() => {
    if (!canAnimate) return
    const id = window.setInterval(onAdvance, STEP_MS)
    return () => window.clearInterval(id)
  }, [canAnimate, onAdvance])

  if (points.length === 0 || visiblePoints.length === 0) {
    return null
  }

  const times = points.map((point) => point.unix)
  const lats = points.map((point) => Number(point.latitude))
  const minT = Math.min(...times)
  const maxT = Math.max(...times)
  const minLat = Math.min(...lats)
  const maxLat = Math.max(...lats)

  const toX = (unix: number) =>
    PAD_X + ((unix - minT) / (maxT - minT || 1)) * (WIDTH - PAD_X * 2)
  const toY = (lat: string) =>
    PAD_Y +
    ((maxLat - Number(lat)) / (maxLat - minLat || 1)) * (HEIGHT - PAD_Y * 2)

  const safeIndex = Math.min(activeIndex, visiblePoints.length - 1)
  const activePoint = visiblePoints[safeIndex]
  const visibleIds = new Set(visiblePoints.map((point) => point.unix))
  const path = points
    .map(
      (point, index) =>
        `${index === 0 ? "M" : "L"}${toX(point.unix)},${toY(point.latitude)}`
    )
    .join(" ")

  return (
    <div className="mt-5 rounded-xl border border-border bg-muted/50 p-3.5">
      <div className="flex items-center justify-between gap-3">
        <p className="font-mono text-[11px] text-muted-foreground">
          LINTANG VS WAKTU / {visiblePoints.length} TITIK AKTIF
        </p>
        {!shouldReduceMotion && visiblePoints.length > 1 && (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={onTogglePause}
            aria-pressed={isPaused}
            className="min-h-11 gap-1.5 rounded-lg px-2.5 font-mono text-[11px] text-muted-foreground hover:text-foreground"
          >
            {isPaused ? (
              <Play className="size-3.5" aria-hidden="true" />
            ) : (
              <Pause className="size-3.5" aria-hidden="true" />
            )}
            {isPaused ? "Putar animasi" : "Jeda animasi"}
          </Button>
        )}
      </div>

      <svg
        role="img"
        aria-label={`Grafik posisi bus B1234XYZ. Titik bus saat ini pada ${activePoint.timeWib}, lintang ${activePoint.latitude}.`}
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        className="mt-1 h-auto w-full"
      >
        <path
          d={path}
          fill="none"
          className="stroke-border"
          strokeWidth="1.5"
          strokeDasharray="3 4"
        />
        {points.map((point) => {
          const isVisible = visibleIds.has(point.unix)
          return (
            <circle
              key={point.unix}
              cx={toX(point.unix)}
              cy={toY(point.latitude)}
              r={4}
              className={
                isVisible
                  ? "fill-primary/40 stroke-primary"
                  : "fill-transparent stroke-muted-foreground/50"
              }
              strokeWidth="1.5"
            />
          )
        })}
        <circle
          cx={toX(activePoint.unix)}
          cy={toY(activePoint.latitude)}
          r={6.5}
          className="fill-primary stroke-background transition-[cx,cy] duration-700 ease-out motion-reduce:transition-none"
          strokeWidth="2"
        />
      </svg>

      <div className="mt-3 border-t border-border/80 pt-3">
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
          <span
            id="armada-timeline-label"
            className="font-medium text-foreground"
          >
            Garis waktu titik GPS
          </span>
          <span className="text-primary dark:text-blue-400">
            {activePoint.timeWib} · {activePoint.latitude},{" "}
            {activePoint.longitude}
          </span>
        </div>
        <div className="mt-2 flex min-h-9 items-center">
          <Slider
            min={0}
            max={Math.max(0, visiblePoints.length - 1)}
            step={1}
            value={[safeIndex]}
            aria-labelledby="armada-timeline-label"
            onValueChange={(val) => {
              const next = Array.isArray(val) ? val[0] : val
              if (typeof next === "number") onSelectIndex(next)
            }}
          />
        </div>
      </div>
    </div>
  )
}
