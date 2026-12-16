"use client"

import * as React from "react"
import Image from "next/image"
import { ArrowDown, ArrowUpRight } from "lucide-react"
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "motion/react"

import { Magnetic } from "@/components/motion/magnetic"
import { Badge } from "@/components/ui/badge"
import { buttonVariants } from "@/components/ui/button"
import { HERO_PHASES } from "@/lib/portfolio-data"
import { cn } from "@/lib/utils"

const emptySubscribe = () => () => {}

export function HeroShowcase() {
  const mounted = React.useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  )
  const containerRef = React.useRef<HTMLDivElement>(null)
  const videoRefs = React.useRef<Record<string, HTMLVideoElement | null>>({})
  const tabRefs = React.useRef<Array<HTMLButtonElement | null>>([])
  const scrollTargetIndexRef = React.useRef<number | null>(null)
  const scrollTargetTimerRef = React.useRef<ReturnType<
    typeof setTimeout
  > | null>(null)
  const shouldReduceMotion = useReducedMotion() ?? false

  const [activeIndex, setActiveIndex] = React.useState(0)

  const clearScrollTargetGuard = React.useCallback(() => {
    scrollTargetIndexRef.current = null
    if (scrollTargetTimerRef.current) {
      clearTimeout(scrollTargetTimerRef.current)
      scrollTargetTimerRef.current = null
    }
  }, [])

  React.useEffect(() => clearScrollTargetGuard, [clearScrollTargetGuard])

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  })

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (shouldReduceMotion) return
    const nextIndex = Math.min(
      HERO_PHASES.length - 1,
      Math.floor(Math.max(0, latest) * HERO_PHASES.length)
    )
    if (scrollTargetIndexRef.current !== null) {
      if (nextIndex === scrollTargetIndexRef.current) {
        clearScrollTargetGuard()
      } else {
        return
      }
    }
    if (nextIndex !== activeIndex) {
      setActiveIndex(nextIndex)
    }
  })

  // Putar hanya video fase yang sedang aktif; jeda video lain agar hemat CPU/baterai
  React.useEffect(() => {
    if (!mounted) return
    HERO_PHASES.forEach((phase, idx) => {
      const video = videoRefs.current[phase.id]
      if (!video) return

      const shouldPlay = idx === activeIndex && !shouldReduceMotion

      if (shouldPlay) {
        const playPromise = video.play()
        if (playPromise) {
          playPromise.catch(() => {
            // Autoplay diblokir browser; poster tetap tampil
          })
        }
      } else {
        video.pause()
      }
    })
  }, [activeIndex, mounted, shouldReduceMotion])

  function handleSelectPhase(index: number) {
    setActiveIndex(index)
    if (shouldReduceMotion || !containerRef.current) {
      clearScrollTargetGuard()
      return
    }
    const rect = containerRef.current.getBoundingClientRect()
    const containerTop = window.scrollY + rect.top
    const scrollableHeight =
      containerRef.current.offsetHeight - window.innerHeight
    if (scrollableHeight <= 0) {
      clearScrollTargetGuard()
      return
    }
    clearScrollTargetGuard()
    scrollTargetIndexRef.current = index
    scrollTargetTimerRef.current = setTimeout(clearScrollTargetGuard, 800)
    const targetProgress = (index + 0.12) / HERO_PHASES.length
    window.scrollTo({
      top: containerTop + scrollableHeight * targetProgress,
      behavior: "smooth",
    })
  }

  function handleTabKeyDown(
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) {
    let nextIndex: number | null = null
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      nextIndex = (index + 1) % HERO_PHASES.length
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      nextIndex = (index - 1 + HERO_PHASES.length) % HERO_PHASES.length
    } else if (event.key === "Home") {
      nextIndex = 0
    } else if (event.key === "End") {
      nextIndex = HERO_PHASES.length - 1
    }

    if (nextIndex !== null) {
      event.preventDefault()
      handleSelectPhase(nextIndex)
      tabRefs.current[nextIndex]?.focus()
    }
  }

  const activePhase = HERO_PHASES[activeIndex]
  const totalPhaseLabel = String(HERO_PHASES.length).padStart(2, "0")
  const canRenderVideo = mounted && !shouldReduceMotion

  return (
    <section
      id="hero"
      ref={containerRef}
      aria-label="Pengantar visual portofolio transportasi"
      className={
        shouldReduceMotion
          ? "relative bg-zinc-950 text-white"
          : "relative h-[240vh] bg-zinc-950 text-white"
      }
    >
      <div className="sticky top-0 flex min-h-svh w-full flex-col justify-between overflow-hidden">
        {/* Lapisan visual: 1 klip video autoplay per fase (atau keyframe WebP bila belum ada video) */}
        <div className="pointer-events-none absolute inset-0">
          {HERO_PHASES.map((phase, idx) => {
            const isActive = idx === activeIndex
            return (
              <motion.div
                key={phase.id}
                aria-hidden={!isActive}
                initial={false}
                animate={{
                  opacity: isActive ? 1 : 0,
                  scale:
                    shouldReduceMotion || phase.videoSrc
                      ? 1
                      : isActive
                        ? 1
                        : 1.04,
                }}
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.65,
                  ease: [0.22, 1, 0.36, 1],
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
                    width={1280}
                    height={720}
                    autoPlay={idx === 0}
                    loop
                    muted
                    playsInline
                    preload={
                      idx === activeIndex || idx === activeIndex + 1
                        ? "auto"
                        : "none"
                    }
                    className="size-full object-cover object-center"
                  />
                ) : (
                  <Image
                    src={phase.image}
                    alt={phase.alt}
                    width={1280}
                    height={720}
                    sizes="100vw"
                    priority={idx === 0}
                    className={`size-full object-cover object-center ${
                      !canRenderVideo ? "" : "hero-ambient-motion"
                    }`}
                  />
                )}
              </motion.div>
            )
          })}

          {/* Gradient scrim untuk keterbacaan teks kontras tinggi */}
          <div className="absolute inset-0 bg-linear-to-r from-zinc-950 via-zinc-950/80 to-zinc-950/25" />
          <div className="absolute inset-0 bg-linear-to-t from-zinc-950 via-transparent to-zinc-950/60" />
        </div>

        {/* Spacer untuk header atas */}
        <div className="h-16 shrink-0 sm:h-20" />

        {/* Konten utama hero + indikator fase kanan */}
        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 items-center px-4 py-4 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
          <div className="grid w-full grid-cols-1 items-center gap-5 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-8">
              <div className="mb-3 flex flex-wrap items-center gap-2.5 font-mono text-xs text-zinc-300 sm:mb-4 sm:gap-3">
                <Badge className="h-auto rounded-md px-2.5 py-1 font-mono text-xs font-semibold">
                  {activePhase.step} / {totalPhaseLabel}
                </Badge>
                <span className="tracking-wider text-zinc-200 uppercase">
                  {activePhase.label}
                </span>
                <Badge
                  variant="outline"
                  className="h-auto rounded-md border-white/15 bg-zinc-900/80 px-2.5 py-1 font-mono text-xs text-zinc-300"
                >
                  Data simulasi
                </Badge>
              </div>

              <p className="mb-2 font-mono text-xs text-blue-300 sm:text-sm">
                Portofolio Muhammad Hadid Wiransetyo · Software Engineer
              </p>

              <h1 className="max-w-3xl text-2xl leading-[1.14] font-semibold tracking-tight text-white sm:text-4xl lg:text-[3rem] lg:leading-[1.08]">
                Koridor: sistem transportasi publik, dari simulasi hingga
                antarmuka.
              </h1>

              <p className="sr-only" aria-live="polite">
                {activePhase.step} {activePhase.label}: {activePhase.title}
              </p>

              <div
                id="hero-phase-panel"
                role="tabpanel"
                aria-labelledby={`hero-tab-${activePhase.id}`}
                className="mt-4 grid min-h-28 items-start sm:mt-5 sm:min-h-34"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={activePhase.id}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={
                      shouldReduceMotion ? undefined : { opacity: 0, y: -6 }
                    }
                    transition={{
                      duration: shouldReduceMotion ? 0 : 0.16,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="col-start-1 row-start-1"
                  >
                    <h2 className="max-w-2xl text-base font-medium tracking-tight text-blue-200 sm:text-xl">
                      {activePhase.title}
                    </h2>
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-zinc-300 sm:mt-2.5 sm:text-base">
                      {activePhase.description}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="mt-4 inline-flex max-w-full items-center gap-2 rounded-lg border border-white/10 bg-zinc-900/80 px-3 py-1.5 font-mono text-xs text-zinc-300 sm:mt-6 sm:py-2">
                <span
                  aria-hidden="true"
                  className="size-2 shrink-0 rounded-full bg-primary"
                />
                <span className="truncate">{activePhase.telemetryTag}</span>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-2.5 sm:mt-8 sm:gap-3">
                <Magnetic>
                  <a
                    href="#aplikasi"
                    className={cn(
                      buttonVariants({ variant: "default", size: "lg" }),
                      "min-h-12 gap-2.5 rounded-xl px-5"
                    )}
                  >
                    <span>Lihat Dua Aplikasi</span>
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </a>
                </Magnetic>
                <Magnetic>
                  <a
                    href="#simulasi"
                    className={cn(
                      buttonVariants({ variant: "outline", size: "lg" }),
                      "min-h-12 gap-2 rounded-xl border-white/20 bg-zinc-900/75 px-5 text-white hover:bg-white/15 hover:text-white dark:bg-zinc-900/75 dark:hover:bg-white/15"
                    )}
                  >
                    <span>Coba Papan Simulasi</span>
                  </a>
                </Magnetic>
              </div>
            </div>

            {/* Indikator 4 fase vertikal */}
            <div className="flex flex-row items-center justify-start gap-2 lg:col-span-4 lg:flex-col lg:items-end lg:justify-center">
              <div
                role="tablist"
                aria-label="Pilih fase visual transportasi"
                className="flex flex-row items-center gap-2 rounded-2xl border border-white/10 bg-zinc-950/75 p-2 lg:flex-col lg:items-end"
              >
                {HERO_PHASES.map((phase, idx) => {
                  const isActive = idx === activeIndex
                  return (
                    <button
                      key={phase.id}
                      id={`hero-tab-${phase.id}`}
                      ref={(el) => {
                        tabRefs.current[idx] = el
                      }}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-controls="hero-phase-panel"
                      tabIndex={isActive ? 0 : -1}
                      aria-label={`Fase ${phase.step}: ${phase.label}`}
                      onClick={() => handleSelectPhase(idx)}
                      onKeyDown={(event) => handleTabKeyDown(event, idx)}
                      className={`group flex min-h-11 items-center gap-3 rounded-xl px-3 py-2 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                        isActive
                          ? "bg-white/10 text-white"
                          : "text-zinc-400 hover:bg-white/5 hover:text-zinc-200"
                      }`}
                    >
                      <span className="hidden font-mono text-xs lg:inline">
                        {phase.step} {phase.label}
                      </span>
                      <span className="font-mono text-xs lg:hidden">
                        {phase.step}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`block rounded-full transition-all ${
                          isActive
                            ? "h-2 w-6 bg-primary lg:h-6 lg:w-2"
                            : "size-2 bg-zinc-500 group-hover:bg-zinc-300"
                        }`}
                      />
                    </button>
                  )
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Baris bawah hero */}
        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-2 border-t border-white/10 px-4 py-2.5 text-xs text-zinc-400 sm:gap-4 sm:px-6 sm:py-4 lg:px-8">
          <div className="flex min-w-0 items-center gap-2 sm:gap-3">
            <span className="hidden font-mono sm:inline">
              Koridor / Muhammad Hadid Wiransetyo / Software Engineer
            </span>
          </div>
          <a
            href="#aplikasi"
            className="inline-flex min-h-11 items-center gap-2 rounded-lg px-2 font-mono text-zinc-300 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <span>
              {shouldReduceMotion
                ? "Ke daftar aplikasi"
                : `Gulir untuk ${HERO_PHASES.length} fase`}
            </span>
            <ArrowDown className="size-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}
