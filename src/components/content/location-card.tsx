import { Phone } from "lucide-react"

import { WhatsAppButton } from "@/components/integrations/whatsapp-button"
import { copy } from "@/content/copy"
import type { Location } from "@/lib/content-types"
import { buildMapsSearchUrl, buildTelUrl } from "@/lib/integrations"

/** Studio card with a search link to Google Maps. No map embed. */
export function LocationCard({ location }: { location: Location }) {
  const text = copy.contact
  const mapUrl = buildMapsSearchUrl(`Halal Shoot, ${location.address}`)

  return (
    <article className="flex flex-col border border-ivory/15 bg-card/60 p-5 sm:p-6">
      <h2 className="font-display text-2xl tracking-tight text-ivory">
        {location.city}
      </h2>
      <address
        className="mt-4 text-sm leading-6 text-ivory/60 not-italic"
        lang="en"
      >
        {location.address}
      </address>
      <p className="mt-4 text-sm leading-6 text-ivory/75">{location.note}</p>
      {location.officeHours && (
        <div className="mt-4">
          <h3 className="font-mono text-[9px] tracking-[0.12em] text-brand-lime uppercase">
            {text.officeHours}
          </h3>
          <dl className="mt-2 grid gap-1.5 text-xs text-ivory/65">
            {location.officeHours.map(({ days, hours }) => (
              <div className="grid grid-cols-[1fr_auto] gap-3" key={days}>
                <dt>{days}</dt>
                <dd className="text-right text-ivory/85">{hours}</dd>
              </div>
            ))}
          </dl>
        </div>
      )}
      <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 border-t border-ivory/10 pt-4">
        <WhatsAppButton
          className="min-h-10 px-3 text-[9px]"
          label="WhatsApp"
          message={`Hello Halal Shoot, I would like to inquire about the ${location.city} studio.`}
          variant="outline"
        />
        <a
          className="inline-flex min-h-12 items-center font-mono text-[10px] tracking-[0.08em] text-ivory/70 uppercase hover:text-brand-lime"
          href={mapUrl}
          rel="noopener noreferrer"
          target="_blank"
        >
          {text.openInMaps}
        </a>
        <a
          className="inline-flex min-h-12 items-center gap-2 font-mono text-[10px] tracking-[0.08em] text-ivory/70 uppercase hover:text-brand-lime"
          href={buildTelUrl(location.phone)}
        >
          <Phone aria-hidden="true" size={13} /> {text.call}
        </a>
      </div>
    </article>
  )
}
