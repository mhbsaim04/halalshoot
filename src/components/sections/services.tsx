import { Phone } from "lucide-react"

import { BrandMark } from "@/components/brand/brand-mark"
import { Reveal } from "@/components/creative/reveal"
import { WhatsAppButton } from "@/components/integrations/whatsapp-button"
import {
  ServicesList,
  type ServiceGroup,
} from "@/components/sections/services-list"
import { copy } from "@/content/copy"
import { services } from "@/content/services"
import { siteConfig } from "@/content/site"
import type { ServiceGroupId, ServiceId } from "@/lib/content-types"
import { buildTelUrl } from "@/lib/integrations"

const groupDefinitions: readonly {
  id: ServiceGroupId
  serviceIds: readonly ServiceId[]
}[] = [
  {
    id: "studios",
    serviceIds: ["studio-rental", "equipment-rental"],
  },
  {
    id: "production",
    serviceIds: ["shooting-services", "full-production", "event-highlights"],
  },
  {
    id: "post-production",
    serviceIds: ["pre-post-production"],
  },
  {
    id: "podcast",
    serviceIds: ["podcast-production"],
  },
  {
    id: "growth",
    serviceIds: ["facebook-ads", "monthly-social-media"],
  },
]

const serviceMap = new Map(services.map((service) => [service.id, service]))

const orderedIds = groupDefinitions.flatMap((group) => group.serviceIds)
const indexById = new Map(orderedIds.map((id, index) => [id, index]))

const serviceGroups: readonly ServiceGroup[] = groupDefinitions.map(
  (definition) => {
    const groupCopy = copy.services.groups[definition.id]
    const items = definition.serviceIds.flatMap((id) => {
      const service = serviceMap.get(id)
      const index = indexById.get(id)
      if (!service || index === undefined) return []
      return [{ service, index }]
    })

    return {
      id: definition.id,
      label: groupCopy.label,
      badge: "badge" in groupCopy ? groupCopy.badge : undefined,
      items,
    }
  }
)

export function Services() {
  const text = copy.services
  const titleWords = text.title.split(" ")
  const titleHead = titleWords.slice(0, -1).join(" ")
  const titleTail = titleWords.at(-1) ?? ""
  const primaryPhone = siteConfig.phones[0]

  return (
    <section
      aria-labelledby="services-title"
      className="relative overflow-hidden border-b border-ivory/10 bg-[#080d0b] px-6 py-24 sm:px-10 sm:py-32 lg:px-16"
      id="services"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -right-24 size-[28rem] rounded-full bg-brand-lime/[0.07] blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 -left-40 size-[30rem] rounded-full bg-brand-lime/[0.04] blur-[130px]"
      />

      <div className="relative mx-auto max-w-[1320px]">
        <BrandMark
          className="pointer-events-none absolute top-2 right-0 size-52 opacity-[0.16] select-none sm:size-72"
          variant="clapperboard"
        />
        <div className="relative mb-8 max-w-3xl">
          <p className="mb-4 flex items-center gap-2.5 font-mono text-[10px] tracking-[0.2em] text-brand-lime uppercase">
            <span aria-hidden="true" className="h-px w-8 bg-brand-lime/70" />
            {text.eyebrow}
          </p>
          <h1
            className="font-display text-5xl leading-[0.98] tracking-[-0.04em] text-ivory sm:text-6xl lg:text-7xl"
            id="services-title"
          >
            {titleHead}{" "}
            <span className="text-brand-lime italic">{titleTail}</span>
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-6 text-ivory/60">
            {text.description}
          </p>
          <ul className="mt-5 flex flex-wrap gap-2">
            <li className="rounded-full border border-ivory/15 bg-ivory/[0.04] px-3.5 py-1.5 font-mono text-[10px] tracking-[0.08em] text-ivory/75 uppercase">
              <span className="text-brand-lime tabular-nums">
                {services.length}
              </span>{" "}
              {text.servicesLabel}
            </li>
            <li className="rounded-full border border-ivory/15 bg-ivory/[0.04] px-3.5 py-1.5 font-mono text-[10px] tracking-[0.08em] text-ivory/75 uppercase">
              <span className="text-brand-lime tabular-nums">
                {serviceGroups.length}
              </span>{" "}
              {text.disciplinesLabel}
            </li>
            <li className="rounded-full border border-ivory/15 bg-ivory/[0.04] px-3.5 py-1.5 font-mono text-[10px] tracking-[0.08em] text-ivory/75 uppercase">
              {copy.services.groups.studios.badge}
            </li>
          </ul>
        </div>

        <ServicesList groups={serviceGroups} />

        <Reveal>
          <div className="mt-14 overflow-hidden rounded-3xl border border-brand-lime/25 bg-[radial-gradient(ellipse_at_10%_0%,#183329_0%,#0a120f_55%,#070c0a_100%)] p-6 sm:p-9">
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between md:gap-10">
              <div>
                <p className="font-mono text-[10px] tracking-[0.2em] text-brand-lime/80 uppercase">
                  Halal Shoot / {text.servicesLabel}
                </p>
                <p className="mt-3 font-display text-2xl leading-tight tracking-[-0.02em] text-ivory sm:text-3xl">
                  {text.closingTitle}
                </p>
                <p className="mt-2 max-w-md text-sm leading-6 text-ivory/60">
                  {text.closingBody}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <WhatsAppButton
                  className="min-h-12"
                  label={text.closingCta}
                  message={text.closingMessage}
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
