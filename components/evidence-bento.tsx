"use client"

import * as React from "react"
import { motion, useReducedMotion } from "motion/react"

import { REVEAL_EASE, REVEAL_VIEWPORT } from "@/components/motion/motion-config"
import { Card } from "@/components/ui/card"
import { EVIDENCE_FACTS } from "@/lib/portfolio-data"

function BentoGlowCard({
  tag,
  metric,
  title,
  detail,
  spanClass,
  index,
}: {
  tag: string
  metric: string
  title: string
  detail: string
  spanClass: string
  index: number
}) {
  const shouldReduceMotion = useReducedMotion()
  const cardRef = React.useRef<HTMLDivElement>(null)

  function handlePointerMove(event: React.PointerEvent<HTMLDivElement>) {
    if (
      shouldReduceMotion ||
      event.pointerType !== "mouse" ||
      !cardRef.current
    ) {
      return
    }
    const rect = cardRef.current.getBoundingClientRect()
    cardRef.current.style.setProperty(
      "--glow-x",
      `${event.clientX - rect.left}px`
    )
    cardRef.current.style.setProperty(
      "--glow-y",
      `${event.clientY - rect.top}px`
    )
  }

  return (
    <motion.li
      initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={REVEAL_VIEWPORT}
      transition={{
        duration: shouldReduceMotion ? 0 : 0.4,
        delay: shouldReduceMotion ? 0 : index * 0.06,
        ease: REVEAL_EASE,
      }}
      className={spanClass}
    >
      <Card
        ref={cardRef}
        onPointerMove={handlePointerMove}
        className="group relative h-full gap-0 overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-none ring-0 transition-colors hover:border-primary/40"
      >
        {!shouldReduceMotion && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-px hidden rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100 [@media(hover:hover)_and_(pointer:fine)]:block"
            style={{
              background:
                "radial-gradient(280px circle at var(--glow-x, 50%) var(--glow-y, 50%), color-mix(in oklab, var(--primary) 14%, transparent), transparent 72%)",
            }}
          />
        )}
        <div className="relative">
          <p className="font-mono text-[11px] font-semibold tracking-wider text-primary uppercase dark:text-blue-400">
            {tag}
          </p>
          <p className="mt-2 font-mono text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            {metric}
          </p>
          <h4 className="mt-2 text-base font-semibold text-card-foreground">
            {title}
          </h4>
          <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground sm:text-sm">
            {detail}
          </p>
        </div>
      </Card>
    </motion.li>
  )
}

export function EvidenceBento() {
  return (
    <div className="mt-10">
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="font-mono text-xs font-semibold tracking-wider text-muted-foreground uppercase">
          Fakta Teknis Terverifikasi Saat Ini
        </h3>
        <p className="font-mono text-xs text-muted-foreground">
          Catatan hasil uji otomatis akan ditambahkan setelah layanan peladen
          diisi.
        </p>
      </div>

      <ul className="grid grid-cols-1 gap-4 md:grid-cols-12">
        {EVIDENCE_FACTS.map((item, index) => (
          <BentoGlowCard key={item.title} index={index} {...item} />
        ))}
      </ul>
    </div>
  )
}
