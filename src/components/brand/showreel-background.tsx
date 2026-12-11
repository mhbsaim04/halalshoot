"use client"

import { useEffect, useRef } from "react"

interface NavigatorWithConnection extends Navigator {
  connection?: {
    saveData?: boolean
  }
}

interface ShowreelBackgroundProps {
  enabled: boolean
  src?: string
  poster?: string
}

/** Loads an optional muted showreel only when visible and motion/data settings allow. */
export function ShowreelBackground({
  enabled,
  src,
  poster,
}: ShowreelBackgroundProps) {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = videoRef.current
    const saveData = (navigator as NavigatorWithConnection).connection?.saveData

    if (
      !enabled ||
      !src ||
      !poster ||
      !video ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      saveData
    ) {
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          video.pause()
          return
        }

        if (!video.hasAttribute("src")) {
          video.src = src
          video.load()
        }

        void video
          .play()
          .catch((error: unknown) =>
            console.error(
              "The optional showreel could not start playback.",
              error
            )
          )
      },
      { threshold: 0.1 }
    )

    observer.observe(video)
    return () => {
      observer.disconnect()
      video.pause()
    }
  }, [enabled, poster, src])

  if (!enabled || !src || !poster) return null

  return (
    <video
      aria-hidden="true"
      className="hero-showreel absolute inset-0 size-full object-cover"
      loop
      muted
      playsInline
      poster={poster}
      preload="none"
      ref={videoRef}
    />
  )
}
