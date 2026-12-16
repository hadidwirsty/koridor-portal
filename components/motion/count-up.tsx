"use client"

import * as React from "react"
import { animate, useInView, useReducedMotion } from "motion/react"

import { REVEAL_EASE } from "@/components/motion/motion-config"

interface CountUpProps {
  value: number
  className?: string
}

export function CountUp({ value, className }: CountUpProps) {
  const ref = React.useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: false, amount: 0.4 })
  const shouldReduceMotion = useReducedMotion()

  React.useEffect(() => {
    const node = ref.current
    if (!node) return
    if (shouldReduceMotion) {
      node.textContent = String(value)
      return
    }
    if (!isInView) {
      node.textContent = "0"
      return
    }
    const controls = animate(0, value, {
      duration: 1.0,
      ease: REVEAL_EASE,
      onUpdate: (latest) => {
        node.textContent = String(Math.round(latest))
      },
    })
    return () => controls.stop()
  }, [isInView, shouldReduceMotion, value])

  return (
    <span ref={ref} className={className}>
      {value}
    </span>
  )
}
