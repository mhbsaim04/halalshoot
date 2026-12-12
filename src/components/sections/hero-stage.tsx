"use client"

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
        contentClassName="flex min-h-0 flex-1 flex-col justify-between gap-8 py-4 sm:py-6"
        topLeft={
          <span aria-hidden="true" lang="en">
            HS / FENI + DHAKA
          </span>
        }
        topRight={<Timecode />}
      >
        <div className="grid flex-1 items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
          <div className="min-w-0 text-center lg:text-left">{children}</div>

          <div className="relative flex justify-center lg:justify-end">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-1/2 -z-10 size-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-lime/15 blur-3xl sm:size-80"
            />
            <div
              className="hero-monitor group relative w-fit max-w-full rounded-2xl border border-ivory/15 bg-[#090f0d]/85 p-2.5 shadow-[0_32px_90px_#000000cc] backdrop-blur-xl sm:p-3.5"
              onPointerLeave={handleMonitorPointerLeave}
              onPointerMove={handleMonitorPointerMove}
              ref={monitorRef}
            >
              <div aria-hidden="true" className="hero-monitor__glare" />

              <div
                aria-hidden="true"
                className="mb-2.5 flex items-center justify-between gap-4 px-1 font-mono text-[9px] tracking-[0.16em] text-ivory/65 uppercase"
              >
                <span className="flex items-center gap-2">
                  <span className="rec-dot size-1.5 rounded-full bg-brand-lime" />
                  <span>Halal Shoot / Promo</span>
                </span>
                <span className="flex items-center gap-2.5 text-brand-lime">
                  <span className="hero-eq">
                    <span className="hero-eq-bar" />
                    <span className="hero-eq-bar" />
                    <span className="hero-eq-bar" />
                    <span className="hero-eq-bar" />
                  </span>
                </span>
              </div>

              <div className="hero-promo-frame relative overflow-hidden rounded-xl border border-ivory/15 bg-black">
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
                  <span className="font-display text-xl tracking-wide text-brand-lime">
                    Halal Shoot
                  </span>
                </div>

                <video
                  aria-label="Halal Shoot promotional video"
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
