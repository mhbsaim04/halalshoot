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

/** Plays the muted full-bleed background video when visible and motion/data settings allow. */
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
      !video ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      saveData
    ) {
      video?.pause()
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          video.pause()
          return
        }

        void video.play().catch((error: unknown) => {
          if (error instanceof DOMException && error.name === "AbortError") {
            return
          }
        })
      },
      { threshold: 0.1 }
    )

    observer.observe(video)
    return () => {
      observer.disconnect()
      video.pause()
    }
  }, [enabled, src])

  if (!enabled || !src) return null

  return (
    <video
      aria-hidden="true"
      autoPlay
      className="hero-showreel absolute inset-0 size-full object-cover object-center"
      disablePictureInPicture
      loop
      muted
      playsInline
      poster={poster}
      preload="auto"
      ref={videoRef}
      src={src}
    />
  )
}
