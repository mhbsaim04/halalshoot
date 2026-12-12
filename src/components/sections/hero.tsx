import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

import { Magnetic } from "@/components/creative/magnetic"
import { Marquee } from "@/components/creative/marquee"
import { SplitText } from "@/components/creative/split-text"
import { WhatsAppButton } from "@/components/integrations/whatsapp-button"
import { HeroStage } from "@/components/sections/hero-stage"
import { copy } from "@/content/copy"
import { services } from "@/content/services"
import { siteConfig } from "@/content/site"

export function Hero() {
  const text = copy.hero
  const serviceCopy = copy.services.items

  return (
    <HeroStage
      locationsLabel={text.locations}
      marquee={
        <Marquee
          className="hero-service-ticker border-t border-ivory/10 py-3"
          label={text.serviceTickerLabel}
        >
          {services.map((service) => (
            <span
              className="flex items-center gap-6 font-sans text-[11px] font-medium tracking-[0.12em] text-ivory/60 uppercase"
              key={service.id}
            >
              {serviceCopy[service.id].title}
              <span aria-hidden="true" className="text-brand-lime">
                ✦
              </span>
            </span>
          ))}
        </Marquee>
      }
      promoVideoSrc={siteConfig.heroPromoVideo}
      showreel={siteConfig.showreel}
    >
      <div className="flex flex-col items-center lg:items-start">
        <div className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-brand-lime/30 bg-brand-teal/55 px-3.5 py-1.5 backdrop-blur-md">
          <span
            aria-hidden="true"
            className="rec-dot size-1.5 rounded-full bg-brand-lime"
          />
          <span className="font-sans text-[11px] font-semibold tracking-[0.12em] text-brand-lime uppercase">
            {text.locations}
          </span>
        </div>

        <h1
          aria-label={`${text.headlineFirst} ${text.headlineSecond} ${text.headlineAccent}`}
          className="hero-headline font-display text-[clamp(2.6rem,5.7vw,5.75rem)] leading-[0.96] font-medium tracking-[-0.025em] text-ivory"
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

        <p className="mt-5 max-w-lg font-sans text-base leading-7 text-ivory/80 sm:text-lg">
          {text.description}
        </p>

        <ul
          aria-label={`${siteConfig.tagWords.join(". ")}.`}
          className="mt-5 flex flex-wrap items-center justify-center gap-2.5 lg:justify-start"
        >
          {siteConfig.tagWords.map((word, index) => (
            <li
              className="hero-chip rounded-full border border-ivory/20 bg-ink/50 px-3.5 py-1.5 font-sans text-xs font-medium tracking-[0.08em] text-ivory/85 uppercase backdrop-blur-sm transition-colors hover:border-brand-lime/65 hover:bg-brand-teal/50 hover:text-brand-lime"
              key={word}
              style={{ animationDelay: `${450 + index * 100}ms` }}
            >
              {word}.
            </li>
          ))}
        </ul>

        <div className="mt-7 flex w-full flex-col items-stretch justify-center gap-3 sm:w-auto sm:flex-row sm:items-center sm:gap-4 lg:justify-start">
          <Magnetic className="w-full sm:w-auto">
            <WhatsAppButton
              className="hero-cta min-h-12 w-full rounded-full px-6 font-sans text-xs font-semibold tracking-[0.06em] shadow-[0_0_28px_#b6ff8233] sm:w-auto"
              label={text.primaryCta}
              message={text.whatsapp}
            />
          </Magnetic>
          <Link
            className="hero-watch-work group inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full px-6 font-sans text-xs font-semibold tracking-[0.06em] uppercase sm:w-auto"
            href="/portfolio#portfolio"
          >
            <span>{text.secondaryCta}</span>
            
          </Link>
        </div>
      </div>
    </HeroStage>
  )
}
