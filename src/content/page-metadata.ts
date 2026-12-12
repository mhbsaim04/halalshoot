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
  home: "Creative. Halal. Growth.",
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
    },
    twitter: {
      card: "summary_large_image",
      title: titles[route],
      description: descriptions[route],
    },
  }
}
