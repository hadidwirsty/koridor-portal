"use client"

import * as React from "react"
import { X } from "lucide-react"
import { AnimatePresence, motion, type Transition } from "motion/react"

import {
  NAV_ITEMS,
  TAP_FEEDBACK,
  type NavItem,
  type NavKey,
} from "@/components/nav/island-nav-config"
import { ThemeModeSwitch } from "@/components/theme-mode-switch"
import { isPlainLeftClick, navigateToHash } from "@/lib/smooth-scroll"

interface MobileIslandNavProps {
  activeItem: NavItem
  activeKey: NavKey
  isOpen: boolean
  isFooterVisible: boolean
  shouldReduceMotion: boolean
  activeTransition: Transition
  contentTransition: Transition
  onOpen: () => void
  onClose: () => void
  onSelectItem: (key: NavKey) => void
}

export function MobileIslandNav({
  activeItem,
  activeKey,
  isOpen,
  isFooterVisible,
  shouldReduceMotion,
  activeTransition,
  contentTransition,
  onOpen,
  onClose,
  onSelectItem,
}: MobileIslandNavProps) {
  const mobilePillOpenerRef = React.useRef<HTMLButtonElement>(null)
  const mobileOpenerRef = React.useRef<HTMLButtonElement>(null)
  const mobileOpenerKind = React.useRef<"pill" | "icon">("icon")
  const mobileCloseRef = React.useRef<HTMLButtonElement>(null)
  const mobileDialogRef = React.useRef<HTMLDivElement>(null)
  const restoreMobileFocus = React.useRef(false)
  const pendingHashRef = React.useRef<string | null>(null)

  const mobileMenuVisible = isOpen && !isFooterVisible
  const ActiveIcon = activeItem.icon

  const closeWithFocus = React.useCallback(() => {
    restoreMobileFocus.current = true
    onClose()
  }, [onClose])

  const openMenu = (kind: "pill" | "icon") => {
    mobileOpenerKind.current = kind
    onOpen()
  }

  React.useEffect(() => {
    if (mobileMenuVisible) {
      const previousOverflow = document.body.style.overflow
      document.body.style.overflow = "hidden"
      mobileCloseRef.current?.focus({ preventScroll: true })
      return () => {
        document.body.style.overflow = previousOverflow
      }
    } else if (pendingHashRef.current) {
      const targetHash = pendingHashRef.current
      pendingHashRef.current = null
      restoreMobileFocus.current = false
      navigateToHash(targetHash)
    } else if (restoreMobileFocus.current) {
      restoreMobileFocus.current = false
      const target =
        mobileOpenerKind.current === "pill"
          ? mobilePillOpenerRef.current
          : mobileOpenerRef.current
      target?.focus({ preventScroll: true })
    }
  }, [mobileMenuVisible])

  React.useEffect(() => {
    if (!mobileMenuVisible) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !event.defaultPrevented) {
        closeWithFocus()
        return
      }

      if (event.key === "Tab" && mobileDialogRef.current) {
        const focusables =
          mobileDialogRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]):not([tabindex="-1"]), [tabindex]:not([tabindex="-1"])'
          )
        if (focusables.length === 0) return
        const first = focusables[0]
        const last = focusables[focusables.length - 1]
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first.focus()
        }
      }
    }

    document.addEventListener("keydown", handleKeyDown)
    return () => document.removeEventListener("keydown", handleKeyDown)
  }, [closeWithFocus, mobileMenuVisible])

  return (
    <>
      <AnimatePresence>
        {mobileMenuVisible && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={contentTransition}
            onClick={closeWithFocus}
            className="fixed inset-0 z-40 bg-black/50 backdrop-blur-xs"
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

      <motion.nav
        aria-label="Navigasi utama seluler"
        inert={isFooterVisible}
        initial={shouldReduceMotion ? false : { opacity: 0, y: -16 }}
        animate={{
          opacity: isFooterVisible ? 0 : 1,
          y: isFooterVisible && !shouldReduceMotion ? -16 : 0,
          pointerEvents: isFooterVisible ? "none" : "auto",
        }}
        transition={activeTransition}
        className="fixed top-[max(0.75rem,env(safe-area-inset-top))] left-1/2 z-50 -translate-x-1/2 font-sans select-none"
      >
        <div
          style={{ borderRadius: mobileMenuVisible ? 24 : 20 }}
          className={`relative border border-white/12 bg-zinc-950/90 text-zinc-300 shadow-[0_14px_36px_-10px_rgba(0,0,0,0.75)] ring-1 ring-blue-500/20 backdrop-blur-xl ${
            mobileMenuVisible ? "overflow-hidden" : "overflow-visible"
          }`}
        >
          {!mobileMenuVisible ? (
            <div className="flex w-max items-center gap-1 p-1">
              <button
                ref={mobilePillOpenerRef}
                type="button"
                onClick={() => openMenu("pill")}
                aria-expanded={mobileMenuVisible}
                className={`relative inline-flex h-8 items-center gap-1.5 rounded-full bg-primary px-3 font-mono text-[11px] font-semibold tracking-tight text-primary-foreground shadow-[0_6px_16px_-4px_rgba(37,99,235,0.65)] ring-1 ring-white/20 transition-colors ring-inset before:absolute before:inset-x-0 before:-inset-y-1.5 before:content-[''] hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${TAP_FEEDBACK}`}
              >
                <ActiveIcon
                  className="size-3.5 shrink-0 text-primary-foreground"
                  strokeWidth={1.9}
                  aria-hidden="true"
                />
                <span>{activeItem.label}</span>
              </button>

              <button
                ref={mobileOpenerRef}
                type="button"
                onClick={() => openMenu("icon")}
                aria-label="Buka menu navigasi"
                aria-expanded={mobileMenuVisible}
                title="Buka menu navigasi"
                className={`relative inline-flex size-8 items-center justify-center rounded-full text-zinc-400 transition-colors before:absolute before:-inset-y-1.5 before:-right-1.5 before:-left-1 before:content-[''] hover:bg-blue-500/15 hover:text-blue-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400 ${TAP_FEEDBACK}`}
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  className="size-3.5"
                  aria-hidden="true"
                >
                  <line x1="3" y1="5.5" x2="13" y2="5.5" />
                  <line x1="3" y1="10.5" x2="13" y2="10.5" />
                </svg>
              </button>
            </div>
          ) : (
            <motion.div
              ref={mobileDialogRef}
              role="dialog"
              aria-modal="true"
              aria-label="Menu navigasi"
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={contentTransition}
              className="max-h-[calc(100dvh-max(0.75rem,env(safe-area-inset-top))-max(0.75rem,env(safe-area-inset-bottom)))] w-[calc(100vw-1.5rem)] max-w-sm overflow-y-auto overscroll-contain p-4"
            >
              <div className="flex items-center justify-end pb-2.5">
                <button
                  ref={mobileCloseRef}
                  type="button"
                  onClick={closeWithFocus}
                  aria-label="Tutup menu navigasi"
                  title="Tutup menu navigasi"
                  className={`inline-flex size-11 items-center justify-center rounded-full text-zinc-400 transition-colors hover:bg-blue-500/15 hover:text-blue-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400 ${TAP_FEEDBACK}`}
                >
                  <X className="size-4.5" aria-hidden="true" />
                </button>
              </div>

              <div className="flex flex-col gap-1.5">
                {NAV_ITEMS.map((item) => {
                  const isActive = item.key === activeKey
                  const Icon = item.icon

                  return (
                    <a
                      key={item.key}
                      href={item.href}
                      aria-current={isActive ? "location" : undefined}
                      onClick={(event) => {
                        if (!isPlainLeftClick(event)) return
                        event.preventDefault()
                        pendingHashRef.current = item.href
                        onSelectItem(item.key)
                      }}
                      className={`flex min-h-11 items-center gap-3.5 rounded-2xl px-4 py-3 font-mono text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400 ${
                        isActive
                          ? "bg-primary font-semibold text-primary-foreground shadow-[0_6px_16px_-4px_rgba(37,99,235,0.6)] ring-1 ring-white/20 ring-inset"
                          : "text-zinc-400 hover:bg-blue-500/10 hover:text-blue-100"
                      }`}
                    >
                      <Icon
                        className="size-4.5 shrink-0"
                        strokeWidth={1.85}
                        aria-hidden="true"
                      />
                      <span>{item.label}</span>
                    </a>
                  )
                })}
              </div>

              <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-3">
                <span className="font-mono text-xs text-zinc-400">
                  Tema tampilan
                </span>
                <ThemeModeSwitch variant="overlay" />
              </div>
            </motion.div>
          )}
        </div>
      </motion.nav>
    </>
  )
}
