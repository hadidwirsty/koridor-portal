"use client"

import * as React from "react"
import { motion, useInView, useReducedMotion } from "motion/react"

import {
  MOTION_DURATION,
  REVEAL_BLUEPRINT_VIEWPORT,
  REVEAL_EASE,
} from "@/components/motion/motion-config"

const DRAW_EASE = REVEAL_EASE

interface BlueprintWheelProps {
  cx: number
  cy: number
  delay: number
  animateNow: boolean
  reduceMotion: boolean
}

function BlueprintWheel({
  cx,
  cy,
  delay,
  animateNow,
  reduceMotion,
}: BlueprintWheelProps) {
  const initialState = reduceMotion
    ? { pathLength: 1, opacity: 1 }
    : { pathLength: 0, opacity: 0 }
  const targetState =
    animateNow || reduceMotion
      ? { pathLength: 1, opacity: 1 }
      : { pathLength: 0, opacity: 0 }

  const isActive = animateNow || reduceMotion
  const wheelTransition = (duration: number, stepDelay: number) =>
    isActive
      ? { duration, delay: delay + stepDelay, ease: DRAW_EASE }
      : { duration: 0 }

  return (
    <g>
      <motion.circle
        cx={cx}
        cy={cy}
        r={34}
        stroke="currentColor"
        strokeWidth={1.35}
        fill="var(--background)"
        initial={initialState}
        animate={targetState}
        transition={wheelTransition(0.75, 0)}
      />
      <motion.circle
        cx={cx}
        cy={cy}
        r={26.5}
        stroke="currentColor"
        strokeOpacity={0.55}
        strokeWidth={0.95}
        initial={initialState}
        animate={targetState}
        transition={wheelTransition(0.7, 0.08)}
      />
      <motion.circle
        cx={cx}
        cy={cy}
        r={19}
        stroke="currentColor"
        strokeOpacity={0.85}
        strokeWidth={1.15}
        initial={initialState}
        animate={targetState}
        transition={wheelTransition(0.65, 0.14)}
      />
      <motion.circle
        cx={cx}
        cy={cy}
        r={12.5}
        stroke="currentColor"
        strokeOpacity={0.45}
        strokeWidth={0.85}
        initial={initialState}
        animate={targetState}
        transition={wheelTransition(0.6, 0.18)}
      />
      <motion.circle
        cx={cx}
        cy={cy}
        r={5}
        stroke="currentColor"
        strokeWidth={1.1}
        initial={initialState}
        animate={targetState}
        transition={wheelTransition(0.5, 0.22)}
      />
      {/* Hub lug details */}
      {Array.from({ length: 8 }, (_, idx) => {
        const angle = (idx * Math.PI) / 4
        const lx = cx + Math.cos(angle) * 15.5
        const ly = cy + Math.sin(angle) * 15.5
        return (
          <motion.circle
            key={idx}
            cx={lx}
            cy={ly}
            r={1.1}
            fill="currentColor"
            fillOpacity={0.65}
            initial={{ opacity: reduceMotion ? 1 : 0 }}
            animate={{ opacity: isActive ? 1 : 0 }}
            transition={
              isActive
                ? { duration: 0.35, delay: delay + 0.28 }
                : { duration: 0 }
            }
          />
        )
      })}
    </g>
  )
}

/**
 * Architectural side-elevation CAD wireframe of Koridor Halte shelter:
 * accessible entry ramp, 3 turnstiles, cantilevered canopy with platform screen doors,
 * and right-side accessible glass elevator tower.
 */
export function HalteBlueprintSvg() {
  const ref = React.useRef<HTMLDivElement>(null)
  const reduceMotion = Boolean(useReducedMotion())
  const isInView = useInView(ref, REVEAL_BLUEPRINT_VIEWPORT)
  const active = isInView || reduceMotion

  const strokeDraw = (
    delay: number,
    duration: number = MOTION_DURATION.slow
  ) => ({
    initial: reduceMotion
      ? { pathLength: 1, opacity: 1 }
      : { pathLength: 0, opacity: 0 },
    animate: active
      ? { pathLength: 1, opacity: 1 }
      : { pathLength: 0, opacity: 0 },
    transition: active ? { duration, delay, ease: DRAW_EASE } : { duration: 0 },
  })

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="mx-auto w-full max-w-7xl px-4 select-none sm:px-6 lg:px-8"
    >
      <svg
        viewBox="0 0 1120 194"
        fill="none"
        focusable="false"
        className="h-auto w-full text-foreground/40 transition-colors duration-300"
      >
        {/* Ground datum & platform edge */}
        <motion.path
          d="M16 178 H1104"
          stroke="currentColor"
          strokeOpacity={0.35}
          strokeWidth={1}
          {...strokeDraw(0, 0.7)}
        />
        <motion.path
          d="M64 178 L256 158 H1042 V178"
          stroke="currentColor"
          strokeWidth={1.35}
          {...strokeDraw(0.06, 0.85)}
        />

        {/* Accessible ramp double handrails + stanchions (left) */}
        <motion.path
          d="M68 159 L256 139 M68 168 L256 148 M72 177 V158 M116 172 V153 M162 167 V148 M208 162 V143 M254 158 V138"
          stroke="currentColor"
          strokeOpacity={0.8}
          strokeWidth={1.1}
          strokeLinecap="round"
          {...strokeDraw(0.18, 0.85)}
        />

        {/* 3 Automated turnstile gates */}
        <motion.path
          d="M282 158 V126 Q282 121 287 121 H297 Q302 121 302 126 V158 M312 158 V126 Q312 121 317 121 H327 Q332 121 332 126 V158 M342 158 V126 Q342 121 347 121 H357 Q362 121 362 126 V158"
          stroke="currentColor"
          strokeOpacity={0.85}
          strokeWidth={1.1}
          {...strokeDraw(0.24, 0.8)}
        />
        <motion.path
          d="M302 135 H312 M332 135 H342"
          stroke="var(--primary)"
          strokeOpacity={0.9}
          strokeWidth={1.4}
          {...strokeDraw(0.45, 0.5)}
        />

        {/* Main cantilevered canopy truss + skylight framing */}
        <motion.path
          d="M244 46 H916 V57 H244 Z M260 57 L278 46 M374 46 V57 M488 46 V57 M602 46 V57 M716 46 V57 M830 46 V57"
          stroke="currentColor"
          strokeWidth={1.35}
          {...strokeDraw(0.12, 0.9)}
        />
        <motion.path
          d="M374 57 V158 M510 57 V158 M646 57 V158 M782 57 V158 M916 57 V158"
          stroke="currentColor"
          strokeWidth={1.25}
          {...strokeDraw(0.22, 0.8)}
        />

        {/* 4 Platform Screen Door (PSD) bays + transom */}
        <motion.path
          d="M374 71 H916 M388 158 V78 H496 V158 M442 78 V158 M524 158 V78 H632 V158 M578 78 V158 M660 158 V78 H768 V158 M714 78 V158 M796 158 V78 H904 V158 M850 78 V158"
          stroke="currentColor"
          strokeOpacity={0.75}
          strokeWidth={1}
          {...strokeDraw(0.32, 0.95)}
        />

        {/* Station bench & wheelchair bay outline inside shelter */}
        <motion.path
          d="M538 144 H618 M546 144 V158 M610 144 V158 M414 148 H470"
          stroke="currentColor"
          strokeOpacity={0.45}
          strokeWidth={1}
          {...strokeDraw(0.42, 0.6)}
        />

        {/* Accessible tactile platform guideway (Koridor blue accent) */}
        <motion.path
          d="M84 175 L256 155.5 H906"
          stroke="var(--primary)"
          strokeOpacity={0.85}
          strokeWidth={1.75}
          strokeLinecap="round"
          {...strokeDraw(0.48, 0.9)}
        />

        {/* Right glass elevator tower */}
        <motion.path
          d="M916 14 H1038 V178 H916 M916 26 H1038 M930 26 V158 M1024 26 V158 M930 104 H1024"
          stroke="currentColor"
          strokeWidth={1.35}
          {...strokeDraw(0.16, 0.95)}
        />
        {/* Elevator cab & hoist cables */}
        <motion.path
          d="M973 26 V70 M981 26 V70 M940 70 H1014 V144 H940 Z M977 70 V144"
          stroke="currentColor"
          strokeOpacity={0.75}
          strokeWidth={1}
          {...strokeDraw(0.4, 0.8)}
        />
        {/* Elevator access doorway at ground deck */}
        <motion.path
          d="M950 178 V116 H1004 V178"
          stroke="currentColor"
          strokeOpacity={0.65}
          strokeWidth={1}
          {...strokeDraw(0.44, 0.7)}
        />

        {/* Halte signage plaque marker */}
        <motion.g
          initial={{ opacity: reduceMotion ? 1 : 0 }}
          animate={{ opacity: active ? 1 : 0 }}
          transition={active ? { duration: 0.5, delay: 0.65 } : { duration: 0 }}
          className="text-foreground"
        >
          <rect
            x={252}
            y={64}
            width={110}
            height={20}
            rx={4}
            stroke="currentColor"
            strokeOpacity={0.35}
            strokeWidth={1}
            fill="var(--background)"
          />
          <circle cx={264} cy={74} r={3} fill="var(--primary)" />
          <text
            x={273}
            y={77.5}
            fill="currentColor"
            fillOpacity={0.78}
            fontSize={8.5}
            fontWeight={600}
            fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
            letterSpacing="0.08em"
          >
            HALTE · AKSES
          </text>
        </motion.g>
      </svg>
    </div>
  )
}

/**
 * Architectural CAD side-elevation wireframe of an articulated BRT corridor bus
 * (Koridor Armada) with integrated KORIDOR livery.
 */
export function ArmadaBlueprintSvg() {
  const ref = React.useRef<HTMLDivElement>(null)
  const reduceMotion = Boolean(useReducedMotion())
  const isInView = useInView(ref, REVEAL_BLUEPRINT_VIEWPORT)
  const active = isInView || reduceMotion

  const strokeDraw = (delay: number, duration = 1.0) => ({
    initial: reduceMotion
      ? { pathLength: 1, opacity: 1 }
      : { pathLength: 0, opacity: 0 },
    animate: active
      ? { pathLength: 1, opacity: 1 }
      : { pathLength: 0, opacity: 0 },
    transition: active ? { duration, delay, ease: DRAW_EASE } : { duration: 0 },
  })

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="group/bus mx-auto w-full max-w-282.5 select-none"
    >
      <svg
        viewBox="0 0 1120 286"
        fill="none"
        focusable="false"
        className="h-auto w-full text-foreground/85 transition-opacity duration-300"
      >
        {/* Corridor road datum */}
        <motion.path
          d="M20 266 H1100"
          stroke="currentColor"
          strokeOpacity={0.28}
          strokeWidth={1}
          {...strokeDraw(0, 0.8)}
        />

        {/* Main articulated coach silhouette: rear coach + front coach */}
        <motion.path
          d="M54 224 V92 C54 78 64 68 78 68 H394 V232 H244 A44 44 0 0 0 156 232 H78 C64 232 54 229 54 224 Z"
          stroke="currentColor"
          strokeWidth={1.4}
          strokeLinejoin="round"
          {...strokeDraw(0.05, 1.05)}
        />
        <motion.path
          d="M458 68 H996 C1028 68 1044 82 1049 112 L1056 172 C1058 192 1057 216 1052 227 C1048 232 1038 232 1022 232 H972 A44 44 0 0 0 884 232 H604 A44 44 0 0 0 516 232 H458 Z"
          stroke="currentColor"
          strokeWidth={1.45}
          strokeLinejoin="round"
          {...strokeDraw(0.08, 1.15)}
        />

        {/* Roof HVAC shrouds & aerodynamic forehead (echoing miniature-armada) */}
        <motion.path
          d="M96 68 L110 50 H334 L348 68 M152 50 V44 H196 V50 M272 50 V44 H316 V50 M492 68 L510 47 H988 C1012 47 1029 55 1037 72 M568 47 V41 H698 V47 M764 47 V41 H888 V47"
          stroke="currentColor"
          strokeOpacity={0.8}
          strokeWidth={1.15}
          strokeLinejoin="round"
          {...strokeDraw(0.18, 0.9)}
        />

        {/* Center accordion articulation joint + bellows pleats */}
        <motion.path
          d="M394 64 H458 M394 234 H458 M401 66 V232 M408 66 V232 M415 66 V232 M422 66 V232 M429 66 V232 M436 66 V232 M443 66 V232 M450 66 V232"
          stroke="currentColor"
          strokeOpacity={0.75}
          strokeWidth={1}
          {...strokeDraw(0.26, 0.85)}
        />

        {/* Rear coach windows + signature angled rear pillar */}
        <motion.path
          d="M72 82 H188 V148 H108 L72 118 Z M198 82 H290 V148 H198 Z M300 82 H380 V148 H300 Z"
          stroke="currentColor"
          strokeOpacity={0.85}
          strokeWidth={1.15}
          strokeLinejoin="round"
          {...strokeDraw(0.3, 0.9)}
        />

        {/* Front coach panoramic windows + sloped driver windshield + cab window */}
        <motion.path
          d="M474 82 H578 V148 H474 Z M588 82 H692 V148 H588 Z M702 82 H806 V148 H702 Z M816 82 H914 V148 H816 Z M924 82 H982 L992 148 H924 Z M1002 82 H1038 C1044 102 1049 128 1051 152 H1002 Z"
          stroke="currentColor"
          strokeOpacity={0.85}
          strokeWidth={1.15}
          strokeLinejoin="round"
          {...strokeDraw(0.32, 0.95)}
        />

        {/* Cab door frame (clear of front wheel arch) + mirror assembly */}
        <motion.path
          d="M874 152 V226 M984 152 L994 224 M946 168 H966 M1038 92 L1072 86 L1082 94 V134 L1072 138 L1046 116"
          stroke="currentColor"
          strokeOpacity={0.75}
          strokeWidth={1.05}
          strokeLinejoin="round"
          {...strokeDraw(0.38, 0.8)}
        />

        {/* Front grille vents, bumper seam, headlight housing, & rear bumper */}
        <motion.path
          d="M1018 186 H1054 V200 H1022 Z M1024 214 H1054 M54 186 H70 V204 H54 M66 159 H386 M466 159 H994"
          stroke="currentColor"
          strokeOpacity={0.5}
          strokeWidth={1}
          {...strokeDraw(0.42, 0.75)}
        />

        {/* Koridor signature blue waist livery & front route beacon */}
        <motion.path
          d="M66 155 H386 M466 155 H994 M1008 74 H1036"
          stroke="var(--primary)"
          strokeWidth={2}
          strokeLinecap="round"
          {...strokeDraw(0.5, 0.85)}
        />

        {/* Chassis wheel arch fender flares */}
        <motion.path
          d="M150 232 A50 50 0 0 1 250 232 M510 232 A50 50 0 0 1 610 232 M878 232 A50 50 0 0 1 978 232"
          stroke="currentColor"
          strokeOpacity={0.45}
          strokeWidth={1}
          {...strokeDraw(0.28, 0.8)}
        />

        {/* 3 Multi-ring CAD wheels matching miniature-armada axle layout */}
        <BlueprintWheel
          cx={200}
          cy={232}
          delay={0.34}
          animateNow={active}
          reduceMotion={reduceMotion}
        />
        <BlueprintWheel
          cx={560}
          cy={232}
          delay={0.42}
          animateNow={active}
          reduceMotion={reduceMotion}
        />
        <BlueprintWheel
          cx={928}
          cy={232}
          delay={0.5}
          animateNow={active}
          reduceMotion={reduceMotion}
        />

        {/* Integrated KORIDOR side-panel livery inside front coach bay */}
        <motion.g
          initial={reduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 4 }}
          animate={active ? { opacity: 1, y: 0 } : { opacity: 0, y: 4 }}
          transition={
            active
              ? {
                  duration: MOTION_DURATION.medium,
                  delay: 0.55,
                  ease: DRAW_EASE,
                }
              : { duration: 0 }
          }
        >
          <g transform="translate(628, 171)">
            <image
              href="/logo-outline.webp"
              x={0}
              y={-10}
              width={60}
              height={60}
              preserveAspectRatio="xMidYMid meet"
              className="invert dark:invert-0"
            />
            <text
              x={70}
              y={28}
              fill="currentColor"
              fontSize={24}
              fontWeight={700}
              letterSpacing="0.14em"
              fontFamily="var(--font-sans), ui-sans-serif, system-ui, sans-serif"
            >
              KORIDOR
            </text>
          </g>
        </motion.g>
      </svg>
    </div>
  )
}
