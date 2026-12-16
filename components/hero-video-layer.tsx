"use client"

import * as React from "react"
import Image from "next/image"
import { motion, useSpring, useTransform, type MotionValue } from "motion/react"

import { MOTION_DURATION, REVEAL_EASE } from "@/components/motion/motion-config"
import { HERO_PHASES } from "@/lib/portfolio-data"

interface HeroVideoLayerProps {
  activeIndex: number
  scrollYProgress: MotionValue<number>
  canRenderVideo: boolean
  shouldReduceMotion: boolean
  videoRefs: React.RefObject<Record<string, HTMLVideoElement | null>>
  onVideoEnded: (index: number) => void
}

export function HeroVideoLayer({
  activeIndex,
  scrollYProgress,
  canRenderVideo,
  shouldReduceMotion,
  videoRefs,
  onVideoEnded,
}: HeroVideoLayerProps) {
  const smoothScrollProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    mass: 0.25,
  })
  const scrollScale = useTransform(smoothScrollProgress, [0, 1], [1, 1.06])
  const nextIndex = (activeIndex + 1) % HERO_PHASES.length

  return (
    <motion.div
      style={shouldReduceMotion ? undefined : { scale: scrollScale }}
      className="pointer-events-none absolute inset-0 origin-center will-change-transform"
    >
      {HERO_PHASES.map((phase, idx) => {
        const isActive = idx === activeIndex
        return (
          <motion.div
            key={phase.id}
            aria-hidden={!isActive}
            initial={false}
            animate={{ opacity: isActive ? 1 : 0 }}
            transition={{
              duration: shouldReduceMotion ? 0 : MOTION_DURATION.slow,
              ease: REVEAL_EASE,
            }}
            className="absolute inset-0"
          >
            {phase.videoSrc && canRenderVideo ? (
              <video
                ref={(el) => {
                  videoRefs.current[phase.id] = el
                }}
                aria-hidden="true"
                src={phase.videoSrc}
                poster={phase.image}
                width={1920}
                height={1080}
                muted
                playsInline
                preload={
                  idx === activeIndex || idx === nextIndex ? "auto" : "metadata"
                }
                onEnded={() => {
                  if (isActive) {
                    onVideoEnded(idx)
                  }
                }}
                className="size-full object-cover object-center"
              />
            ) : (
              <Image
                src={phase.image}
                alt={phase.alt}
                width={1920}
                height={1080}
                sizes="100vw"
                priority={idx === 0}
                className="size-full object-cover object-center"
              />
            )}
          </motion.div>
        )
      })}

      {/* Scrim lokal bawah & sudut kiri-bawah agar video utama tetap terang dan jelas */}
      <div className="absolute inset-0 bg-linear-to-t from-zinc-950 via-zinc-950/50 to-zinc-950/15" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_84%_74%_at_16%_82%,rgba(9,9,11,0.78)_0%,rgba(9,9,11,0.48)_52%,transparent_80%)]" />
    </motion.div>
  )
}
