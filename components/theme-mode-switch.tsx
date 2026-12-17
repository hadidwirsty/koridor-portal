"use client"

import * as React from "react"
import { Monitor, Moon, Sun } from "lucide-react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { useTheme } from "next-themes"

import { cn } from "@/lib/utils"

const OPTIONS = [
  { value: "light", label: "Terang", icon: Sun },
  { value: "dark", label: "Gelap", icon: Moon },
  { value: "system", label: "Ikuti perangkat", icon: Monitor },
] as const

type ThemeValue = (typeof OPTIONS)[number]["value"]

const emptySubscribe = () => () => {}

interface ThemeModeSwitchProps {
  /** `overlay` dipakai di atas latar gelap; `default` mengikuti token tema. */
  variant?: "overlay" | "default"
  /** `header` membuka kapsul ke bawah di layar sempit dan ke kiri mulai `md:`; `inline` selalu membuka ke kiri. */
  placement?: "header" | "inline"
  className?: string
}

export function ThemeModeSwitch({
  variant = "default",
  placement = "inline",
  className,
}: ThemeModeSwitchProps) {
  const { theme, setTheme } = useTheme()
  const mounted = React.useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  )
  const shouldReduceMotion = useReducedMotion() ?? false
  const [isOpen, setIsOpen] = React.useState(false)

  const optionsId = React.useId()
  const pillId = React.useId()
  const containerRef = React.useRef<HTMLDivElement>(null)
  const triggerRef = React.useRef<HTMLButtonElement>(null)
  const optionRefs = React.useRef<Array<HTMLButtonElement | null>>([])
  const closeTimeoutRef = React.useRef<ReturnType<typeof setTimeout> | null>(
    null
  )

  const activeValue: ThemeValue = mounted
    ? ((OPTIONS.find((item) => item.value === theme)?.value ??
        "system") as ThemeValue)
    : "system"
  const activeOption =
    OPTIONS.find((item) => item.value === activeValue) ?? OPTIONS[2]
  const ActiveIcon = activeOption.icon

  const clearCloseTimeout = React.useCallback(() => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current)
      closeTimeoutRef.current = null
    }
  }, [])

  const close = React.useCallback(
    (restoreFocus: boolean) => {
      clearCloseTimeout()
      if (
        restoreFocus &&
        containerRef.current?.contains(document.activeElement)
      ) {
        triggerRef.current?.focus({ preventScroll: true })
      }
      setIsOpen(false)
    },
    [clearCloseTimeout]
  )

  React.useEffect(() => clearCloseTimeout, [clearCloseTimeout])

  React.useEffect(() => {
    if (!isOpen) return

    const handlePointerDown = (event: PointerEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        close(false)
      }
    }

    const handleDocumentKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !event.defaultPrevented) {
        close(true)
      }
    }

    document.addEventListener("pointerdown", handlePointerDown)
    document.addEventListener("keydown", handleDocumentKeyDown)
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown)
      document.removeEventListener("keydown", handleDocumentKeyDown)
    }
  }, [close, isOpen])

  function handleSelect(selected: ThemeValue) {
    if (selected === activeValue) {
      close(true)
      return
    }
    clearCloseTimeout()
    setTheme(selected)
    // Jeda 260ms agar animasi pill aktif meluncur sebelum kapsul menutup
    closeTimeoutRef.current = setTimeout(() => close(true), 260)
  }

  function handleToggle() {
    clearCloseTimeout()
    setIsOpen((prev) => !prev)
  }

  function handleContainerKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Escape" && isOpen) {
      event.preventDefault()
      event.stopPropagation()
      close(true)
    }
  }

  function handleOptionKeyDown(
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) {
    let next: number | null = null
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      next = (index + 1) % OPTIONS.length
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      next = (index - 1 + OPTIONS.length) % OPTIONS.length
    }
    if (next === null) return
    event.preventDefault()
    optionRefs.current[next]?.focus()
  }

  const isOverlay = variant === "overlay"
  const popoverPositionClass =
    placement === "header"
      ? "top-full right-0 mt-1.5 origin-top-right md:top-1/2 md:right-full md:mt-0 md:mr-2 md:-translate-y-1/2 md:origin-right"
      : "top-1/2 right-full mr-2 -translate-y-1/2 origin-right"

  return (
    <div
      ref={containerRef}
      onKeyDown={handleContainerKeyDown}
      className={cn("relative flex items-center", className)}
    >
      {/* Tombol pemicu lingkaran tunggal */}
      <motion.button
        ref={triggerRef}
        type="button"
        onClick={handleToggle}
        animate={shouldReduceMotion ? undefined : { scale: isOpen ? 1.05 : 1 }}
        whileTap={shouldReduceMotion ? undefined : { scale: 0.92 }}
        transition={
          shouldReduceMotion
            ? undefined
            : { type: "spring", stiffness: 500, damping: 30 }
        }
        aria-controls={isOpen ? optionsId : undefined}
        aria-expanded={isOpen}
        aria-label={`Pilih tema tampilan (saat ini: ${activeOption.label})`}
        title={`Tema: ${activeOption.label}`}
        className={cn(
          "group grid size-11 place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2",
          isOverlay
            ? "focus-visible:outline-blue-400"
            : "focus-visible:outline-ring"
        )}
      >
        <span
          className={cn(
            "grid size-9 place-items-center rounded-full border transition-[background-color,border-color,color,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none",
            isOpen
              ? isOverlay
                ? "border-white bg-white text-zinc-950 shadow-md"
                : "border-foreground bg-foreground text-background shadow-md"
              : isOverlay
                ? "border-white/20 bg-zinc-950/70 text-zinc-100 backdrop-blur group-hover:border-white/45 group-hover:bg-zinc-900"
                : "border-border bg-card/85 text-foreground backdrop-blur group-hover:border-foreground/40 group-hover:bg-muted"
          )}
        >
          <ActiveIcon
            aria-hidden="true"
            className="size-4 motion-safe:transition-transform motion-safe:duration-300"
          />
        </span>
      </motion.button>

      {/* Kapsul pilihan 3 tema saat tombol diklik */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id={optionsId}
            initial={
              shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.92 }
            }
            animate={
              shouldReduceMotion
                ? { opacity: 1, transition: { duration: 0.1 } }
                : {
                    opacity: 1,
                    scale: 1,
                    transition: {
                      type: "spring",
                      stiffness: 420,
                      damping: 32,
                      mass: 0.8,
                    },
                  }
            }
            exit={
              shouldReduceMotion
                ? { opacity: 0, transition: { duration: 0.1 } }
                : {
                    opacity: 0,
                    scale: 0.92,
                    transition: {
                      duration: 0.15,
                      ease: [0.4, 0, 1, 1],
                    },
                  }
            }
            className={cn("absolute z-50", popoverPositionClass)}
          >
            <div
              role="radiogroup"
              aria-label="Opsi tema tampilan"
              className={cn(
                "relative flex items-center gap-1 rounded-full border p-1 shadow-xl backdrop-blur-md",
                isOverlay
                  ? "border-white/20 bg-zinc-950/92"
                  : "border-border bg-card/95"
              )}
            >
              {OPTIONS.map((option, index) => {
                const isActive = activeValue === option.value
                const Icon = option.icon
                return (
                  <button
                    key={option.value}
                    ref={(el) => {
                      optionRefs.current[index] = el
                    }}
                    type="button"
                    role="radio"
                    aria-checked={isActive}
                    aria-label={option.label}
                    title={option.label}
                    onClick={() => handleSelect(option.value)}
                    onKeyDown={(event) => handleOptionKeyDown(event, index)}
                    className={cn(
                      "relative z-10 inline-flex size-9 items-center justify-center rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 any-pointer-coarse:size-11",
                      isOverlay
                        ? "focus-visible:outline-blue-400"
                        : "focus-visible:outline-ring",
                      isActive
                        ? "text-primary-foreground"
                        : isOverlay
                          ? "text-zinc-300 hover:text-white"
                          : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId={`activeThemePill-${pillId}`}
                        aria-hidden="true"
                        className="absolute inset-0 rounded-full bg-primary shadow-xs"
                        transition={
                          shouldReduceMotion
                            ? { duration: 0 }
                            : {
                                type: "spring",
                                stiffness: 500,
                                damping: 34,
                              }
                        }
                      />
                    )}
                    <Icon className="relative z-20 size-4" aria-hidden="true" />
                  </button>
                )
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
