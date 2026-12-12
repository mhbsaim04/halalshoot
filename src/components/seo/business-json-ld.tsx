import { companyEmployees, companyProfile } from "@/content/company"
import { locations } from "@/content/locations"
import { siteConfig } from "@/content/site"
import { socialLinks } from "@/content/social"

export function BusinessJsonLd() {
  const industry = companyProfile.find((fact) => fact.id === "industry")?.value
  const founded = companyProfile.find((fact) => fact.id === "founded")?.value

  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        name: siteConfig.brandName,
        email: siteConfig.email,
        telephone: siteConfig.phones.map((entry) => entry.number),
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
        telephone: location.phones.map((entry) => entry.number),
        address: {
          "@type": "PostalAddress",
          streetAddress: location.address,
          addressLocality: location.city,
          addressCountry: "BD",
        },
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
