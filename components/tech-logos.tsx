import Image from "next/image"

import { cn } from "@/lib/utils"

export interface TechLogoItem {
  readonly id: string
  readonly name: string
  readonly href: string
  readonly displayLabel?: string
  readonly iconSrc: string
  readonly width: number
  readonly height: number
  readonly iconClassName: string
  readonly themeClassName?: string
}

/**
 * Daftar aset SVG resmi di `public/icons/` untuk teknologi utama yang dipakai Koridor.
 */
export const TECH_LOGOS: readonly TechLogoItem[] = [
  {
    id: "go",
    name: "Golang",
    href: "https://go.dev/",
    displayLabel: "Golang",
    iconSrc: "/icons/go.svg",
    width: 207,
    height: 78,
    iconClassName: "h-3.5 w-auto shrink-0 sm:h-4",
    themeClassName: "invert dark:invert-0",
  },
  {
    id: "gin",
    name: "Gin",
    href: "https://gin-gonic.com/",
    displayLabel: "Gin",
    iconSrc: "/icons/gin.svg",
    width: 24,
    height: 24,
    iconClassName: "size-6 shrink-0",
  },
  {
    id: "postgresql",
    name: "PostgreSQL",
    href: "https://www.postgresql.org/",
    displayLabel: "PostgreSQL",
    iconSrc: "/icons/postgresql.svg",
    width: 24,
    height: 25,
    iconClassName: "size-6 shrink-0",
  },
  {
    id: "mqtt",
    name: "MQTT",
    href: "https://mqtt.org/",
    displayLabel: "MQTT",
    iconSrc: "/icons/mqtt.svg",
    width: 24,
    height: 24,
    iconClassName: "size-5 shrink-0",
    themeClassName: "dark:brightness-150",
  },
  {
    id: "mosquitto",
    name: "Eclipse Mosquitto",
    href: "https://mosquitto.org/",
    displayLabel: "Mosquitto",
    iconSrc: "/icons/eclipse-mosquitto.svg",
    width: 24,
    height: 24,
    iconClassName: "size-6 shrink-0",
    themeClassName: "dark:brightness-135",
  },
  {
    id: "rabbitmq",
    name: "RabbitMQ",
    href: "https://www.rabbitmq.com/",
    displayLabel: "RabbitMQ",
    iconSrc: "/icons/rabbitmq.svg",
    width: 24,
    height: 24,
    iconClassName: "size-5 shrink-0",
  },
  {
    id: "docker",
    name: "Docker Compose",
    href: "https://www.docker.com/",
    displayLabel: "Docker",
    iconSrc: "/icons/docker-legacy.svg",
    width: 24,
    height: 24,
    iconClassName: "size-6 shrink-0",
  },
  {
    id: "react",
    name: "React 19",
    href: "https://react.dev/",
    displayLabel: "React",
    iconSrc: "/icons/react.svg",
    width: 26,
    height: 24,
    iconClassName: "size-6 shrink-0",
  },
  {
    id: "nextjs",
    name: "Next.js",
    href: "https://nextjs.org/",
    displayLabel: "Next.js",
    iconSrc: "/icons/nextjs.svg",
    width: 24,
    height: 24,
    iconClassName: "size-[22px] shrink-0",
    themeClassName: "dark:drop-shadow-[0_0_1px_rgba(255,255,255,0.45)]",
  },
  {
    id: "typescript",
    name: "TypeScript",
    href: "https://www.typescriptlang.org/",
    displayLabel: "TypeScript",
    iconSrc: "/icons/typescript.svg",
    width: 24,
    height: 24,
    iconClassName: "size-5 shrink-0 rounded-[3px]",
  },
  {
    id: "tailwindcss",
    name: "Tailwind CSS v4",
    href: "https://tailwindcss.com/",
    displayLabel: "Tailwind CSS",
    iconSrc: "/icons/tailwind-css.svg",
    width: 28,
    height: 17,
    iconClassName: "h-4.5 w-auto shrink-0 sm:h-5",
  },
  {
    id: "wcag",
    name: "W3C WCAG 2.2",
    href: "https://www.w3.org/WAI/standards-guidelines/wcag/",
    displayLabel: "WCAG 2.2",
    iconSrc: "/icons/wcag.svg",
    width: 24,
    height: 24,
    iconClassName: "size-6 shrink-0",
    themeClassName: "dark:brightness-135",
  },
] as const

/** Merender tautan logo teknologi dari `public/icons/` yang mengarah ke situs resminya. */
export function TechLogoLockup({ item }: { item: TechLogoItem }) {
  return (
    <a
      href={item.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Buka situs resmi ${item.name} di tab baru`}
      title={item.name}
      className="group/slot inline-flex min-h-11 max-w-full items-center justify-center gap-1.5 rounded-lg px-2 py-1 select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:gap-2.5 sm:px-2.5"
    >
      <Image
        src={item.iconSrc}
        alt=""
        width={item.width}
        height={item.height}
        aria-hidden="true"
        unoptimized
        className={cn(
          "object-contain opacity-80 grayscale transition-[filter,opacity] duration-300 group-hover/slot:opacity-100 group-hover/slot:grayscale-0 group-focus-visible/slot:opacity-100 group-focus-visible/slot:grayscale-0",
          item.iconClassName,
          item.themeClassName
        )}
      />
      {item.displayLabel && (
        <span className="text-[13px] font-semibold tracking-tight whitespace-nowrap text-zinc-600 transition-colors duration-300 group-hover/slot:text-foreground group-focus-visible/slot:text-foreground sm:text-[15px] dark:text-zinc-400">
          {item.displayLabel}
        </span>
      )}
    </a>
  )
}
