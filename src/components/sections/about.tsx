import { CalendarDays, Check, MapPin, Phone } from "lucide-react"

import { BrandMark } from "@/components/brand/brand-mark"
import { StatCounter } from "@/components/content/stat-counter"
import { TeamCard } from "@/components/content/team-card"
import { ValueCard } from "@/components/content/value-card"
import { Reveal } from "@/components/creative/reveal"
import { WhatsAppButton } from "@/components/integrations/whatsapp-button"
import { companyProfile, specialties } from "@/content/company"
import { copy } from "@/content/copy"
import { siteConfig } from "@/content/site"
import { stats } from "@/content/stats"
import { teamMembers } from "@/content/team"
import { values } from "@/content/values"
import { buildTelUrl } from "@/lib/integrations"

function Eyebrow({ children }: { children: string }) {
  return (
    <p className="mb-4 flex items-center gap-2.5 font-mono text-[10px] tracking-[0.2em] text-brand-lime uppercase">
      <span aria-hidden="true" className="h-px w-8 bg-brand-lime/70" />
      {children}
    </p>
  )
}

export function About() {
  const text = copy.about
  const visibleStats = stats.filter((stat) => stat.visible)
  const visibleValues = values.filter((value) => value.visible)
  const visibleTeam = teamMembers.filter((member) => member.visible)
  const primaryPhone = siteConfig.phones[0]
  const founded = companyProfile.find((fact) => fact.id === "founded")?.value

  const titleWords = text.title.split(" ")
  const titleHead = titleWords.slice(0, -1).join(" ")
  const titleTail = titleWords.at(-1) ?? ""

  const valuesTitleWords = text.valuesTitle.split(" ")
  const valuesTitleHead = valuesTitleWords.slice(0, -1).join(" ")
  const valuesTitleTail = valuesTitleWords.at(-1) ?? ""

  return (
    <section
      aria-labelledby="about-title"
      className="relative overflow-hidden border-b border-ivory/10 bg-[#080d0b] px-6 py-24 sm:px-10 sm:py-32 lg:px-16"
      id="about"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -right-24 size-[28rem] rounded-full bg-brand-lime/[0.07] blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 -left-40 size-[30rem] rounded-full bg-brand-lime/[0.04] blur-[130px]"
      />

      <div className="relative mx-auto grid max-w-[1320px] gap-16 lg:gap-24">
        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-16">
          <div>
            <Eyebrow>{text.eyebrow}</Eyebrow>
            <h1
              className="font-display text-5xl leading-[0.98] tracking-[-0.04em] text-ivory sm:text-6xl lg:text-7xl"
              id="about-title"
            >
              {titleHead}{" "}
              <span className="text-brand-lime italic">{titleTail}</span>
            </h1>
            <p className="mt-5 max-w-xl font-display text-xl leading-snug tracking-[-0.01em] text-ivory/85 sm:text-2xl">
              {text.lead}
            </p>
            <p className="mt-4 max-w-xl text-sm leading-6 text-ivory/60 sm:leading-7">
              {text.description}
            </p>
            <ul className="mt-6 flex flex-wrap gap-2">
              <li className="inline-flex items-center gap-2 rounded-full border border-ivory/15 bg-ivory/[0.04] px-3.5 py-1.5 font-mono text-[10px] tracking-[0.08em] text-ivory/75 uppercase">
                <MapPin
                  aria-hidden="true"
                  className="size-3.5 shrink-0 text-brand-lime"
                />
                {copy.hero.locations}
              </li>
              {founded && (
                <li className="inline-flex items-center gap-2 rounded-full border border-ivory/15 bg-ivory/[0.04] px-3.5 py-1.5 font-mono text-[10px] tracking-[0.08em] text-ivory/75 uppercase">
                  <CalendarDays
                    aria-hidden="true"
                    className="size-3.5 shrink-0 text-brand-lime"
                  />
                  Founded {founded}
                </li>
              )}
            </ul>
          </div>

          <aside className="relative overflow-hidden rounded-3xl border border-ivory/12 bg-[radial-gradient(ellipse_at_20%_0%,#12211b_0%,#0a120f_58%,#070c0a_100%)] p-5 shadow-[0_28px_70px_-45px_rgba(0,0,0,0.95)] sm:p-6">
            <BrandMark
              className="pointer-events-none absolute -top-12 -right-10 size-40 opacity-30 select-none"
              variant="aperture"
            />
            <div className="relative flex items-center justify-between gap-3 border-b border-ivory/10 pb-4">
              <p className="font-mono text-[10px] tracking-[0.16em] text-brand-lime uppercase">
                {text.profileEyebrow}
              </p>
              <span className="rounded-full border border-brand-lime/30 bg-brand-lime/10 px-2.5 py-1 font-mono text-[9px] tracking-[0.12em] text-brand-lime uppercase">
                Est. {founded}
              </span>
            </div>
            <dl className="relative divide-y divide-ivory/10">
              {companyProfile.map((fact) => (
                <div
                  className="flex items-baseline justify-between gap-4 py-3.5"
                  key={fact.id}
                >
                  <dt className="font-mono text-[9px] tracking-[0.14em] text-ivory/45 uppercase">
                    {fact.label}
                  </dt>
                  <dd className="text-right text-sm leading-5 text-ivory">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>

        <Reveal>
          <div className="grid gap-8 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-16">
            <div>
              <Eyebrow>{text.storyEyebrow}</Eyebrow>
              <p className="font-display text-3xl leading-[1.12] tracking-[-0.03em] text-ivory sm:text-4xl">
                {text.storyLead}
              </p>
            </div>
            <div className="grid gap-5 border-t border-ivory/10 pt-6 text-sm leading-7 text-ivory/65 sm:text-base sm:leading-8 lg:border-t-0 lg:pt-0">
              {text.storyParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-ivory/12 bg-ivory/[0.025] p-5 sm:p-7">
            <BrandMark
              className="pointer-events-none absolute -top-14 -right-10 size-48 opacity-20 select-none"
              variant="aperture"
            />
            <div className="relative">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <Eyebrow>{text.specialtiesEyebrow}</Eyebrow>
                  <h2 className="font-display text-2xl leading-tight tracking-[-0.03em] text-ivory sm:text-3xl">
                    {text.specialtiesTitle}
                  </h2>
                </div>
                <span className="font-mono text-[10px] tracking-[0.12em] text-ivory/45 uppercase">
                  <span className="text-brand-lime tabular-nums">
                    {specialties.length}
                  </span>{" "}
                  {text.capabilitiesLabel}
                </span>
              </div>
              <ul className="mt-6 grid gap-x-6 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
                {specialties.map((specialty) => (
                  <li
                    className="flex items-start gap-2.5 text-sm leading-6 text-ivory/70"
                    key={specialty}
                  >
                    <Check
                      aria-hidden="true"
                      className="mt-1 size-3.5 shrink-0 text-brand-lime"
                    />
                    {specialty}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>

        {visibleStats.length > 0 && (
          <Reveal>
            <div>
              <Eyebrow>{text.statsEyebrow}</Eyebrow>

              <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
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
            </div>
          </Reveal>
        )}

        {visibleValues.length > 0 && (
          <Reveal>
            <div>
              <Eyebrow>{text.valuesEyebrow}</Eyebrow>
              <h2 className="max-w-3xl font-display text-4xl leading-[1.02] tracking-[-0.04em] text-ivory sm:text-6xl">
                {valuesTitleHead}{" "}
                <span className="text-brand-lime italic">
                  {valuesTitleTail}
                </span>
              </h2>
              <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {visibleValues.map((value, index) => (
                  <ValueCard index={index} key={value.id} value={value} />
                ))}
              </div>
            </div>
          </Reveal>
        )}

        {visibleTeam.length > 0 && (
          <div>
            <h2 className="font-display text-4xl tracking-[-0.04em] text-ivory sm:text-5xl">
              {text.teamTitle}
            </h2>
            <ul className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 md:grid md:grid-cols-2 md:overflow-visible lg:grid-cols-3">
              {visibleTeam.map((member) => (
                <li
                  className="w-[min(78vw,20rem)] shrink-0 snap-start md:w-auto"
                  key={member.id}
                >
                  <TeamCard member={member} />
                </li>
              ))}
            </ul>
          </div>
        )}

        <Reveal>
          <div className="overflow-hidden rounded-3xl border border-brand-lime/25 bg-[radial-gradient(ellipse_at_10%_0%,#183329_0%,#0a120f_55%,#070c0a_100%)] p-6 sm:p-9">
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between md:gap-10">
              <div>
                <p className="font-mono text-[10px] tracking-[0.2em] text-brand-lime/80 uppercase">
                  Halal Shoot / {text.ctaEyebrow}
                </p>
                <p className="mt-3 font-display text-2xl leading-tight tracking-[-0.02em] text-ivory sm:text-3xl">
                  {text.ctaTitle}
                </p>
                <p className="mt-2 max-w-md text-sm leading-6 text-ivory/60">
                  {text.ctaBody}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <WhatsAppButton
                  className="min-h-12"
                  label={copy.portfolio.whatsappCta}
                  message={copy.hero.whatsapp}
                  variant="primary"
                />
                <a
                  className="inline-flex min-h-12 items-center gap-2 rounded-sm border border-ivory/30 px-5 font-mono text-xs tracking-[0.06em] text-ivory uppercase transition-colors hover:border-brand-lime hover:text-brand-lime focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-lime"
                  href={buildTelUrl(primaryPhone.number)}
                >
                  <Phone aria-hidden="true" size={15} />
                  {copy.contact.call}
                  <span className="text-ivory/60 normal-case">
                    {primaryPhone.number}
                  </span>
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
