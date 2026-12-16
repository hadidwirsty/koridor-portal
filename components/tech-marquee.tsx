"use client"

import * as React from "react"
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
} from "motion/react"
import { TECH_LOGOS, TechLogoLockup } from "@/components/tech-logos"

const DESKTOP_MEDIA_QUERY = "(min-width: 768px)"
const DESKTOP_SLOTS = 5
const MOBILE_SLOTS = 3
const CYCLE_INTERVAL_MS = 2600
const SLOT_STAGGER_S = 0.14
const SWAP_DURATION_S = 0.45
const SWAP_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

function subscribeDesktopMedia(onStoreChange: () => void) {
  const mediaQuery = window.matchMedia(DESKTOP_MEDIA_QUERY)
  mediaQuery.addEventListener("change", onStoreChange)
  return () => mediaQuery.removeEventListener("change", onStoreChange)
}

function getDesktopSnapshot() {
  return window.matchMedia(DESKTOP_MEDIA_QUERY).matches
}

function getServerDesktopSnapshot() {
  return true
}

/**
 * In-place staggered logo blur carousel (5 slots desktop, 3 slots mobile).
 * Pauses automatically on hover, offscreen, hidden tab, or reduced motion.
 */
export function TechMarquee() {
  // 1. Third-party & layout hooks
  const sectionRef = React.useRef<HTMLElement>(null)
  const shouldReduceMotion = useReducedMotion()
  const isInView = useInView(sectionRef, { amount: "some" })
  const isDesktop = React.useSyncExternalStore(
    subscribeDesktopMedia,
    getDesktopSnapshot,
    getServerDesktopSnapshot
  )

  // 2. Local state
  const [cycle, setCycle] = React.useState(0)
  const [isPausedByHover, setIsPausedByHover] = React.useState(false)
  const [isFocusedWithin, setIsFocusedWithin] = React.useState(false)
  const [isDocumentHidden, setIsDocumentHidden] = React.useState(false)

  // 3. Derived state
  const slotCount = isDesktop ? DESKTOP_SLOTS : MOBILE_SLOTS
  const shouldAnimate =
    !shouldReduceMotion &&
    isInView &&
    !isPausedByHover &&
    !isFocusedWithin &&
    !isDocumentHidden

  // 4. Side effects
  React.useEffect(() => {
    const handleVisibilityChange = () => {
      setIsDocumentHidden(document.visibilityState === "hidden")
    }

    handleVisibilityChange()
    document.addEventListener("visibilitychange", handleVisibilityChange)
    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange)
    }
  }, [])

  React.useEffect(() => {
    if (!shouldAnimate) return

    const timerId = window.setInterval(() => {
      setCycle((prev) => prev + 1)
    }, CYCLE_INTERVAL_MS)

    return () => window.clearInterval(timerId)
  }, [shouldAnimate])

  // 5. Render
  return (
    <section
      ref={sectionRef}
      aria-label="Teknologi yang dipakai"
      className="overflow-x-clip border-y border-border bg-background py-6 sm:py-8"
      onMouseEnter={() => setIsPausedByHover(true)}
      onMouseLeave={() => setIsPausedByHover(false)}
      onFocusCapture={() => setIsFocusedWithin(true)}
      onBlurCapture={(event) => {
        if (!sectionRef.current?.contains(event.relatedTarget)) {
          setIsFocusedWithin(false)
        }
      }}
    >
      <ul className="sr-only">
        {TECH_LOGOS.map((logo) => (
          <li key={logo.id}>{logo.name}</li>
        ))}
      </ul>

      {shouldReduceMotion ? (
        <div
          aria-hidden="true"
          className="mx-auto flex max-w-5xl flex-wrap items-center justify-center gap-x-8 gap-y-5 px-4 sm:px-6 lg:px-8"
        >
          {TECH_LOGOS.map((logo) => (
            <div key={logo.id} className="flex h-9 items-center justify-center">
              <TechLogoLockup item={logo} />
            </div>
          ))}
        </div>
      ) : (
        <div
          aria-hidden="true"
          className="mx-auto flex max-w-5xl items-center justify-between gap-2 px-4 sm:gap-6 sm:px-6 md:gap-8 lg:px-8"
        >
          {Array.from({ length: slotCount }, (_, slotIndex) => {
            const logoIndex =
              (cycle * slotCount + slotIndex) % TECH_LOGOS.length
            const item = TECH_LOGOS[logoIndex]
            const delay = slotIndex * SLOT_STAGGER_S

            return (
              <div
                key={slotIndex}
                className={`relative h-10 min-w-0 flex-1 items-center justify-center overflow-visible ${
                  slotIndex >= MOBILE_SLOTS ? "hidden md:flex" : "flex"
                }`}
              >
                <AnimatePresence initial={false}>
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{
                      duration: SWAP_DURATION_S,
                      delay,
                      ease: SWAP_EASE,
                    }}
                    className="absolute inset-0 flex items-center justify-center"
                  >
                    <TechLogoLockup item={item} />
                  </motion.div>
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      )}
    </section>
  )
}
