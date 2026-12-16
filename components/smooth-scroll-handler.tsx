"use client"

import * as React from "react"

import {
  cancelSmoothScroll,
  isPlainLeftClick,
  navigateToHash,
} from "@/lib/smooth-scroll"

const IGNORED_HASHES = new Set(["#", "#konten-utama"])

/**
 * Mencegat klik pada tautan anchor internal (`a[href^="#"]`) agar seluruh
 * navigasi (header, CTA hero, footer) menggulir dengan kurva halus yang konsisten
 * dan otomatis batal saat pengguna menggulir manual.
 */
export function SmoothScrollHandler() {
  React.useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      if (!isPlainLeftClick(event)) return

      const target = event.target
      if (!(target instanceof Element)) return

      const anchor = target.closest<HTMLAnchorElement>('a[href^="#"]')
      if (!anchor) return

      const hash = anchor.getAttribute("href")
      if (!hash || IGNORED_HASHES.has(hash)) return

      if (!navigateToHash(hash)) return

      event.preventDefault()
    }

    document.addEventListener("click", handleClick)
    return () => {
      document.removeEventListener("click", handleClick)
      cancelSmoothScroll()
    }
  }, [])

  return null
}
