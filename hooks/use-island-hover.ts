"use client"

import * as React from "react"

import type { NavKey } from "@/components/nav/island-nav-config"

const LABEL_INTENT_MS = 140
const EXPAND_INTENT_MS = 180
const COLLAPSE_DELAY_MS = 260
const ARM_DISTANCE_PX = 4

function isPointerDevice(event: React.PointerEvent) {
  return event.pointerType === "mouse" || event.pointerType === "pen"
}

/**
 * Niat hover Dynamic Island: pil sorot langsung mengikuti kursor, label baru
 * terbuka setelah kursor menetap, dan hover baru "bersenjata" setelah kursor
 * benar-benar bergerak sehingga layout yang bergeser tidak memicu hover palsu.
 * Layout dibekukan selama tombol mouse ditekan agar klik tidak meleset.
 */
export function useIslandHover() {
  const [hoverKey, setHoverKey] = React.useState<NavKey | null>(null)
  const [labelKey, setLabelKey] = React.useState<NavKey | null>(null)
  const [pressedKey, setPressedKey] = React.useState<NavKey | null>(null)
  const [isIslandHovered, setIsIslandHovered] = React.useState(false)

  const armedRef = React.useRef(false)
  const originRef = React.useRef<{ x: number; y: number } | null>(null)
  const lastHoverRef = React.useRef<NavKey | null>(null)
  const pressedRef = React.useRef<NavKey | null>(null)
  const labelTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null)
  const expandTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(
    null
  )
  const collapseTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(
    null
  )

  const clearLabelTimer = React.useCallback(() => {
    if (labelTimerRef.current) clearTimeout(labelTimerRef.current)
    labelTimerRef.current = null
  }, [])

  const clearExpandTimer = React.useCallback(() => {
    if (expandTimerRef.current) clearTimeout(expandTimerRef.current)
    expandTimerRef.current = null
  }, [])

  const clearCollapseTimer = React.useCallback(() => {
    if (collapseTimerRef.current) clearTimeout(collapseTimerRef.current)
    collapseTimerRef.current = null
  }, [])

  React.useEffect(
    () => () => {
      clearLabelTimer()
      clearExpandTimer()
      clearCollapseTimer()
    },
    [clearCollapseTimer, clearExpandTimer, clearLabelTimer]
  )

  const checkArmed = React.useCallback((event: React.PointerEvent) => {
    if (armedRef.current) return true
    const origin = originRef.current
    if (!origin) {
      originRef.current = { x: event.clientX, y: event.clientY }
      return false
    }
    const moved = Math.hypot(event.clientX - origin.x, event.clientY - origin.y)
    if (moved < ARM_DISTANCE_PX) return false
    armedRef.current = true
    return true
  }, [])

  const scheduleExpand = React.useCallback(() => {
    if (expandTimerRef.current) return
    expandTimerRef.current = setTimeout(() => {
      expandTimerRef.current = null
      setIsIslandHovered(true)
    }, EXPAND_INTENT_MS)
  }, [])

  /** Dipanggil saat mode pulau berubah agar kursor yang diam tidak memicu hover. */
  const resetIntent = React.useCallback(() => {
    armedRef.current = false
    originRef.current = null
    lastHoverRef.current = null
    clearLabelTimer()
    setHoverKey(null)
    setLabelKey(null)
  }, [clearLabelTimer])

  /** Mereset seluruh state hover & ekspansi (mis. saat navigasi tersembunyi oleh footer). */
  const resetAll = React.useCallback(() => {
    armedRef.current = false
    originRef.current = null
    lastHoverRef.current = null
    pressedRef.current = null
    clearLabelTimer()
    clearExpandTimer()
    clearCollapseTimer()
    setHoverKey(null)
    setLabelKey(null)
    setPressedKey(null)
    setIsIslandHovered(false)
  }, [clearCollapseTimer, clearExpandTimer, clearLabelTimer])

  const onIslandEnter = React.useCallback(
    (event: React.PointerEvent) => {
      if (!isPointerDevice(event)) return
      clearCollapseTimer()
      originRef.current = { x: event.clientX, y: event.clientY }
      if (checkArmed(event)) scheduleExpand()
    },
    [checkArmed, clearCollapseTimer, scheduleExpand]
  )

  const onIslandMove = React.useCallback(
    (event: React.PointerEvent) => {
      if (!isPointerDevice(event)) return
      clearCollapseTimer()
      if (checkArmed(event)) scheduleExpand()
    },
    [checkArmed, clearCollapseTimer, scheduleExpand]
  )

  const onIslandLeave = React.useCallback(
    (event: React.PointerEvent) => {
      if (!isPointerDevice(event)) return
      pressedRef.current = null
      setPressedKey(null)
      clearLabelTimer()
      clearExpandTimer()
      lastHoverRef.current = null
      setHoverKey(null)
      setLabelKey(null)
      clearCollapseTimer()
      collapseTimerRef.current = setTimeout(() => {
        collapseTimerRef.current = null
        setIsIslandHovered(false)
      }, COLLAPSE_DELAY_MS)
    },
    [clearCollapseTimer, clearExpandTimer, clearLabelTimer]
  )

  const onIslandUp = React.useCallback(() => {
    pressedRef.current = null
    setPressedKey(null)
  }, [])

  const onItemMove = React.useCallback(
    (key: NavKey, event: React.PointerEvent) => {
      if (!isPointerDevice(event) || pressedRef.current) return
      if (!checkArmed(event)) return
      if (lastHoverRef.current === key) return

      lastHoverRef.current = key
      setHoverKey(key)
      clearLabelTimer()
      labelTimerRef.current = setTimeout(() => {
        labelTimerRef.current = null
        if (!pressedRef.current) setLabelKey(key)
      }, LABEL_INTENT_MS)
    },
    [checkArmed, clearLabelTimer]
  )

  const onItemDown = React.useCallback(
    (key: NavKey, event: React.PointerEvent) => {
      if (!isPointerDevice(event)) return
      clearLabelTimer()
      pressedRef.current = key
      setPressedKey(key)
    },
    [clearLabelTimer]
  )

  const onItemFocus = React.useCallback(
    (key: NavKey, event: React.FocusEvent) => {
      let isFocusVisible = false
      try {
        isFocusVisible = event.currentTarget.matches(":focus-visible")
      } catch {
        isFocusVisible = false
      }
      if (!isFocusVisible) return
      clearLabelTimer()
      lastHoverRef.current = key
      setHoverKey(key)
      setLabelKey(key)
    },
    [clearLabelTimer]
  )

  const onItemBlur = React.useCallback((key: NavKey) => {
    if (lastHoverRef.current === key) lastHoverRef.current = null
    setHoverKey((prev) => (prev === key ? null : prev))
    setLabelKey((prev) => (prev === key ? null : prev))
  }, [])

  return {
    hoverKey,
    labelKey,
    pressedKey,
    isIslandHovered,
    resetIntent,
    resetAll,
    onIslandEnter,
    onIslandMove,
    onIslandLeave,
    onIslandUp,
    onItemMove,
    onItemDown,
    onItemFocus,
    onItemBlur,
  }
}
