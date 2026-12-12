import { ArrowUpRight, Mail, MapPin } from "lucide-react"

import { BrandMark } from "@/components/brand/brand-mark"
import { PhoneLink } from "@/components/content/phone-link"
import { WhatsAppButton } from "@/components/integrations/whatsapp-button"
import { copy } from "@/content/copy"
import type { Location } from "@/lib/content-types"
import { buildMapsSearchUrl } from "@/lib/integrations"
import { cn } from "@/lib/utils"

interface LocationCardProps {
  location: Location
  headingLevel?: "h2" | "h3"
  className?: string
}

/** Studio card. The head office is featured and every card carries the studio email. */
export function LocationCard({
  location,
  headingLevel = "h2",
  className,
}: LocationCardProps) {
  const text = copy.contact
  const mapUrl =
    location.googleMapsUrl ??
    buildMapsSearchUrl(`Halal Shoot, ${location.address}`)
  const featured = Boolean(location.headquarters)
  const Heading = headingLevel

  return (
    <article
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-2xl border p-5 transition duration-300 sm:p-6",
        featured
          ? "border-brand-lime/35 bg-[radial-gradient(ellipse_at_12%_0%,#183329_0%,#0a120f_55%,#070c0a_100%)] shadow-[0_30px_80px_-50px_rgba(0,0,0,0.95)]"
          : "border-ivory/12 bg-ivory/[0.025] hover:border-ivory/25 hover:bg-ivory/[0.04]",
        className
      )}
    >
      {featured && (
        <BrandMark
          className="pointer-events-none absolute -top-14 -right-10 size-48 opacity-25 select-none"
          variant="clapperboard"
        />
      )}

      <div className="relative flex items-start justify-between gap-3">
        <div>
          <p className="font-mono text-[9px] tracking-[0.16em] text-ivory/40 uppercase">
            {text.studio}
          </p>
          <Heading
            className={cn(
              "mt-1.5 font-display tracking-[-0.02em] text-ivory",
              featured ? "text-3xl sm:text-4xl" : "text-2xl"
            )}
          >
            {location.city}
          </Heading>
        </div>
        {featured && (
          <span className="shrink-0 rounded-full bg-brand-lime px-2.5 py-1 font-mono text-[9px] tracking-[0.1em] text-brand-teal uppercase">
            {text.headquarters}
          </span>
        )}
      </div>

      <address
        className="relative mt-4 flex items-start gap-2.5 text-sm leading-6 text-ivory/60 not-italic"
        lang="en"
      >
        <MapPin
          aria-hidden="true"
          className="mt-1 size-3.5 shrink-0 text-brand-lime/80"
        />
        <span>{location.address}</span>
      </address>

      <a
        className="relative mt-3 inline-flex items-center gap-2.5 self-start text-sm text-ivory/75 transition-colors hover:text-brand-lime focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-lime"
        href={`mailto:${location.email}`}
        lang="en"
      >
        <Mail
          aria-hidden="true"
          className="size-3.5 shrink-0 text-brand-lime/80"
        />
        <span className="break-all">{location.email}</span>
      </a>

      <p className="relative mt-4 text-sm leading-6 text-ivory/60">
        {location.note}
      </p>

      {location.officeHours && (
        <div className="relative mt-4">
          <h4 className="font-mono text-[9px] tracking-[0.12em] text-brand-lime uppercase">
            {text.officeHours}
          </h4>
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

      <div className="relative mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-ivory/10 pt-4">
        <WhatsAppButton
          className="min-h-10 px-3 text-[9px]"
          label="WhatsApp"
          message={`Hello Halal Shoot, I would like to inquire about the ${location.city} studio.`}
          variant="outline"
        />
        <a
          className="inline-flex min-h-12 items-center gap-1.5 font-mono text-[10px] tracking-[0.08em] text-ivory/70 uppercase transition-colors hover:text-brand-lime"
          href={mapUrl}
          rel="noopener noreferrer"
          target="_blank"
        >
          {text.openInMaps}
          <ArrowUpRight aria-hidden="true" className="size-3.5" />
        </a>
        {location.phones.map((entry) => (
          <PhoneLink
            className="inline-flex min-h-12 items-center gap-2 font-mono text-[10px] tracking-[0.08em] text-ivory/70 uppercase transition-colors hover:text-brand-lime"
            entry={entry}
            iconClassName="size-3.5 shrink-0"
            key={entry.number}
          />
        ))}
      </div>
    </article>
  )
}
