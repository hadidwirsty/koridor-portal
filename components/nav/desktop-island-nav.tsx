"use client"

import * as React from "react"
import { MoreHorizontal } from "lucide-react"
import { motion, type Transition } from "motion/react"

import {
  NAV_ITEMS,
  TAP_FEEDBACK,
  type NavItem,
  type NavKey,
} from "@/components/nav/island-nav-config"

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
  const [isDesktopHovered, setIsDesktopHovered] = React.useState(false)
  const [hoveredItemKey, setHoveredItemKey] = React.useState<NavKey | null>(
    null
  )
  const [desktopPillWidth, setDesktopPillWidth] = React.useState<number | null>(
    null
  )
  const [activePillRect, setActivePillRect] = React.useState<{
    x: number
    width: number
  } | null>(null)

  const navRef = React.useRef<HTMLElement>(null)
  const expandedRowRef = React.useRef<HTMLDivElement>(null)
  const collapsedRowRef = React.useRef<HTMLDivElement>(null)
  const itemLinkRefs = React.useRef<
    Partial<Record<NavKey, HTMLAnchorElement | null>>
  >({})
  const desktopCurrentLinkRef = React.useRef<HTMLAnchorElement>(null)
  const desktopMoreRef = React.useRef<HTMLButtonElement>(null)
  const restoreDesktopFocus = React.useRef(false)

  const isDesktopExpanded = !isScrollCompact || isDesktopHovered || isMenuOpen
  const highlightedKey = hoveredItemKey ?? activeKey
  const ActiveIcon = activeItem.icon

  // Ukur lebar baris desktop & posisi pil aktif langsung (tanpa layout projection Motion)
  React.useLayoutEffect(() => {
    const targetRow = isDesktopExpanded
      ? expandedRowRef.current
      : collapsedRowRef.current
    if (!targetRow) return

    const measure = () => {
      const contentWidth = targetRow.getBoundingClientRect().width
      if (contentWidth > 0) {
        setDesktopPillWidth(Math.ceil(contentWidth) + 14)
      }
      const activeLink = itemLinkRefs.current[highlightedKey]
      if (activeLink && isDesktopExpanded) {
        setActivePillRect({
          x: activeLink.offsetLeft,
          width: activeLink.offsetWidth,
        })
      }
    }

    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(targetRow)
    return () => ro.disconnect()
  }, [isDesktopExpanded, highlightedKey])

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
      onHoverStart={() => setIsDesktopHovered(true)}
      onHoverEnd={() => {
        setIsDesktopHovered(false)
        setHoveredItemKey(null)
      }}
      className="fixed top-3.5 left-1/2 z-50 flex -translate-x-1/2 font-sans select-none md:top-4"
    >
      <motion.div
        animate={
          desktopPillWidth !== null ? { width: desktopPillWidth } : undefined
        }
        transition={activeTransition}
        style={{ borderRadius: 26 }}
        className="relative flex h-13 items-center justify-center overflow-hidden border border-white/12 bg-zinc-950/88 p-1.5 text-zinc-300 shadow-[0_14px_36px_-10px_rgba(0,0,0,0.75)] ring-1 ring-blue-500/20 backdrop-blur-xl"
      >
        {/* Baris penuh */}
        <motion.div
          ref={expandedRowRef}
          inert={!isDesktopExpanded}
          initial={false}
          animate={{ opacity: isDesktopExpanded ? 1 : 0 }}
          transition={contentTransition}
          className={`flex w-max items-center gap-1 sm:gap-1.5 ${
            isDesktopExpanded
              ? "relative"
              : "pointer-events-none absolute left-1/2 -translate-x-1/2"
          }`}
        >
          {activePillRect && (
            <motion.span
              aria-hidden="true"
              initial={false}
              animate={{
                x: activePillRect.x,
                width: activePillRect.width,
              }}
              transition={activeTransition}
              className="pointer-events-none absolute inset-y-0 left-0 rounded-full bg-primary shadow-[0_6px_18px_-4px_rgba(37,99,235,0.65)] ring-1 ring-white/20 ring-inset"
            />
          )}

          {NAV_ITEMS.map((item) => {
            const isActive = item.key === activeKey
            const isHighlighted = item.key === highlightedKey
            const Icon = item.icon

            return (
              <a
                key={item.key}
                href={item.href}
                ref={(el) => {
                  itemLinkRefs.current[item.key] = el
                  if (isActive) {
                    desktopCurrentLinkRef.current = el
                  }
                }}
                aria-current={isActive ? "location" : undefined}
                aria-label={item.label}
                title={item.label}
                onMouseEnter={() => setHoveredItemKey(item.key)}
                onFocus={() => setHoveredItemKey(item.key)}
                onBlur={() => setHoveredItemKey(null)}
                onClick={() => onSelectItem(item.key)}
                className={`relative z-10 inline-flex h-10 shrink-0 items-center justify-center rounded-full font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                  isHighlighted
                    ? "px-4 text-[13px] font-semibold text-primary-foreground"
                    : "size-10 text-zinc-400 hover:text-blue-200"
                }`}
              >
                <Icon
                  className="size-4.5 shrink-0"
                  strokeWidth={1.85}
                  aria-hidden="true"
                />

                {isHighlighted && (
                  <span
                    aria-hidden="true"
                    className="ml-2 font-mono tracking-tight whitespace-nowrap"
                  >
                    {item.label}
                  </span>
                )}
              </a>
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
            title={activeItem.label}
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
            className={`inline-flex size-10 shrink-0 items-center justify-center rounded-full text-zinc-400 transition-colors hover:bg-blue-500/15 hover:text-blue-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${TAP_FEEDBACK}`}
          >
            <MoreHorizontal className="size-4.5" aria-hidden="true" />
          </button>
        </motion.div>
      </motion.div>
    </motion.nav>
  )
}
