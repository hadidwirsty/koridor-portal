"use client"

import * as React from "react"

import { NAV_ITEMS, type NavKey } from "@/components/nav/island-nav-config"

/**
 * Melacak section aktif berdasarkan posisi gulir, batas bawah halaman,
 * dan perubahan hash URL sebagai sumber tunggal untuk Dynamic Island dan RouteSpine.
 */
export function useActiveSection() {
  const [activeKey, setActiveKey] = React.useState<NavKey>("hero")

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

  return [activeKey, setActiveKey] as const
}
