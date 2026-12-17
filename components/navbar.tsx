"use client"

import * as React from "react"

import { DynamicIslandNav } from "@/components/dynamic-island-nav"
import { KoridorLogo } from "@/components/koridor-logo"
import { ThemeModeSwitch } from "@/components/theme-mode-switch"

export function Navbar() {
  const headerRef = React.useRef<HTMLElement>(null)
  const [isOffscreen, setIsOffscreen] = React.useState(false)

  React.useEffect(() => {
    const headerEl = headerRef.current
    if (!headerEl) return

    let rafId: number | null = null

    const syncHeaderToHero = () => {
      const heroEl = document.getElementById("hero")
      if (!heroEl) return

      const heroRect = heroEl.getBoundingClientRect()
      // Tetap diam di puncak layar selama #hero masih sticky (Fase 01-04).
      // Begitu Fase 04 berakhir dan #hero mulai tergulir naik, ikut tergulir seirama.
      const offset = Math.min(0, heroRect.bottom - window.innerHeight)
      headerEl.style.transform =
        offset === 0 ? "" : `translate3d(0, ${offset}px, 0)`

      const hidden = offset <= -100
      headerEl.style.visibility = hidden ? "hidden" : "visible"
      setIsOffscreen((prev) => (prev === hidden ? prev : hidden))
    }

    const onScrollOrResize = () => {
      if (rafId !== null) return
      rafId = window.requestAnimationFrame(() => {
        rafId = null
        syncHeaderToHero()
      })
    }

    syncHeaderToHero()
    window.addEventListener("scroll", onScrollOrResize, { passive: true })
    window.addEventListener("resize", onScrollOrResize, { passive: true })
    return () => {
      window.removeEventListener("scroll", onScrollOrResize)
      window.removeEventListener("resize", onScrollOrResize)
      if (rafId !== null) window.cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <>
      <header
        ref={headerRef}
        inert={isOffscreen}
        className="pointer-events-none fixed inset-x-0 top-0 z-40 px-4 pt-[max(0.75rem,env(safe-area-inset-top))] will-change-transform sm:px-6 sm:pt-[max(0.875rem,env(safe-area-inset-top))] md:pt-[max(1rem,env(safe-area-inset-top))] lg:px-8"
      >
        <div className="mx-auto flex h-10 max-w-7xl items-center justify-between md:h-13">
          <a
            href="#hero"
            aria-label="Koridor, kembali ke beranda"
            className="pointer-events-auto inline-flex min-h-11 items-center gap-2.5 rounded-lg px-1 text-white transition-opacity duration-200 hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
          >
            <KoridorLogo
              tone="light"
              priority
              className="h-6 w-auto shrink-0 drop-shadow-sm md:h-7"
            />
            <span className="hidden font-mono text-sm font-semibold tracking-[0.18em] uppercase md:inline">
              Koridor
            </span>
          </a>

          <div className="pointer-events-auto">
            <ThemeModeSwitch variant="overlay" placement="header" />
          </div>
        </div>
      </header>

      <DynamicIslandNav />
    </>
  )
}
