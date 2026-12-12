import { ArrowUpRight, Mail, MapPin } from "lucide-react"

import { BrandMark } from "@/components/brand/brand-mark"
import { LocationCard } from "@/components/content/location-card"
import { PhoneLink } from "@/components/content/phone-link"
import { WhatsAppButton } from "@/components/integrations/whatsapp-button"
import { ContactInquiryForm } from "@/components/sections/contact-inquiry-form"
import { copy } from "@/content/copy"
import { locations } from "@/content/locations"
import { siteConfig } from "@/content/site"
import { socialLinks } from "@/content/social"

const chipClass =
  "inline-flex min-h-9 items-center gap-2 rounded-full border border-ivory/15 bg-ivory/[0.04] px-3.5 font-mono text-[10px] tracking-[0.08em] text-ivory/75 uppercase transition-colors hover:border-brand-lime/50 hover:text-brand-lime focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-lime"

export function Contact() {
  const text = copy.contact
  const studiosTitleWords = text.studiosTitle.split(" ")
  const studiosTitleHead = studiosTitleWords.slice(0, -1).join(" ")
  const studiosTitleTail = studiosTitleWords.at(-1) ?? ""

  return (
    <section
      aria-labelledby="contact-title"
      className="relative overflow-hidden border-b border-ivory/10 bg-[#080d0b] px-6 py-24 sm:px-10 sm:py-32 lg:px-16"
      id="contact"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -right-24 size-[28rem] rounded-full bg-brand-lime/[0.07] blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 -left-40 size-[30rem] rounded-full bg-brand-lime/[0.04] blur-[130px]"
      />

      <div className="relative mx-auto grid max-w-[1320px] gap-16 lg:gap-20">
        <div className="max-w-3xl">
          <p className="mb-4 flex items-center gap-2.5 font-mono text-[10px] tracking-[0.2em] text-brand-lime uppercase">
            <span aria-hidden="true" className="h-px w-8 bg-brand-lime/70" />
            {text.eyebrow}
          </p>
          <h1
            className="font-display text-5xl leading-[0.98] tracking-[-0.04em] text-ivory sm:text-7xl"
            id="contact-title"
          >
            {text.headlineFirst}{" "}
            <span className="text-brand-lime italic">
              {text.headlineSecond}
            </span>
          </h1>
          <p className="mt-5 max-w-xl text-sm leading-6 text-ivory/60 sm:text-base sm:leading-7">
            {text.description}
          </p>
          <ul className="mt-6 flex flex-wrap gap-2">
            <li>
              <a className={chipClass} href="#studios">
                <MapPin
                  aria-hidden="true"
                  className="size-3.5 shrink-0 text-brand-lime"
                />
                {copy.hero.locations}
              </a>
            </li>
            <li>
              <a
                className={chipClass}
                href={`mailto:${siteConfig.email}`}
                lang="en"
              >
                <Mail
                  aria-hidden="true"
                  className="size-3.5 shrink-0 text-brand-lime"
                />
                {siteConfig.email}
              </a>
            </li>
          </ul>
        </div>

        <div id="studios">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="mb-4 flex items-center gap-2.5 font-mono text-[10px] tracking-[0.2em] text-brand-lime uppercase">
                <span
                  aria-hidden="true"
                  className="h-px w-8 bg-brand-lime/70"
                />
                {text.studiosEyebrow}
              </p>
              <h2 className="font-display text-3xl leading-[1.05] tracking-[-0.03em] text-ivory sm:text-4xl">
                {studiosTitleHead}{" "}
                <span className="text-brand-lime italic">
                  {studiosTitleTail}
                </span>
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-6 text-ivory/60">
                {text.studiosBody}
              </p>
            </div>
            <span className="font-mono text-[10px] tracking-[0.12em] text-ivory/45 uppercase">
              <span className="text-brand-lime tabular-nums">
                {locations.length}
              </span>{" "}
              {text.studiosLabel}
            </span>
          </div>

          <div className="mt-7 grid items-start gap-4 lg:grid-cols-[1.15fr_0.85fr]">
            {locations.map((location) => (
              <LocationCard
                headingLevel="h3"
                key={location.id}
                location={location}
              />
            ))}
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-[minmax(0,1.32fr)_minmax(0,0.68fr)] lg:items-start">
          <ContactInquiryForm />

          <aside className="grid gap-4">
            <div className="relative overflow-hidden rounded-3xl border border-ivory/12 bg-ivory/[0.025] p-5 sm:p-6">
              <BrandMark
                className="pointer-events-none absolute -top-14 -right-10 size-44 opacity-30 select-none"
                variant="clapperboard"
              />
              <h2 className="relative font-mono text-[10px] tracking-[0.16em] text-brand-lime uppercase">
                {text.directContact}
              </h2>

              <a
                className="relative mt-4 flex items-center gap-3 text-sm text-ivory/75 transition-colors hover:text-brand-lime focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-lime"
                href={`mailto:${siteConfig.email}`}
                lang="en"
              >
                <span className="grid size-9 shrink-0 place-items-center rounded-lg border border-ivory/12 bg-ivory/[0.03]">
                  <Mail
                    aria-hidden="true"
                    className="size-4 text-brand-lime/80"
                  />
                </span>
                <span className="break-all">{siteConfig.email}</span>
              </a>

              <div className="relative mt-2 grid gap-1">
                {siteConfig.phones.map((entry) => (
                  <PhoneLink
                    className="inline-flex min-h-11 items-center gap-2.5 text-sm text-ivory/70 transition-colors hover:text-brand-lime"
                    entry={entry}
                    iconClassName="size-3.5 shrink-0 text-brand-lime/80"
                    key={entry.number}
                  />
                ))}
              </div>

              <WhatsAppButton
                className="relative mt-4 w-full"
                label={text.whatsappLabel}
                message={copy.hero.whatsapp}
                variant="outline"
              />
            </div>

            <nav
              aria-label={text.follow}
              className="rounded-3xl border border-ivory/12 bg-ivory/[0.025] p-5 sm:p-6"
            >
              <h2 className="font-mono text-[10px] tracking-[0.16em] text-brand-lime uppercase">
                {text.follow}
              </h2>
              <ul className="mt-3 grid gap-1">
                {socialLinks.map((social) => (
                  <li key={social.id}>
                    <a
                      className="group flex min-h-10 items-center justify-between gap-3 rounded-lg px-2 text-sm text-ivory/70 transition-colors hover:bg-ivory/[0.04] hover:text-brand-lime focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-lime"
                      href={social.href}
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      {social.label}
                      <ArrowUpRight
                        aria-hidden="true"
                        className="size-3.5 text-ivory/30 transition-colors group-hover:text-brand-lime"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>
        </div>
      </div>
    </section>
  )
}
