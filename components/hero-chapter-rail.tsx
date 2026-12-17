"use client"

import * as React from "react"
import { ArrowDown } from "lucide-react"
import { motion, type MotionValue } from "motion/react"

import { HERO_PHASES, type HeroPhase } from "@/lib/portfolio-data"

interface ChapterSegmentProps {
  phase: HeroPhase
  index: number
  activeIndex: number
  videoProgress: MotionValue<number>
  shouldReduceMotion: boolean
  tabRef: (el: HTMLButtonElement | null) => void
  onSelect: () => void
  onKeyDown: (event: React.KeyboardEvent<HTMLButtonElement>) => void
}

function ChapterSegment({
  phase,
  index,
  activeIndex,
  videoProgress,
  shouldReduceMotion,
  tabRef,
  onSelect,
  onKeyDown,
}: ChapterSegmentProps) {
  const isActive = index === activeIndex
  const isCompleted = index < activeIndex

  return (
    <button
      id={`hero-tab-${phase.id}`}
      ref={tabRef}
      type="button"
      role="tab"
      aria-selected={isActive}
      aria-controls="hero-phase-panel"
      tabIndex={isActive ? 0 : -1}
      aria-label={`${phase.chapter}: ${phase.label}`}
      onClick={onSelect}
      onKeyDown={onKeyDown}
      className={`group flex min-h-11 min-w-0 flex-1 flex-col justify-end gap-2 rounded-md px-1 py-2 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400 ${
        isActive ? "text-white" : "text-zinc-400 hover:text-zinc-200"
      }`}
    >
      <div className="flex items-baseline gap-1.5 font-mono text-[11px] lg:gap-2 lg:text-xs">
        <span className={isActive ? "font-semibold text-blue-400" : ""}>
          {phase.step}
        </span>
        <span
          className={
            isActive
              ? "hidden truncate text-zinc-100 sm:inline lg:hidden"
              : "hidden truncate text-zinc-400 group-hover:text-zinc-200 sm:inline lg:hidden"
          }
        >
          {phase.shortLabel}
        </span>
        <span
          className={
            isActive
              ? "hidden truncate text-zinc-100 lg:inline"
              : "hidden truncate text-zinc-400 group-hover:text-zinc-200 lg:inline"
          }
        >
          {phase.label}
        </span>
      </div>
      <div
        aria-hidden="true"
        className={`relative h-0.5 w-full overflow-hidden rounded-full transition-colors ${
          isActive ? "bg-white/30" : "bg-white/15"
        }`}
      >
        {shouldReduceMotion ? (
          <div
            className={`h-full w-full origin-left bg-blue-500 transition-transform ${
              isActive ? "scale-x-100" : "scale-x-0"
            }`}
          />
        ) : isActive ? (
          <motion.div
            style={{ scaleX: videoProgress }}
            className="h-full w-full origin-left bg-blue-500"
          />
        ) : (
          <div
            className={`h-full w-full origin-left bg-blue-500 transition-transform duration-300 ${
              isCompleted ? "scale-x-100" : "scale-x-0"
            }`}
          />
        )}
      </div>
    </button>
  )
}

interface HeroChapterRailProps {
  activeIndex: number
  videoProgress: MotionValue<number>
  shouldReduceMotion: boolean
  isScrollStoryActive: boolean
  tabRefs: React.RefObject<Array<HTMLButtonElement | null>>
  onSelectPhase: (index: number) => void
  onTabKeyDown: (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => void
}

export function HeroChapterRail({
  activeIndex,
  videoProgress,
  shouldReduceMotion,
  isScrollStoryActive,
  tabRefs,
  onSelectPhase,
  onTabKeyDown,
}: HeroChapterRailProps) {
  return (
    <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:px-6 sm:pb-[max(1.5rem,env(safe-area-inset-bottom))] lg:px-8">
      <div
        role="tablist"
        aria-label="Pilih bab cerita transportasi"
        className="flex items-stretch gap-2.5 sm:gap-3.5 lg:gap-5"
      >
        {HERO_PHASES.map((phase, idx) => (
          <ChapterSegment
            key={phase.id}
            phase={phase}
            index={idx}
            activeIndex={activeIndex}
            videoProgress={videoProgress}
            shouldReduceMotion={shouldReduceMotion}
            tabRef={(el) => {
              tabRefs.current[idx] = el
            }}
            onSelect={() => onSelectPhase(idx)}
            onKeyDown={(event) => onTabKeyDown(event, idx)}
          />
        ))}
      </div>

      <div className="mt-2 flex items-center justify-between gap-4 border-t border-white/10 pt-2.5 font-mono text-xs text-zinc-400">
        <span>Data simulasi</span>
        <a
          href="#aplikasi"
          className="inline-flex min-h-11 items-center gap-2 rounded-md px-1 text-zinc-300 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
        >
          <span>
            {isScrollStoryActive
              ? `Gulir untuk ${HERO_PHASES.length} bab`
              : "Ke daftar aplikasi"}
          </span>
          <ArrowDown className="size-3.5" aria-hidden="true" />
        </a>
      </div>
    </div>
  )
}
