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

  return [
    ...["", "services", "portfolio", "about", "contact"].flatMap((path) => {
      const englishPath = path ? `/${path}` : "/"
      const bengaliPath = path ? `/bn/${path}` : "/bn"

      return [
        {
          url: new URL(englishPath, parsedSiteUrl).toString(),
          lastModified: new Date(),
          changeFrequency: "monthly" as const,
          priority: path ? 0.8 : 1,
          alternates: {
            languages: {
              en: new URL(englishPath, parsedSiteUrl).toString(),
              bn: new URL(bengaliPath, parsedSiteUrl).toString(),
            },
          },
        },
        {
          url: new URL(bengaliPath, parsedSiteUrl).toString(),
          lastModified: new Date(),
          changeFrequency: "monthly" as const,
          priority: path ? 0.7 : 0.9,
          alternates: {
            languages: {
              en: new URL(englishPath, parsedSiteUrl).toString(),
              bn: new URL(bengaliPath, parsedSiteUrl).toString(),
            },
          },
        },
      ]
    }),
  ]
}
