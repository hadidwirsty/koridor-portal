import Image from "next/image"

import { cn } from "@/lib/utils"

interface KoridorLogoProps {
  className?: string
  priority?: boolean
  tone?: "auto" | "light"
}

export function KoridorLogo({
  className = "h-7 w-auto",
  priority = false,
  tone = "auto",
}: KoridorLogoProps) {
  return (
    <Image
      src="/logo-outline.webp"
      alt=""
      width={384}
      height={215}
      aria-hidden="true"
      priority={priority}
      className={cn(
        "object-contain",
        tone === "light" ? "" : "invert dark:invert-0",
        className
      )}
    />
  )
}
