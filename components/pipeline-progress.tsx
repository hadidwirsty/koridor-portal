"use client"

import * as React from "react"
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react"

import { CountUp } from "@/components/motion/count-up"
import { Card } from "@/components/ui/card"

export const PIPELINE_STATS = [
  { value: 5, unit: "", label: "tahap rancangan alur" },
  { value: 3, unit: " dtk", label: "rancangan interval GPS" },
  { value: 5, unit: "", label: "titik GPS simulasi" },
  { value: 5, unit: "", label: "repositori terpisah" },
] as const

export function PipelineStats() {
  return (
    <dl className="mt-6 grid grid-cols-2 gap-3.5 sm:grid-cols-4 sm:gap-4 lg:mt-7">
      {PIPELINE_STATS.map((stat) => (
        <Card
          key={stat.label}
          className="flex-col-reverse justify-end rounded-xl px-4 py-3 shadow-none"
        >
          <dt className="mt-0.5 text-xs text-muted-foreground">{stat.label}</dt>
          <dd className="font-mono text-2xl font-semibold text-foreground">
            <CountUp value={stat.value} />
            {stat.unit}
          </dd>
        </Card>
      ))}
    </dl>
  )
}

/** Jalur dekoratif: garis terisi mengikuti gulir, titik "bus" bergerak di ujungnya. */
export function PipelineTrack({ children }: { children: React.ReactNode }) {
  const ref = React.useRef<HTMLDivElement>(null)
  const shouldReduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 85%", "start 35%"],
  })
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 26 })
  const left = useLeft(progress)

  return (
    <div ref={ref}>
      {!shouldReduceMotion && (
        <div aria-hidden="true" className="relative mt-7 hidden h-2 xl:block">
          <div className="absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 rounded-full bg-border" />
          <motion.div
            style={{ scaleX: progress }}
            className="absolute inset-x-0 top-1/2 h-0.5 origin-left -translate-y-1/2 rounded-full bg-primary"
          />
          <motion.div
            style={{ left }}
            className="absolute top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary shadow-[0_0_0_4px_color-mix(in_oklab,var(--primary)_25%,transparent)]"
          />
        </div>
      )}
      {children}
    </div>
  )
}

function useLeft(progress: MotionValue<number>) {
  return useTransform(progress, (v) => `${Math.min(1, Math.max(0, v)) * 100}%`)
}
