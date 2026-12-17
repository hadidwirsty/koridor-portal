"use client"

import * as React from "react"
import {
  useInView,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "motion/react"

import { HeroChapterRail } from "@/components/hero-chapter-rail"
import { HeroCopy } from "@/components/hero-copy"
import { HeroVideoLayer } from "@/components/hero-video-layer"
import { HERO_PHASES } from "@/lib/portfolio-data"

const emptySubscribe = () => () => {}
const END_THRESHOLD_SECONDS = 0.12
const SHORT_VIEWPORT_QUERY = "(max-height: 540px)"

function subscribeShortViewport(onStoreChange: () => void) {
  const mediaQuery = window.matchMedia(SHORT_VIEWPORT_QUERY)
  mediaQuery.addEventListener("change", onStoreChange)
  return () => mediaQuery.removeEventListener("change", onStoreChange)
}

function getShortViewportSnapshot() {
  return window.matchMedia(SHORT_VIEWPORT_QUERY).matches
}

function getServerShortViewportSnapshot() {
  return false
}

export function HeroShowcase() {
  const mounted = React.useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  )
  const containerRef = React.useRef<HTMLDivElement>(null)
  const videoRefs = React.useRef<Record<string, HTMLVideoElement | null>>({})
  const tabRefs = React.useRef<Array<HTMLButtonElement | null>>([])
  const lastScrollPhaseRef = React.useRef(0)
  const advancedFromRef = React.useRef<number | null>(null)
  const shouldReduceMotion = useReducedMotion() ?? false
  const isShortViewport = React.useSyncExternalStore(
    subscribeShortViewport,
    getShortViewportSnapshot,
    getServerShortViewportSnapshot
  )
  const isScrollStoryActive = !shouldReduceMotion && !isShortViewport
  const isHeroInView = useInView(containerRef, { amount: "some" })

  const [activeIndex, setActiveIndex] = React.useState(0)
  const [announcement, setAnnouncement] = React.useState("")
  const [isFocusWithin, setIsFocusWithin] = React.useState(false)
  const videoProgress = useMotionValue(0)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  })

  // Gulir manual hanya mengganti bab saat melintasi batas bab agar tidak bentrok dengan auto-loop
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (!isScrollStoryActive) return
    const nextScrollPhase = Math.min(
      HERO_PHASES.length - 1,
      Math.floor(Math.max(0, latest) * HERO_PHASES.length)
    )
    if (nextScrollPhase !== lastScrollPhaseRef.current) {
      lastScrollPhaseRef.current = nextScrollPhase
      advancedFromRef.current = null
      videoProgress.set(0)
      setActiveIndex(nextScrollPhase)
    }
  })

  // Putar hanya video bab yang sedang aktif ketika hero terlihat; reset dari awal tiap ganti bab
  React.useEffect(() => {
    if (!mounted) return
    advancedFromRef.current = null
    videoProgress.set(0)

    HERO_PHASES.forEach((phase, idx) => {
      const video = videoRefs.current[phase.id]
      if (!video) return

      const shouldPlay =
        idx === activeIndex && isHeroInView && !shouldReduceMotion

      if (shouldPlay) {
        if (video.currentTime > 0.05) {
          video.currentTime = 0
        }
        const playPromise = video.play()
        if (playPromise) {
          playPromise.catch(() => {
            // Autoplay diblokir browser; poster tetap tampil
          })
        }
      } else {
        video.pause()
        if (video.currentTime > 0) {
          video.currentTime = 0
        }
      }
    })
  }, [activeIndex, isHeroInView, mounted, shouldReduceMotion, videoProgress])

  const handleVideoEnded = React.useCallback(
    (endedIndex: number) => {
      if (shouldReduceMotion || !isHeroInView || isFocusWithin) return
      if (advancedFromRef.current === endedIndex) return
      advancedFromRef.current = endedIndex
      videoProgress.set(1)
      setActiveIndex((prev) =>
        prev === endedIndex ? (prev + 1) % HERO_PHASES.length : prev
      )
    },
    [isFocusWithin, isHeroInView, shouldReduceMotion, videoProgress]
  )

  // Sinkronkan bilah progres video aktif pada 60fps via rAF (menggantikan onTimeUpdate 250ms)
  React.useEffect(() => {
    if (!mounted || !isHeroInView || shouldReduceMotion) return

    let rafId: number | null = null
    const activePhaseId = HERO_PHASES[activeIndex].id

    const tick = () => {
      const video = videoRefs.current[activePhaseId]
      if (
        video &&
        !video.seeking &&
        Number.isFinite(video.duration) &&
        video.duration > 0
      ) {
        const ratio = Math.min(
          1,
          Math.max(0, video.currentTime / video.duration)
        )
        videoProgress.set(ratio)
        if (
          !isFocusWithin &&
          (video.ended ||
            (!video.paused &&
              video.duration - video.currentTime <= END_THRESHOLD_SECONDS))
        ) {
          handleVideoEnded(activeIndex)
          return
        }
      }
      rafId = window.requestAnimationFrame(tick)
    }

    rafId = window.requestAnimationFrame(tick)
    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId)
      }
    }
  }, [
    activeIndex,
    handleVideoEnded,
    isFocusWithin,
    isHeroInView,
    mounted,
    shouldReduceMotion,
    videoProgress,
  ])

  function handleSelectPhase(index: number) {
    const phase = HERO_PHASES[index]
    advancedFromRef.current = null
    videoProgress.set(0)
    setActiveIndex(index)
    if (phase) {
      setAnnouncement(`${phase.chapter}, ${phase.label}: ${phase.title}`)
    }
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
  const canRenderVideo = mounted && !shouldReduceMotion

  return (
    <section
      id="hero"
      ref={containerRef}
      aria-label="Pengantar visual portofolio transportasi"
      onFocusCapture={(event) => {
        if (event.target !== containerRef.current) {
          setIsFocusWithin(true)
        }
      }}
      onBlurCapture={(event) => {
        if (!containerRef.current?.contains(event.relatedTarget)) {
          setIsFocusWithin(false)
        }
      }}
      className={
        shouldReduceMotion
          ? "relative bg-zinc-950 text-white"
          : "relative h-[300vh] bg-zinc-950 text-white [@media(max-height:540px)]:h-auto"
      }
    >
      <div className="sticky top-0 flex min-h-svh w-full flex-col justify-between overflow-hidden [@media(max-height:540px)]:static">
        <HeroVideoLayer
          activeIndex={activeIndex}
          scrollYProgress={scrollYProgress}
          canRenderVideo={canRenderVideo}
          shouldReduceMotion={shouldReduceMotion}
          videoRefs={videoRefs}
          onVideoEnded={handleVideoEnded}
        />

        {/* Spacer untuk header atas; membiarkan ruang video bagian atas tetap terbuka */}
        <div className="h-14 shrink-0 sm:h-18" />

        {/* Teks editorial bab ditempatkan di kiri-bawah agar video utama tetap dominan */}
        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 items-end px-4 pb-4 sm:px-6 sm:pb-6 lg:px-8 lg:pb-8">
          <HeroCopy
            activePhase={activePhase}
            announcement={announcement}
            shouldReduceMotion={shouldReduceMotion}
          />
        </div>

        <HeroChapterRail
          activeIndex={activeIndex}
          videoProgress={videoProgress}
          shouldReduceMotion={shouldReduceMotion}
          isScrollStoryActive={isScrollStoryActive}
          tabRefs={tabRefs}
          onSelectPhase={handleSelectPhase}
          onTabKeyDown={handleTabKeyDown}
        />
      </div>
    </section>
  )
}
