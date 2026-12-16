"use client"

import { ArrowUpRight } from "lucide-react"
import { AnimatePresence, motion } from "motion/react"

import { Magnetic } from "@/components/motion/magnetic"
import { MOTION_DURATION, REVEAL_EASE } from "@/components/motion/motion-config"
import { RevealHeading } from "@/components/motion/reveal-heading"
import { buttonVariants } from "@/components/ui/button"
import type { HeroPhase } from "@/lib/portfolio-data"
import { cn } from "@/lib/utils"

interface HeroCopyProps {
  activePhase: HeroPhase
  announcement: string
  shouldReduceMotion: boolean
}

export function HeroCopy({
  activePhase,
  announcement,
  shouldReduceMotion,
}: HeroCopyProps) {
  return (
    <div className="max-w-2xl">
      <p className="font-mono text-xs text-zinc-400">
        Muhammad Hadid Wiransetyo · Software Engineer
      </p>
      <h1 className="mt-1.5 text-sm font-medium text-zinc-200 sm:text-base">
        Koridor: sistem transportasi publik, dari simulasi hingga antarmuka.
      </h1>

      <p className="sr-only" aria-live="polite">
        {announcement}
      </p>

      <div
        id="hero-phase-panel"
        role="tabpanel"
        aria-labelledby={`hero-tab-${activePhase.id}`}
        className="mt-5 min-h-40 sm:mt-6 sm:min-h-48"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activePhase.id}
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0 }}
            transition={{
              duration: shouldReduceMotion ? 0 : MOTION_DURATION.fast,
              ease: REVEAL_EASE,
            }}
          >
            <div className="flex items-center gap-2 font-mono text-xs text-zinc-300">
              <span className="font-semibold text-blue-400">
                {activePhase.chapter}
              </span>
              <span aria-hidden="true">/</span>
              <span>{activePhase.label}</span>
            </div>

            <RevealHeading
              as="h2"
              mode="immediate"
              className="mt-3 font-heading text-3xl leading-[1.06] font-semibold tracking-tight text-white sm:text-5xl lg:text-[3.5rem]"
            >
              {activePhase.title}
            </RevealHeading>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-300 sm:mt-4 sm:text-base">
              {activePhase.description}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-4 sm:mt-8 sm:gap-6">
        <Magnetic>
          <a
            href="#aplikasi"
            className={cn(
              buttonVariants({ variant: "default", size: "lg" }),
              "min-h-12"
            )}
          >
            <span>Lihat Dua Aplikasi</span>
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
        </Magnetic>
        <a
          href="#simulasi"
          className={cn(
            buttonVariants({ variant: "link", size: "lg" }),
            "min-h-11 px-1 text-zinc-200 hover:text-white"
          )}
        >
          Coba Papan Simulasi
        </a>
      </div>
    </div>
  )
}
