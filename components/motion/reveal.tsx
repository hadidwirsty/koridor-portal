"use client"

import * as React from "react"
import { motion, useReducedMotion } from "motion/react"

import { REVEAL_EASE, REVEAL_VIEWPORT } from "@/components/motion/motion-config"

interface RevealProps {
  children: React.ReactNode
  className?: string
  delay?: number
  y?: number
}

/**
 * Pembungkus animasi reveal-on-scroll standar yang memutar ulang setiap kali
 * elemen masuk kembali ke layar dan otomatis nonaktif saat reduced-motion aktif.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 16,
}: RevealProps) {
  const shouldReduceMotion = useReducedMotion()

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={REVEAL_VIEWPORT}
      transition={{ duration: 0.45, delay, ease: REVEAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
