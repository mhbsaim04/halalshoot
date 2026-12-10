import { ArrowUpRight, MapPin, Phone } from "lucide-react"

import { SceneLabel } from "@/components/brand/scene-label"
import { WhatsAppButton } from "@/components/integrations/whatsapp-button"
import { locations } from "@/content/locations"
import { siteConfig } from "@/content/site"
import { buildTelUrl } from "@/lib/integrations"

function LocationCard({ location }: { location: (typeof locations)[number] }) {
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    location.address
  )}`

  return (
    <article className="border-ivory/15 flex flex-col border bg-card/60 p-5 sm:p-6">
      <div className="flex items-center justify-between">
        <h3 className="text-ivory font-display text-2xl tracking-tight">
          {location.city}
        </h3>
        <MapPin aria-hidden="true" className="text-brand-lime" size={18} />
      </div>
      <p className="text-ivory/60 mt-4 min-h-12 text-sm leading-6">
        {location.address}
      </p>
      <div className="border-ivory/10 mt-6 flex flex-wrap gap-x-5 gap-y-2 border-t pt-4">
        <WhatsAppButton
          className="min-h-10 px-3 text-[9px]"
          label="WhatsApp"
          message={`Hello Halal Shoot, I would like to inquire about the ${location.city} studio.`}
          variant="outline"
        />
        <a
          className="text-ivory/70 inline-flex min-h-10 items-center gap-2 font-mono text-[10px] tracking-[0.08em] uppercase hover:text-brand-lime focus-visible:outline-2 focus-visible:outline-brand-lime"
          href={mapUrl}
          rel="noopener noreferrer"
          target="_blank"
        >
          Directions <ArrowUpRight aria-hidden="true" size={14} />
        </a>
        <a
          className="text-ivory/70 inline-flex min-h-10 items-center gap-2 font-mono text-[10px] tracking-[0.08em] uppercase hover:text-brand-lime focus-visible:outline-2 focus-visible:outline-brand-lime"
          href={buildTelUrl(location.phone)}
        >
          <Phone aria-hidden="true" size={13} /> Call studio
        </a>
      </div>
      {location.outdoorAvailable && (
        <p className="mt-auto pt-3 font-mono text-[9px] tracking-[0.1em] text-brand-lime/75 uppercase">
          Outdoor shoots available
        </p>
      )}
    </article>
  )
}

export function Contact() {
  return (
    <section
      aria-labelledby="contact-title"
      className="border-ivory/10 border-b bg-[#080d0b] px-6 py-24 sm:px-10 sm:py-32 lg:px-16"
      id="contact"
    >
      <div className="mx-auto max-w-[1320px]">
        <SceneLabel number="05">Make It Happen</SceneLabel>
        <div className="grid gap-12 lg:grid-cols-[.9fr_1.1fr] lg:gap-20">
          <div>
            <h2
              className="text-ivory max-w-2xl font-display text-5xl leading-[0.98] tracking-[-0.06em] sm:text-7xl"
              id="contact-title"
            >
              Have a story
              <br />
              to tell?
            </h2>
            <p className="text-ivory/65 mt-6 max-w-lg text-sm leading-7">
              Tell us what you&apos;re working on. We&apos;ll help you find the
              right frame.
            </p>
            <div className="mt-8">
              <WhatsAppButton
                label="Message us on WhatsApp"
                message="Hello Halal Shoot, I would like to discuss a project."
              />
            </div>
            <div className="border-ivory/15 mt-10 grid gap-3 border-t pt-5 text-sm">
              <a
                className="text-ivory/70 w-fit hover:text-brand-lime focus-visible:outline-2 focus-visible:outline-brand-lime"
                href={`mailto:${siteConfig.email}`}
              >
                {siteConfig.email}
              </a>
              <a
                className="text-ivory/70 inline-flex w-fit items-center gap-2 hover:text-brand-lime focus-visible:outline-2 focus-visible:outline-brand-lime"
                href={buildTelUrl(siteConfig.phone)}
              >
                <Phone aria-hidden="true" size={14} />
                {siteConfig.phone}
              </a>
            </div>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {locations.map((location) => (
              <LocationCard key={location.id} location={location} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
