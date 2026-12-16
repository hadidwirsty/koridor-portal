"use client"

import * as React from "react"
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react"

interface MagneticProps {
  children: React.ReactNode
  strength?: number
  className?: string
}

const SPRING_CONFIG = { stiffness: 280, damping: 22, mass: 0.5 }

/** Efek tarik kursor halus khusus pointer presisi; nonaktif pada sentuh dan gerak dikurangi. */
export function Magnetic({ children, strength = 6, className }: MagneticProps) {
  const shouldReduceMotion = useReducedMotion()
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const x = useSpring(rawX, SPRING_CONFIG)
  const y = useSpring(rawY, SPRING_CONFIG)

  function handlePointerMove(event: React.PointerEvent<HTMLDivElement>) {
    if (shouldReduceMotion || event.pointerType !== "mouse") return
    const rect = event.currentTarget.getBoundingClientRect()
    const offsetX = ((event.clientX - rect.left) / rect.width - 0.5) * 2
    const offsetY = ((event.clientY - rect.top) / rect.height - 0.5) * 2
    rawX.set(offsetX * strength)
    rawY.set(offsetY * strength)
  }

  function handleReset() {
    rawX.set(0)
    rawY.set(0)
  }

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      style={{ x, y }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handleReset}
      onBlur={handleReset}
      className={className}
    >
      {children}
    </motion.div>
  )
}
