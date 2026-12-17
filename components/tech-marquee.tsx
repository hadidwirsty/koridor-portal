"use client"

import * as React from "react"
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
} from "motion/react"
import { MOTION_DURATION, REVEAL_EASE } from "@/components/motion/motion-config"
import { TECH_LOGOS, TechLogoLockup } from "@/components/tech-logos"

const DESKTOP_MEDIA_QUERY = "(min-width: 1024px)"
const TABLET_MEDIA_QUERY = "(min-width: 480px)"
const DESKTOP_SLOTS = 5
const TABLET_SLOTS = 3
const COMPACT_SLOTS = 2
const CYCLE_INTERVAL_MS = 2600
const SLOT_STAGGER_S = 0.14
const SWAP_DURATION_S = MOTION_DURATION.medium
const SWAP_EASE = REVEAL_EASE

function subscribeSlotCount(onStoreChange: () => void) {
  const desktopQuery = window.matchMedia(DESKTOP_MEDIA_QUERY)
  const tabletQuery = window.matchMedia(TABLET_MEDIA_QUERY)
  desktopQuery.addEventListener("change", onStoreChange)
  tabletQuery.addEventListener("change", onStoreChange)
  return () => {
    desktopQuery.removeEventListener("change", onStoreChange)
    tabletQuery.removeEventListener("change", onStoreChange)
  }
}

function getSlotCountSnapshot() {
  if (window.matchMedia(DESKTOP_MEDIA_QUERY).matches) return DESKTOP_SLOTS
  if (window.matchMedia(TABLET_MEDIA_QUERY).matches) return TABLET_SLOTS
  return COMPACT_SLOTS
}

function getServerSlotCountSnapshot() {
  return DESKTOP_SLOTS
}

/**
 * In-place staggered logo fade-slide carousel (5 slots desktop, 3 tablet, 2 compact mobile).
 * Pauses automatically on hover, offscreen, hidden tab, or reduced motion.
 */
export function TechMarquee() {
  // 1. Third-party & layout hooks
  const sectionRef = React.useRef<HTMLElement>(null)
  const shouldReduceMotion = useReducedMotion()
  const isInView = useInView(sectionRef, { amount: "some" })
  const slotCount = React.useSyncExternalStore(
    subscribeSlotCount,
    getSlotCountSnapshot,
    getServerSlotCountSnapshot
  )

  // 2. Local state
  const [cycle, setCycle] = React.useState(0)
  const [isPausedByHover, setIsPausedByHover] = React.useState(false)
  const [isFocusedWithin, setIsFocusedWithin] = React.useState(false)
  const [isDocumentHidden, setIsDocumentHidden] = React.useState(false)

  // 3. Derived state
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
      className="overflow-x-clip border-y border-border bg-background py-5 sm:py-6"
      onMouseEnter={() => setIsPausedByHover(true)}
      onMouseLeave={() => setIsPausedByHover(false)}
      onFocusCapture={() => setIsFocusedWithin(true)}
      onBlurCapture={(event) => {
        if (!sectionRef.current?.contains(event.relatedTarget)) {
          setIsFocusedWithin(false)
        }
      }}
    >
      {shouldReduceMotion ? (
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-8 gap-y-4 px-4 sm:px-6 lg:px-8">
          {TECH_LOGOS.map((logo) => (
            <div
              key={logo.id}
              className="flex h-11 items-center justify-center"
            >
              <TechLogoLockup item={logo} />
            </div>
          ))}
        </div>
      ) : (
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-4 sm:gap-6 sm:px-6 md:gap-8 lg:px-8">
          {Array.from({ length: slotCount }, (_, slotIndex) => {
            const logoIndex =
              (cycle * slotCount + slotIndex) % TECH_LOGOS.length
            const item = TECH_LOGOS[logoIndex]
            const delay = slotIndex * SLOT_STAGGER_S

            return (
              <div
                key={slotIndex}
                className={`relative h-11 min-w-0 flex-1 items-center justify-center overflow-visible ${
                  slotIndex >= TABLET_SLOTS
                    ? "hidden lg:flex"
                    : slotIndex >= COMPACT_SLOTS
                      ? "hidden min-[480px]:flex"
                      : "flex"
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
