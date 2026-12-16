"use client"

import { motion, useReducedMotion } from "motion/react"

import {
  REVEAL_EASE,
  REVEAL_TEXT_VIEWPORT,
} from "@/components/motion/motion-config"

interface RevealHeadingProps {
  id?: string
  className?: string
  children: string
}

const WORD_VARIANTS = {
  hidden: { y: "100%", opacity: 0 },
  visible: { y: 0, opacity: 1 },
} as const

export function RevealHeading({ id, className, children }: RevealHeadingProps) {
  const shouldReduceMotion = useReducedMotion()
  const words = children.split(" ")

  if (shouldReduceMotion) {
    return (
      <h2 id={id} className={className}>
        {children}
      </h2>
    )
  }

  return (
    <h2 id={id} className={className} aria-label={children}>
      <motion.span
        aria-hidden="true"
        className="inline"
        initial="hidden"
        whileInView="visible"
        viewport={REVEAL_TEXT_VIEWPORT}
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
              transition={{ duration: 0.5, ease: REVEAL_EASE }}
            >
              {word}
              {index < words.length - 1 ? "\u00A0" : ""}
            </motion.span>
          </span>
        ))}
      </motion.span>
    </h2>
  )
}
