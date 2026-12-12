import { Phone } from "lucide-react"

import { LocationCard } from "@/components/content/location-card"
import { ContactBriefBuilder } from "@/components/sections/contact-brief-builder"
import { WhatsAppButton } from "@/components/integrations/whatsapp-button"
import { locations } from "@/content/locations"
import { socialLinks } from "@/content/social"
import { siteConfig } from "@/content/site"
import { buildTelUrl } from "@/lib/integrations"
import { copy } from "@/content/copy"

export function Contact() {
  const text = copy.contact

  return (
    <section
      aria-labelledby="contact-title"
      className="border-b border-ivory/10 bg-[#080d0b] px-6 py-24 sm:px-10 sm:py-32 lg:px-16"
      id="contact"
    >
      <div className="mx-auto max-w-[1320px]">
        <div className="mb-12 max-w-2xl">
          <h1
            className="font-display text-5xl leading-[0.98] tracking-[-0.06em] text-ivory sm:text-7xl"
            id="contact-title"
          >
            {text.headlineFirst}
            <br />
            {text.headlineSecond}
          </h1>
          <p className="mt-6 text-sm leading-7 text-ivory/65">
            {text.description}
          </p>
        </div>
        <ContactBriefBuilder />
        <div className="mt-14 grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="grid content-start gap-10">
            <section aria-labelledby="contact-direct-title">
              <h2 className="credits-heading" id="contact-direct-title">
                {text.directContact}
              </h2>
              <div className="grid justify-items-start gap-4">
                <a
                  className="text-sm text-ivory/70 hover:text-brand-lime focus-visible:outline-2 focus-visible:outline-brand-lime"
                  href={`mailto:${siteConfig.email}`}
                  lang="en"
                >
                  {siteConfig.email}
                </a>
                <a
                  className="inline-flex items-center gap-2 text-sm text-ivory/70 hover:text-brand-lime focus-visible:outline-2 focus-visible:outline-brand-lime"
                  href={buildTelUrl(siteConfig.phone)}
                  lang="en"
                >
                  <Phone aria-hidden="true" size={14} />
                  {siteConfig.phone}
                </a>
                <WhatsAppButton
                  className="min-h-10 px-4 text-[10px]"
                  label={text.whatsappLabel}
                  message={copy.whatsapp.generic}
                  variant="outline"
                />
              </div>
            </section>
            <nav aria-label={text.follow}>
              <h2 className="credits-heading">{text.follow}</h2>
              <ul className="flex flex-wrap gap-x-5 gap-y-3">
                {socialLinks.map((social) => (
                  <li key={social.id}>
                    <a
                      className="text-sm text-ivory/65 hover:text-brand-lime focus-visible:outline-2 focus-visible:outline-brand-lime"
                      href={social.href}
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      {social.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
          <div className="grid content-start gap-3 sm:grid-cols-2">
            {locations.map((location) => (
              <LocationCard key={location.id} location={location} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
