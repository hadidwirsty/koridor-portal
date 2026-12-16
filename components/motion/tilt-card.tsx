"use client"

import * as React from "react"
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react"

import {
  MOTION_DISTANCE,
  MOTION_DURATION,
  REVEAL_EASE,
  REVEAL_VIEWPORT,
} from "@/components/motion/motion-config"

interface TiltCardProps {
  children: React.ReactNode
  className?: string
  delay?: number
}

const TILT_SPRING = { stiffness: 240, damping: 26, mass: 0.65 }
const MAX_TILT_DEG = 4

/** Kartu proyek miring 3D halus saat diarahkan tetikus; menunda miring bila pointer berada di model-viewer. */
export function TiltCard({ children, className, delay = 0 }: TiltCardProps) {
  const shouldReduceMotion = useReducedMotion()
  const rawRotateX = useMotionValue(0)
  const rawRotateY = useMotionValue(0)
  const rotateX = useSpring(rawRotateX, TILT_SPRING)
  const rotateY = useSpring(rawRotateY, TILT_SPRING)

  function resetTilt() {
    rawRotateX.set(0)
    rawRotateY.set(0)
  }

  function handlePointerMove(event: React.PointerEvent<HTMLElement>) {
    if (shouldReduceMotion || event.pointerType !== "mouse") return
    if (
      event.target instanceof Element &&
      event.target.closest("model-viewer")
    ) {
      resetTilt()
      return
    }
    const rect = event.currentTarget.getBoundingClientRect()
    const px = (event.clientX - rect.left) / rect.width - 0.5
    const py = (event.clientY - rect.top) / rect.height - 0.5
    rawRotateY.set(px * MAX_TILT_DEG * 2)
    rawRotateX.set(-py * MAX_TILT_DEG * 2)
  }

  return (
    <div style={shouldReduceMotion ? undefined : { perspective: 1200 }}>
      <motion.article
        data-slot="card"
        initial={
          shouldReduceMotion ? false : { opacity: 0, y: MOTION_DISTANCE.md }
        }
        whileInView={{ opacity: 1, y: 0 }}
        viewport={REVEAL_VIEWPORT}
        transition={{
          duration: shouldReduceMotion ? 0 : MOTION_DURATION.medium,
          delay: shouldReduceMotion ? 0 : delay,
          ease: REVEAL_EASE,
        }}
        style={
          shouldReduceMotion
            ? undefined
            : { rotateX, rotateY, transformStyle: "preserve-3d" }
        }
        onPointerMove={handlePointerMove}
        onPointerLeave={resetTilt}
        className={className}
      >
        {children}
      </motion.article>
    </div>
  )
}
