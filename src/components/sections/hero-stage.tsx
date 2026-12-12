"use client"

import { Camera } from "lucide-react"
import Image from "next/image"
import { useEffect, useRef, type PointerEvent, type ReactNode } from "react"

import { ShowreelBackground } from "@/components/brand/showreel-background"
import { Timecode } from "@/components/brand/timecode"
import { ViewfinderFrame } from "@/components/creative/viewfinder-frame"

interface HeroStageProps {
  children: ReactNode
  marquee: ReactNode
  locationsLabel: string
  promoVideoSrc: string
  showreel: {
    enabled: boolean
    src?: string
    poster?: string
  }
}

interface NavigatorWithConnection extends Navigator {
  connection?: {
    saveData?: boolean
  }
}

export function HeroStage({
  children,
  marquee,
  locationsLabel,
  promoVideoSrc,
  showreel,
}: HeroStageProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const monitorRef = useRef<HTMLDivElement>(null)
  const promoVideoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = promoVideoRef.current
    if (!video) return

    const saveData = (navigator as NavigatorWithConnection).connection?.saveData
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches

    if (prefersReducedMotion || saveData) {
      video.pause()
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
  }, [])

  function handleSectionPointerMove(event: PointerEvent<HTMLElement>) {
    if (
      event.pointerType !== "mouse" ||
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches ||
      !sectionRef.current
    ) {
      return
    }

    const bounds = sectionRef.current.getBoundingClientRect()
    const x = ((event.clientX - bounds.left) / bounds.width) * 100
    const y = ((event.clientY - bounds.top) / bounds.height) * 100
    sectionRef.current.style.setProperty("--spot-x", `${x.toFixed(2)}%`)
    sectionRef.current.style.setProperty("--spot-y", `${y.toFixed(2)}%`)
  }

  function handleSectionPointerLeave() {
    sectionRef.current?.style.setProperty("--spot-x", "62%")
    sectionRef.current?.style.setProperty("--spot-y", "46%")
  }

  function handleMonitorPointerMove(event: PointerEvent<HTMLDivElement>) {
    if (
      event.pointerType !== "mouse" ||
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches ||
      !monitorRef.current
    ) {
      return
    }

    const bounds = monitorRef.current.getBoundingClientRect()
    const normX = (event.clientX - bounds.left) / bounds.width - 0.5
    const normY = (event.clientY - bounds.top) / bounds.height - 0.5
    monitorRef.current.style.setProperty(
      "--tilt-x",
      `${(-normY * 7).toFixed(2)}deg`
    )
    monitorRef.current.style.setProperty(
      "--tilt-y",
      `${(normX * 8).toFixed(2)}deg`
    )
    monitorRef.current.style.setProperty(
      "--glare-x",
      `${((normX + 0.5) * 100).toFixed(1)}%`
    )
    monitorRef.current.style.setProperty(
      "--glare-y",
      `${((normY + 0.5) * 100).toFixed(1)}%`
    )
  }

  function handleMonitorPointerLeave() {
    if (!monitorRef.current) return
    monitorRef.current.style.setProperty("--tilt-x", "0deg")
    monitorRef.current.style.setProperty("--tilt-y", "0deg")
  }

  return (
    <section
      aria-labelledby="hero-title"
      className="hero-stage relative isolate flex min-h-[100svh] overflow-hidden border-b border-ivory/10 bg-ink"
      id="hero"
      onPointerLeave={handleSectionPointerLeave}
      onPointerMove={handleSectionPointerMove}
      ref={sectionRef}
    >
      <div aria-hidden="true" className="absolute inset-0">
        <ShowreelBackground
          enabled={showreel.enabled}
          poster={showreel.poster}
          src={showreel.src}
        />
        <div className="hero-grid-reticle absolute inset-0 z-[1]" />
        <div className="light-leak absolute inset-0 z-[1]" />
        <div className="hero-light-leak absolute inset-0 z-[1]" />
        <div className="hero-spotlight absolute inset-0 z-[1]" />
      </div>

      <div className="hero-letterbox hero-letterbox--top" />
      <div className="hero-letterbox hero-letterbox--bottom" />

      <ViewfinderFrame
        bottomLeft={
          <span aria-hidden="true" lang="en">
            {locationsLabel}
          </span>
        }
        bottomRight={
          <span aria-hidden="true" className="text-brand-lime/75">
            24 FPS
          </span>
        }
        className="camera-frame relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-between p-0 px-5 pt-[calc(5.25rem+1rem)] pb-5 sm:px-10 sm:pt-[calc(6rem+1.5rem)] sm:pb-8 lg:px-16"
        contentClassName="flex min-h-0 flex-1 flex-col justify-between gap-6 py-4 sm:gap-8 sm:py-6"
        topLeft={
          <span aria-hidden="true" lang="en">
            HS / FENI + DHAKA
          </span>
        }
        topRight={<Timecode />}
      >
        <div className="grid flex-1 items-center gap-6 sm:gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
          <div className="min-w-0 text-center lg:text-left">{children}</div>

          <div className="relative flex justify-center lg:justify-end">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-1/2 -z-10 size-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[conic-gradient(from_180deg,rgba(182,255,130,0.22),rgba(0,30,33,0.35),rgba(182,255,130,0.12),rgba(182,255,130,0.22))] blur-3xl sm:size-80"
            />
            <div
              className="hero-monitor group relative mx-auto w-fit max-w-full rounded-[1.35rem] p-2.5 shadow-[inset_0_1px_0_rgba(242,241,233,0.08),0_32px_90px_rgba(0,0,0,0.8),0_0_64px_rgba(182,255,130,0.08)] backdrop-blur-xl sm:rounded-[1.6rem] sm:p-3.5 lg:mx-0"
              onPointerLeave={handleMonitorPointerLeave}
              onPointerMove={handleMonitorPointerMove}
              ref={monitorRef}
            >
              <div aria-hidden="true" className="hero-monitor__glare" />

              <div
                aria-hidden="true"
                className="mb-2.5 flex items-center justify-between gap-3 px-1 font-mono tracking-[0.16em] uppercase sm:mb-3 sm:gap-4"
              >
                <span className="inline-flex min-w-0 items-center gap-1.5 rounded-full border border-brand-lime/40 bg-gradient-to-r from-brand-lime/25 via-brand-lime/10 to-transparent px-2.5 py-1 font-mono text-[9px] font-semibold tracking-[0.04em] text-brand-lime normal-case shadow-[0_0_18px_rgba(182,255,130,0.18)] sm:gap-2 sm:px-3 sm:py-1.5 sm:text-[10px]">
                  <Camera className="size-3.5 shrink-0 sm:size-4" strokeWidth={2.2} aria-hidden="true" />
                  <span>Why Halal Shoot?!</span>
                </span>
                <span className="flex shrink-0 items-center gap-2 text-[8px] text-ivory/55 sm:gap-2.5 sm:text-[9px]">
                  <span className="hero-eq" aria-hidden="true">
                    <span className="hero-eq-bar" />
                    <span className="hero-eq-bar" />
                    <span className="hero-eq-bar" />
                    <span className="hero-eq-bar" />
                  </span>
                  <span className="hidden 2xl:inline">9:16 Film</span>
                </span>
              </div>

              <div className="hero-promo-frame relative mx-auto overflow-hidden rounded-[0.9rem] border border-ivory/15 bg-black shadow-[inset_0_0_0_1px_rgba(0,0,0,0.35)] sm:rounded-[1.15rem]">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 z-0 flex flex-col items-center justify-center gap-4 bg-[radial-gradient(ellipse_at_50%_35%,#183329_0%,#09110e_55%,#050807_100%)]"
                >
                  <Image
                    alt=""
                    className="size-16 rounded-sm object-contain"
                    height={64}
                    src="/assets/halal shoot logo-02.png"
                    width={64}
                  />
                  <span className="px-6 text-center font-display text-lg leading-snug tracking-wide text-brand-lime sm:text-xl">
                    Stories that stop the scroll.
                  </span>
                </div>

                <video
                  aria-label="Halal Shoot showreel — stories that stop the scroll"
                  autoPlay
                  className="pointer-events-none relative z-10 block size-full object-cover"
                  controlsList="nodownload noplaybackrate noremoteplayback"
                  disablePictureInPicture
                  height={1920}
                  loop
                  muted
                  playsInline
                  preload="auto"
                  ref={promoVideoRef}
                  src={promoVideoSrc}
                  width={1080}
                />

                <span
                  aria-hidden="true"
                  className="hero-scanline pointer-events-none absolute inset-0 z-20"
                />
                <span
                  aria-hidden="true"
                  className="hero-frame-sheen pointer-events-none absolute inset-0 z-20"
                />
                <span
                  aria-hidden="true"
                  className="hero-frame-vignette pointer-events-none absolute inset-0 z-20"
                />
                <span
                  aria-hidden="true"
                  className="hero-frame-scrim pointer-events-none absolute inset-x-0 bottom-0 z-20 flex flex-col items-center px-3.5 pt-10 pb-3 text-center sm:px-4 sm:pb-3.5"
                >
                  <span className="flex items-center justify-center gap-2 font-mono text-[8px] tracking-[0.18em] text-brand-lime uppercase sm:text-[9px]">
                    <span className="h-px w-4 shrink-0 bg-brand-lime/80 sm:w-5" />
                    Your brand in motion
                    <span className="h-px w-4 shrink-0 bg-brand-lime/80 sm:w-5" />
                  </span>
                  <span className="mt-1.5 block text-center font-display text-[13px] leading-tight font-semibold tracking-tight text-ivory drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)] sm:text-base">
                    Stories that stop
                    <br className="hidden min-[400px]:block" /> the scroll.
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className="camera-frame pointer-events-none absolute inset-3 z-20 opacity-75 transition-opacity duration-300 group-hover:opacity-100"
                />
              </div>
            </div>
          </div>
        </div>

        {marquee}
      </ViewfinderFrame>
    </section>
  )
}
