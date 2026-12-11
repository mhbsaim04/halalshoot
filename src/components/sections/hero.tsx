import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

import { HeroIris } from "@/components/brand/hero-iris"
import { ShowreelBackground } from "@/components/brand/showreel-background"
import { Timecode } from "@/components/brand/timecode"
import { GeometricPattern } from "@/components/creative/geometric-pattern"
import { Magnetic } from "@/components/creative/magnetic"
import { Marquee } from "@/components/creative/marquee"
import { SplitText } from "@/components/creative/split-text"
import { ViewfinderFrame } from "@/components/creative/viewfinder-frame"
import { WhatsAppButton } from "@/components/integrations/whatsapp-button"
import { SceneLabel } from "@/components/brand/scene-label"
import { copy } from "@/content/copy"
import { services } from "@/content/services"
import { siteConfig } from "@/content/site"

export function Hero() {
  const text = copy.hero
  const serviceCopy = copy.services.items

  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] overflow-hidden border-b border-ivory/10 bg-ink"
      id="hero"
    >
      <div aria-hidden="true" className="absolute inset-0">
        <GeometricPattern className="absolute inset-0 size-full text-ivory/[0.035]" />
        <div className="light-leak absolute inset-0" />
        <div className="hero-light-leak absolute inset-0" />
        <ShowreelBackground
          enabled={siteConfig.showreel.enabled}
          poster={siteConfig.showreel.poster}
          src={siteConfig.showreel.src}
        />
        <HeroIris />
      </div>
      <div className="hero-letterbox hero-letterbox--top" />
      <div className="hero-letterbox hero-letterbox--bottom" />
      <ViewfinderFrame
        bottomLeft={
          <span aria-hidden="true" lang="en">
            {text.locations}
          </span>
        }
        className="camera-frame relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-between p-0 px-6 pt-[calc(4.5rem+1.5rem)] pb-5 sm:px-10 sm:pt-[calc(4.5rem+2rem)] sm:pb-8 lg:px-16"
        contentClassName="flex min-h-0 flex-1 flex-col justify-between py-6 sm:py-8"
        topLeft={
          <span aria-hidden="true" lang="en">
            HS / FENI + DHAKA
          </span>
        }
        topRight={<Timecode />}
      >
        <div className="flex flex-1 flex-col justify-center py-4 text-center sm:py-6">
          <div className="mb-5 flex items-center justify-center sm:mb-7">
            <Image
              alt="Halal Shoot"
              className="h-12 w-12 rounded-sm object-cover sm:h-14 sm:w-14"
              height={56}
              src="/assets/halal shoot logo-02.png"
              width={56}
            />
          </div>
          <SceneLabel number="01">{text.scene}</SceneLabel>
          <h1
            aria-label={`${text.headlineFirst} ${text.headlineSecond} ${text.headlineAccent}`}
            className="hero-headline font-display text-[clamp(2.8rem,10vw,8rem)] leading-[0.9] font-medium tracking-[-0.065em] text-ivory"
            id="hero-title"
          >
            <span className="block">
              <SplitText mode="lines">{text.headlineFirst}</SplitText>
            </span>
            <span className="block">
              <SplitText>{text.headlineSecond}</SplitText>{" "}
              <span className="hero-headline-accent">
                <SplitText>{text.headlineAccent}</SplitText>
              </span>
            </span>
          </h1>
          <p className="mx-auto mt-5 max-w-3xl text-sm leading-7 text-ivory/75 sm:mt-6 sm:text-base">
            {text.description}
          </p>
          <ul
            aria-label={`${siteConfig.tagWords.join(". ")}.`}
            className="mt-5 flex flex-wrap items-center justify-center gap-2 sm:mt-6"
          >
            {siteConfig.tagWords.map((word, index) => (
              <li
                className="hero-chip rounded-full border border-ivory/20 bg-ink/35 px-3 py-1.5 font-mono text-[9px] tracking-[0.14em] text-ivory/80 uppercase backdrop-blur-sm sm:px-4 sm:text-[10px]"
                key={word}
                style={{ animationDelay: `${450 + index * 100}ms` }}
              >
                {word}.
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-col items-center justify-center gap-2 sm:mt-7 sm:flex-row sm:gap-4">
            <Magnetic className="w-full sm:w-auto">
              <WhatsAppButton
                className="hero-cta w-full sm:w-auto"
                label={text.primaryCta}
                message={text.whatsapp}
              />
            </Magnetic>
            <Link
              className="inline-flex min-h-12 items-center justify-center gap-2 px-5 font-mono text-[11px] tracking-[0.08em] text-ivory/75 uppercase transition-colors hover:text-brand-lime focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-lime"
              href="/portfolio#portfolio"
            >
              {text.secondaryCta} <ArrowUpRight aria-hidden="true" size={15} />
            </Link>
          </div>
        </div>

        <Marquee
          className="hero-service-ticker border-t border-ivory/10 py-3"
          label={text.serviceTickerLabel}
        >
          {services.map((service) => (
            <span
              className="flex items-center gap-6 font-mono text-[9px] tracking-[0.14em] text-ivory/55 uppercase sm:text-[10px]"
              key={service.id}
            >
              {serviceCopy[service.id].title}
              <span aria-hidden="true" className="text-brand-lime">
                ✦
              </span>
            </span>
          ))}
        </Marquee>
      </ViewfinderFrame>
    </section>
  )
}
