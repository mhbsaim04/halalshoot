import { ArrowUpRight, MapPin, Phone } from "lucide-react"

import { SceneLabel } from "@/components/brand/scene-label"
import { WhatsAppButton } from "@/components/integrations/whatsapp-button"
import { locations } from "@/content/locations"
import { siteConfig } from "@/content/site"
import { buildTelUrl } from "@/lib/integrations"
import { copy, type Locale } from "@/content/locales"

function LocationCard({
  location,
  locale,
}: {
  location: (typeof locations)[number]
  locale: Locale
}) {
  const text = copy[locale].contact
  const city =
    locale === "bn" ? (location.id === "feni" ? "ফেনী" : "ঢাকা") : location.city
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    location.address
  )}`

  return (
    <article className="flex flex-col border border-ivory/15 bg-card/60 p-5 sm:p-6">
      <div className="flex items-center justify-between">
        <h3 className="font-display text-2xl tracking-tight text-ivory">
          {city}
        </h3>
        <MapPin aria-hidden="true" className="text-brand-lime" size={18} />
      </div>
      <p className="mt-4 min-h-12 text-sm leading-6 text-ivory/60" lang="en">
        {location.address}
      </p>
      <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 border-t border-ivory/10 pt-4">
        <WhatsAppButton
          className="min-h-10 px-3 text-[9px]"
          label="WhatsApp"
          locale={locale}
          message={
            locale === "bn"
              ? `${copy.bn.whatsapp.studio} ${city} স্টুডিও সম্পর্কে।`
              : `Hello Halal Shoot, I would like to inquire about the ${location.city} studio.`
          }
          variant="outline"
        />
        <a
          className="inline-flex min-h-10 items-center gap-2 font-mono text-[10px] tracking-[0.08em] text-ivory/70 uppercase hover:text-brand-lime focus-visible:outline-2 focus-visible:outline-brand-lime"
          href={mapUrl}
          rel="noopener noreferrer"
          target="_blank"
        >
          {text.directions} <ArrowUpRight aria-hidden="true" size={14} />
        </a>
        <a
          className="inline-flex min-h-10 items-center gap-2 font-mono text-[10px] tracking-[0.08em] text-ivory/70 uppercase hover:text-brand-lime focus-visible:outline-2 focus-visible:outline-brand-lime"
          href={buildTelUrl(location.phone)}
        >
          <Phone aria-hidden="true" size={13} /> {text.call}
        </a>
      </div>
      {location.outdoorAvailable && (
        <p className="mt-auto pt-3 font-mono text-[9px] tracking-[0.1em] text-brand-lime/75 uppercase">
          {text.outdoor}
        </p>
      )}
    </article>
  )
}

export function Contact({ locale }: { locale: Locale }) {
  const text = copy[locale].contact

  return (
    <section
      aria-labelledby="contact-title"
      className="border-b border-ivory/10 bg-[#080d0b] px-6 py-24 sm:px-10 sm:py-32 lg:px-16"
      id="contact"
    >
      <div className="mx-auto max-w-[1320px]">
        <SceneLabel number="05" sceneWord={locale === "bn" ? "দৃশ্য" : "Scene"}>
          {text.scene}
        </SceneLabel>
        <div className="grid gap-12 lg:grid-cols-[.9fr_1.1fr] lg:gap-20">
          <div>
            <h1
              className="max-w-2xl font-display text-5xl leading-[0.98] tracking-[-0.06em] text-ivory sm:text-7xl"
              id="contact-title"
            >
              {text.headlineFirst}
              <br />
              {text.headlineSecond}
            </h1>
            <p className="mt-6 max-w-lg text-sm leading-7 text-ivory/65">
              {text.description}
            </p>
            <div className="mt-8">
              <WhatsAppButton
                label={text.whatsappLabel}
                locale={locale}
                message={copy[locale].whatsapp.generic}
              />
            </div>
            <div className="mt-10 grid gap-3 border-t border-ivory/15 pt-5 text-sm">
              <a
                className="w-fit text-ivory/70 hover:text-brand-lime focus-visible:outline-2 focus-visible:outline-brand-lime"
                href={`mailto:${siteConfig.email}`}
                lang="en"
              >
                {siteConfig.email}
              </a>
              <a
                className="inline-flex w-fit items-center gap-2 text-ivory/70 hover:text-brand-lime focus-visible:outline-2 focus-visible:outline-brand-lime"
                href={buildTelUrl(siteConfig.phone)}
                lang="en"
              >
                <Phone aria-hidden="true" size={14} />
                {siteConfig.phone}
              </a>
            </div>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {locations.map((location) => (
              <LocationCard
                key={location.id}
                locale={locale}
                location={location}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
