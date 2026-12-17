"use client"

import { motion, useReducedMotion, useScroll, useSpring } from "motion/react"

import { NAV_ITEMS } from "@/components/nav/island-nav-config"
import { useActiveSection } from "@/hooks/use-active-section"

/**
 * Garis rute vertikal dekoratif pada layar desktop lebar (>= 1320px) yang
 * sinkron dengan penanda navigasi dan memvisualisasikan progres gulir halaman.
 */
export function RouteSpine() {
  const shouldReduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    restDelta: 0.001,
  })
  const [activeKey] = useActiveSection()

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed top-1/2 left-4 z-30 hidden -translate-y-1/2 flex-col items-center select-none min-[1320px]:flex 2xl:left-6"
    >
      <div className="relative flex h-56 flex-col items-center justify-between">
        <div className="absolute inset-y-1 left-1/2 w-px -translate-x-1/2 bg-border" />
        {!shouldReduceMotion && (
          <motion.div
            style={{ scaleY }}
            className="absolute inset-y-1 left-1/2 w-px origin-top -translate-x-1/2 bg-primary"
          />
        )}

        {NAV_ITEMS.map((item) => {
          const isActive = item.key === activeKey
          return (
            <span
              key={item.key}
              className="relative z-10 flex size-3 items-center justify-center"
            >
              <span
                className={
                  isActive
                    ? "size-2 rounded-full bg-primary ring-4 ring-primary/20 transition-all"
                    : "size-1.5 rounded-full bg-muted-foreground/45 transition-colors"
                }
              />
            </span>
          )
        })}
      </div>
    </div>
  )
}
