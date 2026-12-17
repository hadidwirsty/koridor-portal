import * as React from "react"

import { Reveal } from "@/components/motion/reveal"
import { RevealHeading } from "@/components/motion/reveal-heading"
import { getSectionStep, type NavKey } from "@/components/nav/island-nav-config"
import { cn } from "@/lib/utils"

interface SectionHeaderProps {
  sectionKey: NavKey
  eyebrow: string
  headingId: string
  title: string
  description?: React.ReactNode
  belowHeading?: React.ReactNode
  headingClassName?: string
  className?: string
}

export function SectionHeader({
  sectionKey,
  eyebrow,
  headingId,
  title,
  description,
  belowHeading,
  headingClassName,
  className,
}: SectionHeaderProps) {
  const step = getSectionStep(sectionKey)

  const headerCore = (
    <>
      <div className="mb-2.5 flex items-center gap-2.5 font-mono text-xs text-muted-foreground sm:mb-3">
        <span className="font-semibold text-primary-ink">{step}</span>
        <span aria-hidden="true">/</span>
        <span>{eyebrow}</span>
      </div>
      <RevealHeading
        id={headingId}
        className={cn(
          "font-heading text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]",
          headingClassName
        )}
      >
        {title}
      </RevealHeading>
      {belowHeading}
    </>
  )

  if (!description) {
    return (
      <div data-section-step={step} className={cn("max-w-3xl", className)}>
        {headerCore}
      </div>
    )
  }

  return (
    <div
      data-section-step={step}
      className={cn(
        "grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-end lg:gap-6",
        className
      )}
    >
      <div className="lg:col-span-7">{headerCore}</div>
      <Reveal delay={0.08} className="lg:col-span-5">
        {description}
      </Reveal>
    </div>
  )
}
