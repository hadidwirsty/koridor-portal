import type * as React from "react"

interface ModelViewerAttributes extends React.DetailedHTMLProps<
  React.HTMLAttributes<HTMLElement>,
  HTMLElement
> {
  src?: string
  poster?: string
  alt?: string
  "camera-controls"?: boolean
  "auto-rotate"?: boolean
  "auto-rotate-delay"?: number
  "rotation-per-second"?: string
  "disable-zoom"?: boolean
  "disable-pan"?: boolean
  "environment-image"?: string
  exposure?: string | number
  "shadow-intensity"?: string | number
  "camera-orbit"?: string
  "min-camera-orbit"?: string
  "max-camera-orbit"?: string
  "interaction-prompt"?: "auto" | "none"
  loading?: "auto" | "lazy" | "eager"
  reveal?: "auto" | "manual"
  "touch-action"?: "pan-y" | "pan-x" | "none"
}

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "model-viewer": ModelViewerAttributes
    }
  }
}
