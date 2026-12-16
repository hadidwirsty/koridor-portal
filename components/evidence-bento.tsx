"use client"

import { motion, useReducedMotion } from "motion/react"

import {
  MOTION_DISTANCE,
  MOTION_DURATION,
  REVEAL_EASE,
  REVEAL_VIEWPORT,
} from "@/components/motion/motion-config"
import { Card } from "@/components/ui/card"
import { EVIDENCE_FACTS } from "@/lib/portfolio-data"

export function EvidenceBento() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <div className="mt-10">
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="font-mono text-xs font-semibold text-muted-foreground">
          Fakta Teknis Terverifikasi Saat Ini
        </h3>
        <p className="font-mono text-xs text-muted-foreground">
          Catatan hasil uji otomatis akan ditambahkan setelah layanan peladen
          diisi.
        </p>
      </div>

      <ul className="grid grid-cols-1 gap-4 md:grid-cols-12">
        {EVIDENCE_FACTS.map((item, index) => (
          <motion.li
            key={item.title}
            initial={
              shouldReduceMotion ? false : { opacity: 0, y: MOTION_DISTANCE.md }
            }
            whileInView={{ opacity: 1, y: 0 }}
            viewport={REVEAL_VIEWPORT}
            transition={{
              duration: shouldReduceMotion ? 0 : MOTION_DURATION.medium,
              delay: shouldReduceMotion ? 0 : index * 0.06,
              ease: REVEAL_EASE,
            }}
            className={item.spanClass}
          >
            <Card className="h-full gap-0 rounded-2xl border border-border bg-card p-6 shadow-none ring-0 transition-colors hover:border-primary/40">
              <p className="font-mono text-[11px] font-semibold text-primary-ink">
                {item.tag}
              </p>
              <p className="mt-2 font-mono text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                {item.metric}
              </p>
              <h4 className="mt-2 text-base font-semibold text-card-foreground">
                {item.title}
              </h4>
              <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                {item.detail}
              </p>
            </Card>
          </motion.li>
        ))}
      </ul>
    </div>
  )
}
