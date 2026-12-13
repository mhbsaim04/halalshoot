import Image from "next/image"
import Link from "next/link"
import {
  Aperture,
  ArrowRight,
  Camera,
  Clapperboard,
  Lightbulb,
  Megaphone,
  Mic2,
  Play,
  Scissors,
  Share2,
  type LucideIcon,
} from "lucide-react"

import { BrandMark } from "@/components/brand/brand-mark"
import { StatCounter } from "@/components/content/stat-counter"
import { Reveal } from "@/components/creative/reveal"
import { copy } from "@/content/copy"
import { portfolioItems, sortByPortfolioPriority } from "@/content/portfolio"
import { services } from "@/content/services"
import { stats } from "@/content/stats"
import type { Service } from "@/lib/content-types"

const sectionClass =
  "relative overflow-hidden border-b border-ivory/10 bg-[#080d0b] px-6 py-20 sm:px-10 sm:py-24 lg:px-16"

const serviceIcons: Record<Service["icon"], LucideIcon> = {
  studio: Aperture,
  camera: Camera,
  production: Clapperboard,
  editing: Scissors,
  podcast: Mic2,
  equipment: Lightbulb,
  event: Camera,
  ads: Megaphone,
  social: Share2,
}

interface SectionHeaderProps {
  eyebrow: string
  title: string
  id: string
  description?: string
  ctaLabel: string
  ctaHref: string
}

function splitTitle(title: string) {
  const words = title.split(" ")
  return {
    head: words.slice(0, -1).join(" "),
    tail: words.at(-1) ?? "",
  }
}

function SectionHeader({
  eyebrow,
  title,
  id,
  description,
  ctaLabel,
  ctaHref,
}: SectionHeaderProps) {
  const { head, tail } = splitTitle(title)

  return (
    <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-5">
      <div className="max-w-2xl">
        <p className="mb-4 flex items-center gap-2.5 font-mono text-[10px] tracking-[0.2em] text-brand-lime uppercase">
          <span aria-hidden="true" className="h-px w-8 bg-brand-lime/70" />
          {eyebrow}
        </p>
        <h2
          className="font-display text-4xl leading-[1.02] tracking-[-0.03em] text-ivory sm:text-5xl"
          id={id}
        >
          {head} <span className="text-brand-lime italic">{tail}</span>
        </h2>
        {description && (
          <p className="mt-3.5 max-w-xl text-sm leading-6 text-ivory/60">
            {description}
          </p>
        )}
      </div>
      <Link
        className="group inline-flex min-h-11 items-center gap-2 rounded-full border border-ivory/20 px-5 font-mono text-[11px] tracking-[0.1em] text-ivory/85 uppercase transition-colors hover:border-brand-lime hover:text-brand-lime focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-lime"
        href={ctaHref}
      >
        {ctaLabel}
        <ArrowRight
          aria-hidden="true"
          className="size-3.5 transition-transform duration-300 group-hover:translate-x-1"
        />
      </Link>
    </div>
  )
}

const FEATURED_SERVICE_IDS = [
  "studio-rental",
  "shooting-services",
  "full-production",
  "podcast-production",
] as const

/** Compact services preview for the homepage. Full detail lives on /services. */
export function HomeServices() {
  const featured = FEATURED_SERVICE_IDS.flatMap((id) => {
    const service = services.find((entry) => entry.id === id)
    return service ? [service] : []
  })

  return (
    <section
      aria-labelledby="home-services-title"
      className={sectionClass}
      id="home-services"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -right-24 size-[26rem] rounded-full bg-brand-lime/[0.06] blur-[120px]"
      />
      <BrandMark
        className="pointer-events-none absolute top-6 right-0 size-52 opacity-[0.14] select-none sm:size-72"
        variant="clapperboard"
      />
      <div className="relative mx-auto grid max-w-[1320px] gap-10">
        <Reveal>
          <SectionHeader
            ctaHref="/services"
            ctaLabel={copy.home.servicesCta}
            description={copy.services.description}
            eyebrow={copy.services.eyebrow}
            id="home-services-title"
            title={copy.services.title}
          />
        </Reveal>

        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((service, index) => {
            const Icon = serviceIcons[service.icon]

            return (
              <li key={service.id}>
                <Reveal className="h-full">
                  <Link
                    className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-ivory/12 bg-ivory/[0.025] p-5 transition duration-300 hover:border-brand-lime/45 hover:bg-ivory/[0.04] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-lime motion-safe:hover:-translate-y-0.5 sm:p-6"
                    href="/services"
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-16 -right-10 size-36 rounded-full bg-brand-lime/10 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
                    />
                    <div className="relative flex items-start justify-between gap-3">
                      <span className="grid size-11 place-items-center rounded-xl border border-brand-lime/25 bg-brand-lime/10 text-brand-lime shadow-[0_0_26px_-10px_rgba(182,255,130,0.65)] transition duration-300 group-hover:border-brand-lime/55 group-hover:bg-brand-lime/15">
                        <Icon aria-hidden="true" size={19} strokeWidth={1.6} />
                      </span>
                      <span className="font-mono text-[10px] tracking-[0.16em] text-ivory/35 tabular-nums">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <h3 className="relative mt-8 font-display text-xl leading-tight tracking-[-0.02em] text-ivory transition-colors group-hover:text-brand-lime">
                      {service.title}
                    </h3>
                    <p className="relative mt-2.5 text-sm leading-6 text-ivory/60">
                      {service.description}
                    </p>
                    {service.price && (
                      <p className="relative mt-4 font-mono text-xs text-brand-lime">
                        {service.price}
                      </p>
                    )}
                  </Link>
                </Reveal>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

/** Compact project preview for the homepage. Full gallery lives on /portfolio. */
export function HomeProjects() {
  // Mirror the Projects page: its first three production videos, in order.
  const featured = sortByPortfolioPriority(
    portfolioItems.filter((item) => item.workType === "production"),
    "production"
  ).slice(0, 3)

  return (
    <section
      aria-labelledby="home-projects-title"
      className={sectionClass}
      id="home-projects"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 -left-40 size-[28rem] rounded-full bg-brand-lime/[0.04] blur-[130px]"
      />
      <div className="relative mx-auto grid max-w-[1320px] gap-10">
        <Reveal>
          <SectionHeader
            ctaHref="/portfolio"
            ctaLabel={copy.home.projectsCta}
            description={copy.portfolio.description}
            eyebrow={copy.portfolio.eyebrow}
            id="home-projects-title"
            title={copy.portfolio.title}
          />
        </Reveal>

        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((item, index) => (
            <li
              className={
                index === 0 ? "sm:col-span-2 lg:col-span-1" : undefined
              }
              key={item.id}
            >
              <Reveal className="h-full">
                <Link
                  className="group block h-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-lime"
                  href="/portfolio#portfolio"
                >
                  <article className="relative aspect-video overflow-hidden rounded-2xl border border-ivory/10 bg-[#0b1210]">
                    <Image
                      alt=""
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.045]"
                      fill
                      sizes="(max-width: 639px) calc(100vw - 3rem), (max-width: 1023px) calc((100vw - 6rem) / 2), 427px"
                      src={item.thumbnail}
                    />
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent"
                    />
                    <span className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                      {item.categories.map((category) => (
                        <span
                          className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/55 px-2.5 py-1 font-mono text-[9px] tracking-[0.12em] text-ivory uppercase backdrop-blur-md"
                          key={category}
                        >
                          <span
                            aria-hidden="true"
                            className="size-1 rounded-full bg-brand-lime"
                          />
                          {copy.portfolio.categories[category]}
                        </span>
                      ))}
                    </span>
                    <span
                      aria-hidden="true"
                      className="absolute right-3 bottom-3 grid size-10 place-items-center rounded-full bg-brand-lime text-brand-teal shadow-[0_0_24px_-6px_rgba(182,255,130,0.8)] transition-transform duration-300 group-hover:scale-110"
                    >
                      <Play className="size-4 fill-current" />
                    </span>
                    <h3
                      className="absolute right-12 bottom-3 left-4 line-clamp-2 font-display text-base leading-snug tracking-[-0.01em] text-ivory transition-colors group-hover:text-brand-lime sm:text-lg"
                      lang={
                        /[\u0980-\u09FF]/.test(item.title) ? "bn" : undefined
                      }
                    >
                      {item.title}
                    </h3>
                  </article>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/** Compact about preview for the homepage. Full story lives on /about. */
export function HomeAbout() {
  const text = copy.about
  const visibleStats = stats.filter((stat) => stat.visible)
  const { head, tail } = splitTitle(text.title)

  return (
    <section
      aria-labelledby="home-about-title"
      className={sectionClass}
      id="home-about"
    >
      <BrandMark
        className="pointer-events-none absolute -top-16 -right-12 size-72 opacity-[0.12] select-none"
        variant="aperture"
      />
      <div className="relative mx-auto grid max-w-[1320px] items-start gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-16">
        <Reveal>
          <div className="max-w-xl">
            <p className="mb-4 flex items-center gap-2.5 font-mono text-[10px] tracking-[0.2em] text-brand-lime uppercase">
              <span aria-hidden="true" className="h-px w-8 bg-brand-lime/70" />
              {text.eyebrow}
            </p>
            <h2
              className="font-display text-4xl leading-[1.02] tracking-[-0.03em] text-ivory sm:text-5xl"
              id="home-about-title"
            >
              {head} <span className="text-brand-lime italic">{tail}</span>
            </h2>
            <p className="mt-4 font-display text-xl leading-snug tracking-[-0.01em] text-ivory/85">
              {text.lead}
            </p>
            <p className="mt-3 text-sm leading-7 text-ivory/60">
              {text.storyLead}
            </p>
            <Link
              className="group mt-6 inline-flex min-h-11 items-center gap-2 rounded-full border border-ivory/20 px-5 font-mono text-[11px] tracking-[0.1em] text-ivory/85 uppercase transition-colors hover:border-brand-lime hover:text-brand-lime focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-lime"
              href="/about"
            >
              {copy.home.aboutCta}
              <ArrowRight
                aria-hidden="true"
                className="size-3.5 transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </Reveal>

        {visibleStats.length > 0 && (
          <Reveal>
            <dl className="grid gap-4 sm:grid-cols-2">
              {visibleStats.map((stat, index) => (
                <StatCounter
                  featured={index === 0}
                  icon={stat.icon}
                  key={stat.id}
                  label={stat.label}
                  source={stat.source}
                  value={stat.value}
                />
              ))}
            </dl>
          </Reveal>
        )}
      </div>
    </section>
  )
}
