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
      <h1 className="mt-1 text-sm font-medium text-zinc-200 sm:mt-1.5 sm:text-base">
        Koridor: studi kasus sistem transportasi publik.
      </h1>

      <p className="sr-only" aria-live="polite">
        {announcement}
      </p>

      <div
        id="hero-phase-panel"
        role="tabpanel"
        aria-labelledby={`hero-tab-${activePhase.id}`}
        className="mt-3.5 min-h-32 sm:mt-4 sm:min-h-36 lg:mt-5 lg:min-h-40"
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
              className="mt-2.5 font-heading text-3xl leading-[1.06] font-semibold tracking-tight text-white sm:mt-3 sm:text-5xl lg:text-[3.5rem]"
            >
              {activePhase.title}
            </RevealHeading>
            <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-zinc-300 sm:mt-4 sm:text-base">
              {activePhase.description}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-4 flex flex-col gap-2.5 sm:mt-5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-5 lg:mt-6">
        <Magnetic className="w-full sm:w-auto">
          <a
            href="#aplikasi"
            className={cn(
              buttonVariants({ variant: "default", size: "lg" }),
              "min-h-11 w-full justify-center sm:min-h-12 sm:w-auto"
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
            "min-h-11 w-full justify-center border border-white/15 px-4 text-zinc-200 hover:border-white/30 hover:text-white sm:w-auto sm:border-0 sm:px-1"
          )}
        >
          Coba Papan Simulasi
        </a>
      </div>
    </div>
  )
}
