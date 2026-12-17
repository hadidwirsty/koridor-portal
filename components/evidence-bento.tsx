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
    <div className="mt-6 lg:mt-8">
      <div className="mb-3.5 flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="font-mono text-xs font-semibold text-muted-foreground">
          Ringkasan Teknis
        </h3>
        <p className="font-mono text-xs text-muted-foreground">
          Uji otomatis ditambahkan setelah layanan peladen terhubung.
        </p>
      </div>

      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12">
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
            <Card className="h-full p-4 shadow-none transition-colors hover:border-primary/40 lg:p-5">
              <p className="font-mono text-[11px] font-semibold text-primary-ink">
                {item.tag}
              </p>
              <p className="mt-1.5 font-mono text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                {item.metric}
              </p>
              <h4 className="mt-1.5 font-heading text-base font-semibold text-card-foreground">
                {item.title}
              </h4>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                {item.detail}
              </p>
            </Card>
          </motion.li>
        ))}
      </ul>
    </div>
  )
}
