import Image from "next/image"
import { ArrowDown, ArrowUpRight } from "lucide-react"

import { HeroIris } from "@/components/brand/hero-iris"
import { Timecode } from "@/components/brand/timecode"
import { WhatsAppButton } from "@/components/integrations/whatsapp-button"
import { SceneLabel } from "@/components/brand/scene-label"

export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] overflow-hidden border-b border-ivory/10"
      id="hero"
    >
      <div className="light-leak absolute inset-0 -z-10" />
      <div className="absolute inset-x-0 top-0 h-1 bg-black/60" />
      <div className="absolute inset-x-0 bottom-0 h-1 bg-black/60" />
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <HeroIris />
      </div>
      <div className="camera-frame relative mx-auto flex w-full max-w-[1440px] flex-col justify-between px-6 pt-[calc(4.5rem+2rem)] pb-8 sm:px-10 sm:pt-[calc(4.5rem+3rem)] sm:pb-12 lg:px-16 lg:pt-[calc(4.5rem+3.5rem)] lg:pb-14">
        <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.16em] text-ivory/55 uppercase">
          <span aria-hidden="true">HS / Feni — Dhaka</span>
          <span className="flex items-center gap-2 text-ivory/75">
            <span className="rec-dot size-2 rounded-full bg-red-500" />
            <span>Rec</span>
            <span aria-hidden="true">/</span>
            <Timecode />
          </span>
        </div>

        <div className="relative z-10 mx-auto w-full max-w-5xl py-20 text-center sm:py-24 lg:py-28">
          <div className="mb-9 flex items-center justify-center">
            <Image
              alt="Halal Shoot"
              className="h-14 w-14 rounded-sm object-cover sm:h-16 sm:w-16"
              height={64}
              src="/assets/halal shoot logo-02.png"
              width={64}
            />
          </div>
          <SceneLabel number="01">Opening Frame</SceneLabel>
          <h1
            className="hero-headline font-display text-[clamp(3.2rem,10vw,8.5rem)] leading-[0.88] font-medium tracking-[-0.065em] text-ivory"
            id="hero-title"
          >
            Where creativity
            <br />
            meets <span className="text-brand-lime">Halal.</span>
          </h1>
          <p className="mx-auto mt-8 max-w-2xl text-base leading-7 text-ivory/75 sm:text-lg sm:leading-8">
            Creative, Shariah-compliant video solutions that help your brand
            grow and connect through impactful storytelling.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <WhatsAppButton
              label="Talk to the studio"
              message="Hello Halal Shoot, I would like to discuss a video production service."
            />
            <a
              className="inline-flex min-h-12 items-center gap-2 px-5 font-mono text-xs tracking-[0.08em] text-ivory/75 uppercase transition-colors hover:text-brand-lime focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-lime"
              href="#portfolio"
            >
              View selected work <ArrowUpRight aria-hidden="true" size={15} />
            </a>
          </div>
          <p className="mt-10 font-mono text-[10px] tracking-[0.14em] text-ivory/55 uppercase">
            Feni Studio <span className="px-2 text-brand-lime">/</span> Dhaka
            Studio <span className="px-2 text-brand-lime">/</span> Outdoor
            Shoots
          </p>
        </div>

        <a
          aria-label="Scroll to services"
          className="mx-auto flex size-11 items-center justify-center rounded-full border border-ivory/20 text-ivory/60 transition-colors hover:border-brand-lime hover:text-brand-lime"
          href="#services"
        >
          <ArrowDown aria-hidden="true" size={16} />
        </a>
      </div>
    </section>
  )
}
