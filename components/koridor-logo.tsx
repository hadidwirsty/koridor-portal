import Image from "next/image"

import { cn } from "@/lib/utils"

interface KoridorLogoProps {
  className?: string
  priority?: boolean
  variant?: "default" | "outline"
}

export function KoridorLogo({
  className = "size-8",
  priority = false,
  variant = "default",
}: KoridorLogoProps) {
  const isOutline = variant === "outline"

  return (
    <Image
      src={isOutline ? "/logo-outline.webp" : "/koridor-logo.webp"}
      alt=""
      width={isOutline ? 384 : 64}
      height={isOutline ? 215 : 64}
      aria-hidden="true"
      priority={priority}
      className={cn(
        "object-contain",
        isOutline ? "invert dark:invert-0" : "rounded-lg",
        className
      )}
    />
  )
}
