"use client"

import * as React from "react"

import { NAV_ITEMS, type NavKey } from "@/components/nav/island-nav-config"

const SCROLL_CHANGE_DISTANCE = 24
const DESKTOP_MEDIA_QUERY = "(min-width: 640px)"

const emptySubscribe = () => () => {}

function subscribeDesktopMedia(callback: () => void) {
  const mql = window.matchMedia(DESKTOP_MEDIA_QUERY)
  mql.addEventListener("change", callback)
  return () => mql.removeEventListener("change", callback)
}

function getDesktopSnapshot() {
  return window.matchMedia(DESKTOP_MEDIA_QUERY).matches
}

/**
 * Mengelola state viewport, section aktif (scroll-spy), mode ringkas saat gulir ke bawah,
 * dan visibilitas footer untuk navigasi Dynamic Island.
 */
export function useIslandNavState({
  onScrollCompact,
}: {
  onScrollCompact?: () => void
}) {
  const mounted = React.useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  )
  const isDesktop = React.useSyncExternalStore(
    subscribeDesktopMedia,
    getDesktopSnapshot,
    () => true
  )

  const [activeKey, setActiveKey] = React.useState<NavKey>("hero")
  const [isScrollCompact, setIsScrollCompact] = React.useState(false)
  const [isFooterVisible, setIsFooterVisible] = React.useState(false)
  const onScrollCompactRef = React.useRef(onScrollCompact)

  React.useEffect(() => {
    onScrollCompactRef.current = onScrollCompact
  }, [onScrollCompact])

  // Lacak section aktif secara deterministik saat menggulir atau lompat hash
  React.useEffect(() => {
    let rafId: number | null = null

    const updateActiveSection = () => {
      const probeY = Math.min(window.innerHeight * 0.45, 360)
      let currentKey: NavKey = "hero"

      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.key)
        if (!el) continue
        const rect = el.getBoundingClientRect()
        if (rect.top <= probeY) {
          currentKey = item.key
        }
      }

      const contactEl = document.getElementById("kontak")
      if (contactEl) {
        const contactRect = contactEl.getBoundingClientRect()
        const isAtBottom =
          window.innerHeight + window.scrollY >=
          document.documentElement.scrollHeight - 160
        if (isAtBottom || contactRect.top <= window.innerHeight * 0.65) {
          currentKey = "kontak"
        }
      }

      setActiveKey((prev) => (prev === currentKey ? prev : currentKey))
    }

    const scheduleUpdate = () => {
      if (rafId !== null) return
      rafId = window.requestAnimationFrame(() => {
        rafId = null
        updateActiveSection()
      })
    }

    updateActiveSection()
    window.addEventListener("scroll", scheduleUpdate, { passive: true })
    window.addEventListener("resize", scheduleUpdate, { passive: true })
    window.addEventListener("hashchange", scheduleUpdate)
    return () => {
      window.removeEventListener("scroll", scheduleUpdate)
      window.removeEventListener("resize", scheduleUpdate)
      window.removeEventListener("hashchange", scheduleUpdate)
      if (rafId !== null) window.cancelAnimationFrame(rafId)
    }
  }, [])

  // Mode ringkas saat menggulir ke bawah
  React.useEffect(() => {
    let lastScrollY = window.scrollY
    let distance = 0
    let scrollRaf: number | null = null

    const handleScroll = () => {
      if (scrollRaf !== null) return
      scrollRaf = window.requestAnimationFrame(() => {
        scrollRaf = null
        const scrollY = Math.max(0, window.scrollY)
        const delta = scrollY - lastScrollY
        lastScrollY = scrollY

        if (scrollY <= 90) {
          distance = 0
          setIsScrollCompact(false)
          return
        }

        if (delta === 0) return
        distance =
          delta > 0
            ? Math.max(0, distance) + delta
            : Math.min(0, distance) + delta
        if (Math.abs(distance) < SCROLL_CHANGE_DISTANCE) return

        setIsScrollCompact(distance > 0)
        if (distance > 0) {
          onScrollCompactRef.current?.()
        }
        distance = 0
      })
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => {
      window.removeEventListener("scroll", handleScroll)
      if (scrollRaf !== null) window.cancelAnimationFrame(scrollRaf)
    }
  }, [])

  // Sembunyikan otomatis saat footer terlihat
  React.useEffect(() => {
    const footer = document.querySelector("footer")
    if (!footer) return

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        setIsFooterVisible(Boolean(entry?.isIntersecting))
      },
      { threshold: 0.08 }
    )

    observer.observe(footer)
    return () => observer.disconnect()
  }, [])

  return {
    mounted,
    isDesktop,
    activeKey,
    setActiveKey,
    isScrollCompact,
    isFooterVisible,
  }
}
