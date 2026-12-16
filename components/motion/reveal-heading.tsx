"use client"

import { motion, useReducedMotion } from "motion/react"

import {
  MOTION_DURATION,
  REVEAL_EASE,
  REVEAL_TEXT_VIEWPORT,
} from "@/components/motion/motion-config"

interface RevealHeadingProps {
  id?: string
  as?: "h1" | "h2" | "h3"
  mode?: "inView" | "immediate"
  className?: string
  children: string
}

const WORD_VARIANTS = {
  hidden: { y: "100%", opacity: 0 },
  visible: { y: 0, opacity: 1 },
} as const

export function RevealHeading({
  id,
  as = "h2",
  mode = "inView",
  className,
  children,
}: RevealHeadingProps) {
  const shouldReduceMotion = useReducedMotion()
  const words = children.split(" ")
  const HeadingTag = as

  if (shouldReduceMotion) {
    return (
      <HeadingTag id={id} className={className}>
        {children}
      </HeadingTag>
    )
  }

  const triggerProps =
    mode === "immediate"
      ? { animate: "visible" as const }
      : {
          whileInView: "visible" as const,
          viewport: REVEAL_TEXT_VIEWPORT,
        }

  return (
    <HeadingTag id={id} className={className} aria-label={children}>
      <motion.span
        aria-hidden="true"
        className="inline"
        initial="hidden"
        {...triggerProps}
        transition={{ staggerChildren: 0.045 }}
      >
        {words.map((word, index) => (
          <span
            key={`${index}-${word}`}
            className="inline-block overflow-hidden align-bottom"
          >
            <motion.span
              className="inline-block"
              variants={WORD_VARIANTS}
              transition={{
                duration: MOTION_DURATION.medium,
                ease: REVEAL_EASE,
              }}
            >
              {word}
              {index < words.length - 1 ? "\u00A0" : ""}
            </motion.span>
          </span>
        ))}
      </motion.span>
    </HeadingTag>
  )
}
