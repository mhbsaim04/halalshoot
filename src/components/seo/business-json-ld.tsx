import { companyEmployees, companyProfile } from "@/content/company"
import { locations } from "@/content/locations"
import { siteConfig } from "@/content/site"
import { socialLinks } from "@/content/social"
import { normalizeBangladeshPhoneNumber } from "@/lib/integrations"
import type { Location } from "@/lib/content-types"

function publicSiteUrl(): string | undefined {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
  if (!siteUrl) return undefined

  const parsed = new URL(siteUrl)
  if (parsed.hostname === "localhost" || parsed.hostname === "127.0.0.1") {
    return undefined
  }

  return parsed.toString()
}

function intlPhone(number: string): string {
  return `+${normalizeBangladeshPhoneNumber(number)}`
}

function postalAddress(location: Location) {
  // Location addresses end with "<City> <postcode>", e.g. "Feni 3900".
  const match = /^(.*),\s*([^,]+)\s+(\d{4})$/.exec(location.address)

  return {
    "@type": "PostalAddress",
    streetAddress: match ? match[1] : location.address,
    addressLocality: location.city,
    ...(match ? { postalCode: match[3] } : {}),
    addressCountry: "BD",
  }
}

export function BusinessJsonLd() {
  const industry = companyProfile.find((fact) => fact.id === "industry")?.value
  const founded = companyProfile.find((fact) => fact.id === "founded")?.value
  const url = publicSiteUrl()

  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        name: siteConfig.brandName,
        ...(url ? { url } : {}),
        email: siteConfig.email,
        telephone: siteConfig.phones.map((entry) => intlPhone(entry.number)),
        areaServed: [...locations.map((location) => location.city), "Bangladesh"],
        sameAs: socialLinks.map((link) => link.href),
        ...(industry ? { industry } : {}),
        ...(founded ? { foundingDate: founded } : {}),
        numberOfEmployees: {
          "@type": "QuantitativeValue",
          minValue: companyEmployees.min,
          maxValue: companyEmployees.max,
        },
      },
      ...locations.map((location) => ({
        "@type": "LocalBusiness",
        name: `${siteConfig.brandName} - ${location.city} Studio`,
        ...(url ? { url } : {}),
        email: location.email,
        telephone: location.phones.map((entry) => intlPhone(entry.number)),
        address: postalAddress(location),
      })),
    ],
  }

  return (
    <script
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
      type="application/ld+json"
    />
  )
}
