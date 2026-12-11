import type { MetadataRoute } from "next"

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL

  if (!siteUrl) return []

  const parsedSiteUrl = new URL(siteUrl)
  if (
    parsedSiteUrl.hostname === "localhost" ||
    parsedSiteUrl.hostname === "127.0.0.1"
  ) {
    return []
  }

  return ["", "services", "portfolio", "about", "contact"].map((path) => {
    const routePath = path ? `/${path}` : "/"

    return {
      url: new URL(routePath, parsedSiteUrl).toString(),
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: path ? 0.8 : 1,
    }
  })
}
