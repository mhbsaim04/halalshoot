import { Headphones } from "lucide-react"

import { Reveal } from "@/components/creative/reveal"
import {
  ServicesList,
  type ServiceGroup,
} from "@/components/sections/services-list"
import { copy } from "@/content/copy"
import { services } from "@/content/services"
import type { ServiceId } from "@/lib/content-types"

const groupDefinitions: readonly {
  id: ServiceGroup["id"]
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

  return (
    <section
      aria-labelledby="services-title"
      className="border-b border-ivory/10 px-6 py-24 sm:px-10 sm:py-32 lg:px-16"
      id="services"
    >
      <div className="mx-auto grid max-w-[1320px] gap-12 lg:grid-cols-[0.78fr_1.22fr] lg:items-start lg:gap-16 xl:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Reveal>
            <h1
              className="max-w-xl font-display text-4xl leading-[1.02] tracking-[-0.05em] text-ivory sm:text-5xl lg:text-6xl"
              id="services-title"
            >
              {text.title}
            </h1>
            <p className="mt-5 max-w-md text-sm leading-7 text-ivory/65 sm:text-base">
              {text.description}
            </p>
            <div className="mt-8 flex items-center gap-3 border-t border-ivory/12 pt-5 text-xs text-ivory/55">
              <Headphones
                aria-hidden="true"
                className="shrink-0 text-brand-lime"
                size={16}
              />
              <span>{text.closing}</span>
            </div>
          </Reveal>
        </div>

        <ServicesList groups={serviceGroups} />
      </div>
    </section>
  )
}
