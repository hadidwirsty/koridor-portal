let activeScrollRaf: number | null = null
let activeCleanup: (() => void) | null = null

function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
}

/** Mengembalikan `true` hanya untuk klik kiri biasa tanpa tombol modifier. */
export function isPlainLeftClick(event: {
  defaultPrevented: boolean
  button: number
  metaKey: boolean
  ctrlKey: boolean
  shiftKey: boolean
  altKey: boolean
}): boolean {
  return (
    !event.defaultPrevented &&
    event.button === 0 &&
    !event.metaKey &&
    !event.ctrlKey &&
    !event.shiftKey &&
    !event.altKey
  )
}

function focusTargetElement(el: HTMLElement) {
  const hadTabIndex = el.hasAttribute("tabindex")
  if (!hadTabIndex) {
    el.setAttribute("tabindex", "-1")
    el.addEventListener(
      "blur",
      () => {
        el.removeAttribute("tabindex")
      },
      { once: true }
    )
  }
  el.focus({ preventScroll: true })
}

/** Membatalkan animasi gulir programatik yang sedang berjalan. */
export function cancelSmoothScroll() {
  if (activeScrollRaf !== null) {
    window.cancelAnimationFrame(activeScrollRaf)
    activeScrollRaf = null
  }
  if (activeCleanup) {
    activeCleanup()
    activeCleanup = null
  }
}

/**
 * Menggulir halaman secara halus ke posisi Y dengan kurva `easeInOutCubic`.
 * Otomatis berhenti bila pengguna menggulir manual (wheel/touch/keyboard)
 * dan langsung melompat bila `prefers-reduced-motion` aktif.
 */
export function smoothScrollToY(
  targetY: number,
  options?: { durationMs?: number; onComplete?: () => void }
) {
  if (typeof window === "undefined") return

  cancelSmoothScroll()

  const maxScroll = Math.max(
    0,
    document.documentElement.scrollHeight - window.innerHeight
  )
  const clampedTarget = Math.min(Math.max(0, targetY), maxScroll)
  const startY = window.scrollY
  const distance = clampedTarget - startY

  if (Math.abs(distance) < 2 || prefersReducedMotion()) {
    window.scrollTo(0, clampedTarget)
    options?.onComplete?.()
    return
  }

  const duration =
    options?.durationMs ??
    Math.min(840, Math.max(460, 420 + Math.abs(distance) * 0.14))

  const onUserInterrupt = () => {
    cancelSmoothScroll()
  }

  const onKeyInterrupt = (event: KeyboardEvent) => {
    if (
      event.key === "ArrowUp" ||
      event.key === "ArrowDown" ||
      event.key === "PageUp" ||
      event.key === "PageDown" ||
      event.key === "Home" ||
      event.key === "End" ||
      event.key === " "
    ) {
      cancelSmoothScroll()
    }
  }

  window.addEventListener("wheel", onUserInterrupt, { passive: true })
  window.addEventListener("touchstart", onUserInterrupt, { passive: true })
  window.addEventListener("mousedown", onUserInterrupt, { passive: true })
  window.addEventListener("keydown", onKeyInterrupt)

  activeCleanup = () => {
    window.removeEventListener("wheel", onUserInterrupt)
    window.removeEventListener("touchstart", onUserInterrupt)
    window.removeEventListener("mousedown", onUserInterrupt)
    window.removeEventListener("keydown", onKeyInterrupt)
  }

  const startTime = performance.now()

  const step = (now: number) => {
    const elapsed = now - startTime
    const progress = Math.min(1, elapsed / duration)
    const eased = easeInOutCubic(progress)
    window.scrollTo(0, startY + distance * eased)

    if (progress < 1) {
      activeScrollRaf = window.requestAnimationFrame(step)
    } else {
      cancelSmoothScroll()
      options?.onComplete?.()
    }
  }

  activeScrollRaf = window.requestAnimationFrame(step)
}

/**
 * Menggulir halus ke elemen target berdasarkan hash (`#id`) dengan memperhitungkan
 * `scroll-margin-top` elemen dan memindahkan fokus ke target setelah gulir selesai.
 */
export function smoothScrollToHash(
  hash: string,
  options?: { focusTarget?: boolean }
): boolean {
  if (typeof window === "undefined" || !hash.startsWith("#")) return false
  const id = hash.slice(1)
  if (!id) return false

  const targetEl = document.getElementById(id)
  if (!targetEl) return false

  const shouldFocus = options?.focusTarget ?? true
  const onComplete = () => {
    if (shouldFocus) {
      focusTargetElement(targetEl)
    }
  }

  if (id === "hero") {
    smoothScrollToY(0, { onComplete })
    return true
  }

  const scrollMarginTop =
    Number.parseFloat(window.getComputedStyle(targetEl).scrollMarginTop) || 0
  const targetY =
    targetEl.getBoundingClientRect().top + window.scrollY - scrollMarginTop

  smoothScrollToY(targetY, { onComplete })
  return true
}

/**
 * Menggulir halus ke hash target sekaligus memperbarui URL tanpa memicu
 * `hashchange` sinkron sebelum gulir bergerak (mencegah `activeKey` berkedip balik).
 */
export function navigateToHash(
  hash: string,
  options?: { focusTarget?: boolean }
): boolean {
  const handled = smoothScrollToHash(hash, options)
  if (!handled) return false

  if (window.location.hash !== hash) {
    window.history.pushState(null, "", hash)
  }
  return true
}
