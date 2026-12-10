import { notFound } from "next/navigation"

import { ApertureMark } from "@/components/brand/aperture-mark"
import { FilmGrain } from "@/components/creative/film-grain"
import { GeometricPattern } from "@/components/creative/geometric-pattern"
import { Magnetic } from "@/components/creative/magnetic"
import { Marquee } from "@/components/creative/marquee"
import { Reveal } from "@/components/creative/reveal"
import { SplitText } from "@/components/creative/split-text"
import { ViewfinderFrame } from "@/components/creative/viewfinder-frame"

export default function CreativeKitPage() {
  if (process.env.NODE_ENV === "production") {
    notFound()
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-ink px-4 py-8 text-ivory">
      <FilmGrain />
      <div className="relative z-10 mx-auto w-full max-w-[390px] space-y-10">
        <header className="flex items-center justify-between">
          <div>
            <p className="mono-label text-brand-accent">Development kit</p>
            <h1 className="mt-2 font-heading text-3xl tracking-[-0.06em]">
              The Frame
            </h1>
          </div>
          <ApertureMark className="size-16 text-brand-accent" openness={0.72} />
        </header>

        <section aria-labelledby="pattern-heading" className="space-y-3">
          <h2 className="mono-label text-ivory/60" id="pattern-heading">
            Geometric pattern
          </h2>
          <div className="relative h-24 overflow-hidden rounded-cine-card border border-ivory/10 bg-ink-2 p-4">
            <GeometricPattern className="absolute inset-0 size-full text-brand-accent/30" />
            <p className="relative z-10 font-heading text-xl">
              Eight-fold tile
            </p>
          </div>
        </section>

        <section aria-labelledby="viewfinder-heading" className="space-y-3">
          <h2 className="mono-label text-ivory/60" id="viewfinder-heading">
            Viewfinder frame
          </h2>
          <ViewfinderFrame
            bottomLeft="FENI · DHAKA"
            bottomRight="SCENE 01"
            className="bg-ink-2"
            topLeft="HALAL SHOOT"
            topRight="00:00:12"
          >
            <p className="font-heading text-2xl tracking-[-0.06em]">
              Frame the story.
            </p>
          </ViewfinderFrame>
        </section>

        <section aria-labelledby="reveal-heading" className="space-y-3">
          <h2 className="mono-label text-ivory/60" id="reveal-heading">
            Reveal and split text
          </h2>
          <Reveal className="rounded-cine-card border border-ivory/10 bg-ink-2 p-4">
            <p className="font-heading text-xl">Content stays visible.</p>
          </Reveal>
          <p className="font-heading text-2xl leading-tight tracking-[-0.06em]">
            <SplitText mode="words">Creativity meets Halal.</SplitText>
          </p>
          <p className="font-heading text-xl leading-tight tracking-[-0.06em]">
            <SplitText mode="lines">{"Creative.\nHalal.\nGrowth."}</SplitText>
          </p>
        </section>

        <section aria-labelledby="marquee-heading" className="space-y-3">
          <h2 className="mono-label text-ivory/60" id="marquee-heading">
            CSS marquee
          </h2>
          <Marquee
            className="border-y border-ivory/10 py-3"
            label="Creative, Halal, Growth"
          >
            <span className="mono-label text-brand-accent">
              CREATIVE. HALAL. GROWTH.
            </span>
          </Marquee>
        </section>

        <section aria-labelledby="magnetic-heading" className="space-y-3">
          <h2 className="mono-label text-ivory/60" id="magnetic-heading">
            Desktop magnetic interaction
          </h2>
          <Magnetic className="inline-flex">
            <button
              className="rounded-cine border border-brand-accent px-5 py-3 text-sm text-brand-accent transition-colors hover:bg-brand-accent hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-accent"
              type="button"
            >
              Move pointer over me
            </button>
          </Magnetic>
        </section>
      </div>
    </main>
  )
}
