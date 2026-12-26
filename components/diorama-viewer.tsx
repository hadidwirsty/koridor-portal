"use client"

import * as React from "react"
import Image from "next/image"
import { Pause, Play, Rotate3d } from "lucide-react"
import { useReducedMotion } from "motion/react"

import { Button } from "@/components/ui/button"

interface DioramaViewerProps {
  posterImage: string
  modelSrc: string | null
  alt: string
}

export function DioramaViewer({
  posterImage,
  modelSrc,
  alt,
}: DioramaViewerProps) {
  const containerRef = React.useRef<HTMLDivElement>(null)
  const shouldReduceMotion = useReducedMotion() ?? false
  const [isModelReady, setIsModelReady] = React.useState(false)
  const [isRotationPaused, setIsRotationPaused] = React.useState(false)

  React.useEffect(() => {
    if (!modelSrc || isModelReady) return
    let active = true

    const loadModel = () => {
      import("@google/model-viewer")
        .then(() => {
          if (active) setIsModelReady(true)
        })
        .catch(() => {
          // Fallback tetap menampilkan poster WebP
        })
    }

    const node = containerRef.current
    if (!node || typeof IntersectionObserver === "undefined") {
      loadModel()
      return () => {
        active = false
      }
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect()
          loadModel()
        }
      },
      { rootMargin: "300px" }
    )

    observer.observe(node)
    return () => {
      active = false
      observer.disconnect()
    }
  }, [modelSrc, isModelReady])

  return (
    <div
      ref={containerRef}
      className="relative mt-4 overflow-hidden rounded-xl border border-border/80 bg-zinc-950 px-3 py-3 sm:px-4 sm:py-3.5"
    >
      {/* Sorotan biru kobalt halus */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_58%,rgba(37,99,235,0.22),transparent_68%)]"
      />

      {/* Bingkai 4 sudut ala 3D Viewer */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-3 left-3 size-3 border-t border-l border-white/25"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-3 right-3 size-3 border-t border-r border-white/25"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-3 left-3 size-3 border-b border-l border-white/25"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-3 bottom-3 size-3 border-r border-b border-white/25"
      />

      {modelSrc && isModelReady ? (
        <div className="relative mx-auto aspect-3/2 w-full max-w-88 lg:max-w-92">
          <model-viewer
            src={modelSrc}
            poster={posterImage}
            alt={alt}
            camera-controls
            camera-orbit="44deg 57deg 78%"
            min-camera-orbit="auto 26deg auto"
            max-camera-orbit="auto 84deg auto"
            auto-rotate={!shouldReduceMotion && !isRotationPaused}
            auto-rotate-delay={1200}
            rotation-per-second="14deg"
            disable-zoom
            environment-image="neutral"
            exposure={0.9}
            shadow-intensity={1.35}
            loading="lazy"
            interaction-prompt="none"
            touch-action="pan-y"
            className="block size-full cursor-grab active:cursor-grabbing"
          />

          <div className="pointer-events-none absolute bottom-1 left-1 inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-zinc-950/95 px-2 py-1 font-mono text-[11px] text-zinc-200">
            <Rotate3d className="size-3.5 text-blue-400" aria-hidden="true" />
            <span>Geser 360°</span>
          </div>

          {!shouldReduceMotion && (
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setIsRotationPaused((prev) => !prev)}
              aria-pressed={isRotationPaused}
              aria-label={
                isRotationPaused
                  ? "Putar otomatis model 3D"
                  : "Jeda putar otomatis model 3D"
              }
              title={isRotationPaused ? "Putar otomatis" : "Jeda putar"}
              className="absolute right-1 bottom-1 min-h-11 gap-1.5 rounded-lg border-white/15 bg-zinc-950/95 px-3 font-mono text-[11px] text-zinc-100 hover:bg-zinc-900 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400 dark:bg-zinc-950/95 dark:hover:bg-zinc-900"
            >
              {isRotationPaused ? (
                <>
                  <Play className="size-3" aria-hidden="true" />
                  <span>Putar</span>
                </>
              ) : (
                <>
                  <Pause className="size-3" aria-hidden="true" />
                  <span>Jeda</span>
                </>
              )}
            </Button>
          )}
        </div>
      ) : (
        <div className="relative mx-auto aspect-3/2 w-full max-w-88 lg:max-w-92">
          <Image
            src={posterImage}
            alt={alt}
            width={960}
            height={640}
            sizes="(min-width: 1024px) 360px, 90vw"
            className="size-full object-contain drop-shadow-[0_14px_24px_rgba(0,0,0,0.45)]"
          />
        </div>
      )}
    </div>
  )
}
