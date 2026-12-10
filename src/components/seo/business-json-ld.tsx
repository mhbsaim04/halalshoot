import { locations } from "@/content/locations"
import { siteConfig } from "@/content/site"
import { socialLinks } from "@/content/social"

export function BusinessJsonLd() {
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        name: siteConfig.brandName,
        email: siteConfig.email,
        telephone: siteConfig.phone,
        sameAs: socialLinks.map((link) => link.href),
      },
      ...locations.map((location) => ({
        "@type": "LocalBusiness",
        name: `${siteConfig.brandName} - ${location.city} Studio`,
        telephone: location.phone,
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
