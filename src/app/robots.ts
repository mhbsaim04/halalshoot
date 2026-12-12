import type { MetadataRoute } from "next"

export default function robots(): MetadataRoute.Robots {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
  const parsedSiteUrl = siteUrl ? new URL(siteUrl) : null
  const isLocalhost =
    parsedSiteUrl?.hostname === "localhost" ||
    parsedSiteUrl?.hostname === "127.0.0.1"

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // Development showcase route; returns 404 in production builds.
      disallow: "/dev/kit/",
    },
    ...(parsedSiteUrl && !isLocalhost
      ? { sitemap: new URL("/sitemap.xml", parsedSiteUrl).toString() }
      : {}),
  }
}
