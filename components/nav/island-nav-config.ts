import {
  BusFront,
  LayoutDashboard,
  Mail,
  Network,
  Radar,
  Route,
} from "lucide-react"
import type { Transition } from "motion/react"

export const SMOOTH_SPRING: Transition = {
  type: "spring",
  stiffness: 360,
  damping: 34,
  mass: 0.75,
}

export const REDUCED_TRANSITION: Transition = {
  duration: 0,
}

export const CONTENT_FADE: Transition = { duration: 0.16, ease: "easeOut" }

export const TAP_FEEDBACK =
  "motion-safe:transition-[background-color,color,scale] motion-safe:duration-150 motion-safe:active:scale-[0.97]"

export const NAV_ITEMS = [
  { key: "hero", step: "00", href: "#hero", label: "Beranda", icon: BusFront },
  {
    key: "aplikasi",
    step: "01",
    href: "#aplikasi",
    label: "Aplikasi",
    icon: LayoutDashboard,
  },
  {
    key: "simulasi",
    step: "02",
    href: "#simulasi",
    label: "Simulasi",
    icon: Radar,
  },
  { key: "alur", step: "03", href: "#alur", label: "Alur", icon: Route },
  {
    key: "arsitektur",
    step: "04",
    href: "#arsitektur",
    label: "Arsitektur",
    icon: Network,
  },
  {
    key: "kontak",
    step: "05",
    href: "#kontak",
    label: "Kontak",
    icon: Mail,
  },
] as const

export type NavItem = (typeof NAV_ITEMS)[number]
export type NavKey = NavItem["key"]

export function getSectionStep(key: NavKey): string {
  return NAV_ITEMS.find((item) => item.key === key)?.step ?? "00"
}
