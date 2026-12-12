import type { Metadata } from "next"

export type SiteRoute = "home" | "services" | "portfolio" | "about" | "contact"

const paths: Record<SiteRoute, string> = {
  home: "",
  services: "/services",
  portfolio: "/portfolio",
  about: "/about",
  contact: "/contact",
}

const titles: Record<SiteRoute, string> = {
  // The home page shares its segment with the root layout, so the title
  // template does not apply there; carry the full brand title explicitly.
  home: "Halal Shoot | Creative. Halal. Growth.",
  services: "Video Production Services",
  portfolio: "Selected Video Projects",
  about: "About Halal Shoot",
  contact: "Contact Halal Shoot",
}

const descriptions: Record<SiteRoute, string> = {
  home: "Creative, Shariah-compliant video solutions in Feni and Dhaka.",
  services:
    "Studio rental, video production, podcast, event coverage, editing, and social media support in Feni and Dhaka.",
  portfolio:
    "Explore video projects produced by Halal Shoot for businesses and organizations.",
  about:
    "Halal Shoot is a video production service platform that empowers brands and organizations through halal media.",
  contact:
    "Contact Halal Shoot in Feni or Dhaka about video production and studio rental.",
}

const socialImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "Halal Shoot — Where Creativity Meets Halal",
} as const

export function getPageMetadata(route: SiteRoute): Metadata {
  return {
    title: titles[route],
    description: descriptions[route],
    alternates: {
      canonical: paths[route] || "/",
    },
    openGraph: {
      type: "website",
      locale: "en_BD",
      siteName: "Halal Shoot",
      title: titles[route],
      description: descriptions[route],
      images: [socialImage],
    },
    twitter: {
      card: "summary_large_image",
      title: titles[route],
      description: descriptions[route],
      images: [socialImage.url],
    },
  }
}
