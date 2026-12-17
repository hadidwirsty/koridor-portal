"use client"

import * as React from "react"
import { MoreHorizontal } from "lucide-react"
import { motion, type Transition } from "motion/react"

import {
  NAV_ITEMS,
  REDUCED_TRANSITION,
  TAP_FEEDBACK,
  type NavItem,
  type NavKey,
} from "@/components/nav/island-nav-config"
import { useIslandHover } from "@/hooks/use-island-hover"
import { isPlainLeftClick, navigateToHash } from "@/lib/smooth-scroll"

const ITEM_SIZE = 40
const ITEM_GAP = 4
const ROW_CHROME = 14
const LABEL_OVERLAP = 4

/** Spring yang sama dengan komponen referensi: semua geometri bergerak serempak. */
const ISLAND_SPRING: Transition = {
  type: "spring",
  stiffness: 400,
  damping: 32,
  mass: 1,
}

interface DesktopIslandNavProps {
  activeItem: NavItem
  activeKey: NavKey
  isScrollCompact: boolean
  isMenuOpen: boolean
  isFooterVisible: boolean
  shouldReduceMotion: boolean
  activeTransition: Transition
  contentTransition: Transition
  onOpenMenu: () => void
  onCloseMenu: () => void
  onSelectItem: (key: NavKey) => void
}

export function DesktopIslandNav({
  activeItem,
  activeKey,
  isScrollCompact,
  isMenuOpen,
  isFooterVisible,
  shouldReduceMotion,
  activeTransition,
  contentTransition,
  onOpenMenu,
  onCloseMenu,
  onSelectItem,
}: DesktopIslandNavProps) {
  const hover = useIslandHover()
  const [collapsedWidth, setCollapsedWidth] = React.useState<number | null>(
    null
  )
  const [labelWidths, setLabelWidths] = React.useState<number[] | null>(null)

  const navRef = React.useRef<HTMLElement>(null)
  const collapsedRowRef = React.useRef<HTMLDivElement>(null)
  const labelRefs = React.useRef<Array<HTMLSpanElement | null>>([])
  const desktopCurrentLinkRef = React.useRef<HTMLAnchorElement>(null)
  const desktopMoreRef = React.useRef<HTMLButtonElement>(null)
  const restoreDesktopFocus = React.useRef(false)

  const isDesktopExpanded =
    !isScrollCompact || hover.isIslandHovered || isMenuOpen
  const ActiveIcon = activeItem.icon
  const springTransition = shouldReduceMotion
    ? REDUCED_TRANSITION
    : ISLAND_SPRING

  const { resetIntent, resetAll } = hover
  React.useEffect(() => {
    resetIntent()
  }, [isDesktopExpanded, resetIntent])

  React.useEffect(() => {
    if (isFooterVisible) {
      resetAll()
    }
  }, [isFooterVisible, resetAll])

  // Satu label terbuka sekali waktu: label niat hover, bila tidak ada maka item aktif
  const shownLabelKey = hover.labelKey ?? activeKey
  const pillKey = hover.pressedKey ?? hover.hoverKey ?? activeKey

  const itemWidths = NAV_ITEMS.map((item, index) =>
    item.key === shownLabelKey && labelWidths
      ? ITEM_SIZE + labelWidths[index] - LABEL_OVERLAP
      : ITEM_SIZE
  )
  const pillIndex = NAV_ITEMS.findIndex((item) => item.key === pillKey)
  const pillX = itemWidths
    .slice(0, pillIndex)
    .reduce((sum, width) => sum + width + ITEM_GAP, 0)
  const pillWidth = itemWidths[pillIndex] ?? ITEM_SIZE
  const expandedWidth =
    itemWidths.reduce((sum, width) => sum + width, 0) +
    ITEM_GAP * (NAV_ITEMS.length - 1) +
    ROW_CHROME

  const islandWidth = !labelWidths
    ? null
    : isDesktopExpanded
      ? expandedWidth
      : collapsedWidth

  // Ukur lebar natural setiap label agar kotak item bisa dianimasikan ke ukuran pastinya
  React.useLayoutEffect(() => {
    let cancelled = false

    const measure = () => {
      if (cancelled) return
      const next = NAV_ITEMS.map(
        (_, index) => labelRefs.current[index]?.offsetWidth ?? 0
      )
      setLabelWidths((prev) =>
        prev && prev.every((width, index) => width === next[index])
          ? prev
          : next
      )
    }

    measure()
    void document.fonts?.ready.then(measure)
    const observer = new ResizeObserver(measure)
    labelRefs.current.forEach((el) => el && observer.observe(el))
    return () => {
      cancelled = true
      observer.disconnect()
    }
  }, [])

  React.useLayoutEffect(() => {
    const row = collapsedRowRef.current
    if (!row) return

    const measure = () => {
      const width = row.getBoundingClientRect().width
      if (width > 0) setCollapsedWidth(Math.ceil(width) + ROW_CHROME)
    }

    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(row)
    return () => observer.disconnect()
  }, [activeKey])

  React.useEffect(() => {
    if (isMenuOpen) {
      desktopCurrentLinkRef.current?.focus({ preventScroll: true })
    } else if (restoreDesktopFocus.current) {
      restoreDesktopFocus.current = false
      const target = isDesktopExpanded
        ? desktopCurrentLinkRef.current
        : desktopMoreRef.current
      target?.focus({ preventScroll: true })
    }
  }, [isDesktopExpanded, isMenuOpen])

  React.useEffect(() => {
    if (!isMenuOpen) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !event.defaultPrevented) {
        restoreDesktopFocus.current =
          navRef.current?.contains(document.activeElement) ?? false
        onCloseMenu()
      }
    }

    const handleOutsidePress = (event: PointerEvent) => {
      if (!navRef.current?.contains(event.target as Node)) {
        onCloseMenu()
      }
    }

    document.addEventListener("keydown", handleKeyDown)
    document.addEventListener("pointerdown", handleOutsidePress)
    return () => {
      document.removeEventListener("keydown", handleKeyDown)
      document.removeEventListener("pointerdown", handleOutsidePress)
    }
  }, [isMenuOpen, onCloseMenu])

  return (
    <motion.nav
      ref={navRef}
      aria-label="Navigasi utama"
      inert={isFooterVisible}
      initial={shouldReduceMotion ? false : { opacity: 0, y: -16 }}
      animate={{
        opacity: isFooterVisible ? 0 : 1,
        y: isFooterVisible && !shouldReduceMotion ? -16 : 0,
        pointerEvents: isFooterVisible ? "none" : "auto",
      }}
      transition={activeTransition}
      className="fixed top-[max(1rem,env(safe-area-inset-top))] left-1/2 z-50 flex -translate-x-1/2 font-sans select-none"
    >
      <motion.div
        animate={islandWidth !== null ? { width: islandWidth } : undefined}
        transition={springTransition}
        style={{ borderRadius: 26 }}
        onPointerEnter={hover.onIslandEnter}
        onPointerMove={hover.onIslandMove}
        onPointerLeave={hover.onIslandLeave}
        onPointerUp={hover.onIslandUp}
        onPointerCancel={hover.onIslandUp}
        className="relative flex h-13 items-center justify-center overflow-hidden border border-white/12 bg-zinc-950/88 p-1.5 text-zinc-300 shadow-[0_14px_36px_-10px_rgba(0,0,0,0.75)] ring-1 ring-blue-500/20 backdrop-blur-xl"
      >
        {/* Baris penuh */}
        <motion.div
          inert={!isDesktopExpanded}
          initial={false}
          animate={{ opacity: isDesktopExpanded ? 1 : 0 }}
          transition={contentTransition}
          className={`flex w-max items-center ${
            isDesktopExpanded
              ? "relative"
              : "pointer-events-none absolute left-1/2 -translate-x-1/2"
          }`}
          style={{ gap: ITEM_GAP }}
        >
          {labelWidths && (
            <motion.span
              aria-hidden="true"
              initial={false}
              animate={{ x: pillX, width: pillWidth }}
              transition={springTransition}
              className="pointer-events-none absolute inset-y-0 left-0 rounded-full bg-primary shadow-[0_6px_18px_-4px_rgba(37,99,235,0.65)] ring-1 ring-white/20 ring-inset"
            />
          )}

          {NAV_ITEMS.map((item, index) => {
            const isActive = item.key === activeKey
            const isLabelShown = item.key === shownLabelKey
            const isOn = isActive || item.key === pillKey || isLabelShown
            const Icon = item.icon

            return (
              <motion.a
                key={item.key}
                href={item.href}
                ref={(el) => {
                  if (isActive) desktopCurrentLinkRef.current = el
                }}
                aria-current={isActive ? "location" : undefined}
                aria-label={item.label}
                draggable={false}
                initial={false}
                animate={{ width: itemWidths[index] }}
                transition={springTransition}
                onPointerMove={(event) => hover.onItemMove(item.key, event)}
                onPointerDown={(event) => hover.onItemDown(item.key, event)}
                onFocus={(event) => hover.onItemFocus(item.key, event)}
                onBlur={() => hover.onItemBlur(item.key)}
                onClick={(event) => {
                  if (!isPlainLeftClick(event)) return
                  event.preventDefault()
                  onSelectItem(item.key)
                  navigateToHash(item.href)
                }}
                className={`group/item relative z-10 flex h-10 shrink-0 cursor-pointer rounded-full transition-colors duration-240 outline-none before:absolute before:-inset-x-0.5 before:-inset-y-1.5 before:content-[''] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-white ${
                  isOn ? "text-primary-foreground" : "text-zinc-400"
                }`}
              >
                <span className="relative flex h-full w-full items-center overflow-hidden rounded-full">
                  <span className="grid size-10 flex-none place-items-center transition-transform duration-300 ease-[cubic-bezier(.3,.7,.4,1)] group-active/item:scale-[.88] motion-reduce:transition-none">
                    <Icon
                      className="size-5"
                      strokeWidth={1.85}
                      aria-hidden="true"
                    />
                  </span>
                  <motion.span
                    ref={(el) => {
                      labelRefs.current[index] = el
                    }}
                    aria-hidden="true"
                    initial={false}
                    animate={{
                      opacity: isLabelShown ? 1 : 0,
                      x: isLabelShown ? 0 : -6,
                      filter: shouldReduceMotion
                        ? "none"
                        : isLabelShown
                          ? "blur(0px)"
                          : "blur(3px)",
                    }}
                    transition={
                      shouldReduceMotion
                        ? REDUCED_TRANSITION
                        : isLabelShown
                          ? {
                              duration: 0.22,
                              delay: 0.04,
                              ease: [0.22, 1, 0.36, 1],
                            }
                          : { duration: 0.1, ease: "easeOut" }
                    }
                    className="pointer-events-none -ml-1 block flex-none pr-3.5 font-mono text-[13px] leading-[1.2] font-semibold tracking-tight whitespace-nowrap"
                  >
                    {item.label}
                  </motion.span>
                </span>
              </motion.a>
            )
          })}
        </motion.div>

        {/* Baris ringkas */}
        <motion.div
          ref={collapsedRowRef}
          inert={isDesktopExpanded}
          initial={false}
          animate={{ opacity: isDesktopExpanded ? 0 : 1 }}
          transition={contentTransition}
          className={`flex w-max items-center gap-1 ${
            isDesktopExpanded
              ? "pointer-events-none absolute left-1/2 -translate-x-1/2"
              : "relative"
          }`}
        >
          <a
            href={activeItem.href}
            aria-current="location"
            className={`inline-flex h-10 shrink-0 items-center gap-2 rounded-full bg-primary px-4 font-mono text-[13px] font-semibold tracking-tight whitespace-nowrap text-primary-foreground shadow-[0_6px_18px_-4px_rgba(37,99,235,0.65)] ring-1 ring-white/20 transition-colors ring-inset hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${TAP_FEEDBACK}`}
          >
            <ActiveIcon
              className="size-4.5 shrink-0 text-primary-foreground"
              strokeWidth={1.9}
              aria-hidden="true"
            />
            <span>{activeItem.label}</span>
          </a>

          <button
            ref={desktopMoreRef}
            type="button"
            onClick={onOpenMenu}
            aria-expanded={isDesktopExpanded}
            aria-label="Buka menu navigasi"
            title="Buka menu navigasi"
            className={`inline-flex size-10 shrink-0 items-center justify-center rounded-full text-zinc-400 transition-colors hover:bg-blue-500/15 hover:text-blue-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400 ${TAP_FEEDBACK}`}
          >
            <MoreHorizontal className="size-4.5" aria-hidden="true" />
          </button>
        </motion.div>
      </motion.div>
    </motion.nav>
  )
}
