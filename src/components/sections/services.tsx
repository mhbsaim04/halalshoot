import Image from "next/image"
import {
  Aperture,
  Camera,
  Clapperboard,
  Headphones,
  Lightbulb,
  Mic2,
  Megaphone,
  Scissors,
  Share2,
} from "lucide-react"

import { SceneLabel } from "@/components/brand/scene-label"
import { WhatsAppButton } from "@/components/integrations/whatsapp-button"
import { services } from "@/content/services"
import { copy, type Locale } from "@/content/locales"
import type { Service } from "@/lib/content-types"

const serviceIcons: Record<Service["icon"], typeof Aperture> = {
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

function ServiceCard({
  service,
  index,
  locale,
}: {
  service: Service
  index: number
  locale: Locale
}) {
  const Icon = serviceIcons[service.icon]
  const text = copy[locale].services
  const serviceCopy = text.items[service.id]
  const details = locale === "bn" ? serviceCopy.details : service.details
  const packageDetails =
    locale === "bn" && serviceCopy.packageDetails.length
      ? serviceCopy.packageDetails
      : service.packageDetails

  return (
    <article className="service-row group border-t border-ivory/15 py-6 sm:py-7">
      <div className="grid gap-5 md:grid-cols-[3.5rem_1fr_auto] md:items-start md:gap-8">
        <span className="font-mono text-xs text-ivory/35">0{index + 1}</span>
        <div>
          <div className="flex items-start gap-4">
            <Icon
              aria-hidden="true"
              className="mt-1 shrink-0 text-brand-lime"
              size={20}
              strokeWidth={1.5}
            />
            <div className="min-w-0 flex-1">
              <h3 className="font-display text-xl tracking-tight text-ivory sm:text-2xl">
                {serviceCopy.title}
              </h3>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-ivory/65">
                {serviceCopy.description}
              </p>
              {service.price && (
                <p className="mt-4 font-mono text-sm text-brand-lime">
                  {locale === "bn" && service.id === "studio-rental"
                    ? "৳১,৯৯৯ / ১ ঘণ্টা"
                    : service.price}
                </p>
              )}
              {(service.packageDetails ||
                service.details ||
                service.process) && (
                <details className="mt-4 max-w-xl">
                  <summary className="w-fit cursor-pointer font-mono text-[10px] tracking-[0.12em] text-ivory/55 uppercase marker:text-brand-lime hover:text-brand-lime focus-visible:outline-2 focus-visible:outline-brand-lime">
                    {text.details}
                  </summary>
                  {details && (
                    <ul className="mt-3 grid gap-2 pl-4 text-xs leading-5 text-ivory/65 marker:text-brand-lime sm:grid-cols-2">
                      {details.map((detail) => (
                        <li key={detail}>{detail}</li>
                      ))}
                    </ul>
                  )}
                  {service.process && (
                    <ol className="mt-3 grid list-decimal gap-2 pl-4 text-xs leading-5 text-ivory/65 marker:text-brand-lime">
                      {service.process.map((step) => (
                        <li key={step}>{step}</li>
                      ))}
                    </ol>
                  )}
                  {packageDetails && (
                    <ul className="mt-3 grid gap-2 pl-4 text-xs leading-5 text-ivory/65 marker:text-brand-lime sm:grid-cols-2">
                      {packageDetails.map((detail) => (
                        <li key={detail}>{detail}</li>
                      ))}
                    </ul>
                  )}
                </details>
              )}
            </div>
          </div>
          {service.image && (
            <div className="relative mt-5 aspect-[16/7] max-w-2xl overflow-hidden border border-ivory/10 bg-card sm:ml-9">
              <Image
                alt={`${serviceCopy.title} details`}
                className="object-contain"
                fill
                sizes="(max-width: 768px) 100vw, 680px"
                src={service.image}
              />
            </div>
          )}
        </div>
        <WhatsAppButton
          className="min-h-10 justify-self-start md:mt-1"
          label={text.inquire}
          locale={locale}
          message={
            locale === "bn"
              ? `${copy.bn.whatsapp.service} ${serviceCopy.title}. ${text.whatsapp}`
              : `${service.whatsappMessage} ${text.whatsapp}`
          }
          variant="outline"
        />
      </div>
    </article>
  )
}

export function Services({ locale }: { locale: Locale }) {
  const text = copy[locale].services

  return (
    <section
      aria-labelledby="services-title"
      className="border-b border-ivory/10 px-6 py-24 sm:px-10 sm:py-32 lg:px-16"
      id="services"
    >
      <div className="mx-auto max-w-[1320px]">
        <SceneLabel number="02" sceneWord={locale === "bn" ? "দৃশ্য" : "Scene"}>
          {text.scene}
        </SceneLabel>
        <div className="mb-12 grid gap-5 md:grid-cols-[1.1fr_.9fr] md:items-end">
          <h1
            className="max-w-3xl font-display text-4xl leading-[1.02] tracking-[-0.05em] text-ivory sm:text-6xl"
            id="services-title"
          >
            {text.title}
          </h1>
          <p className="max-w-lg text-sm leading-6 text-ivory/65 md:justify-self-end">
            {text.description}
          </p>
        </div>
        <div className="border-b border-ivory/15">
          {services.map((service, index) => (
            <ServiceCard
              index={index}
              key={service.id}
              locale={locale}
              service={service}
            />
          ))}
        </div>
        <div className="mt-8 flex items-center gap-3 text-xs text-ivory/50">
          <Headphones
            aria-hidden="true"
            className="text-brand-lime"
            size={16}
          />
          <span>{text.closing}</span>
        </div>
      </div>
    </section>
  )
}
