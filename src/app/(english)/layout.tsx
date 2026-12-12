import type { Metadata } from "next"

import "../globals.css"
import { RootDocument } from "@/components/layout/root-document"

export const metadata: Metadata = {
  metadataBase: process.env.NEXT_PUBLIC_SITE_URL
    ? new URL(process.env.NEXT_PUBLIC_SITE_URL)
    : undefined,
  title: {
    default: "Halal Shoot",
    template: "%s | Halal Shoot",
  },
  description:
    "Shariah-compliant video production, studio rental, editing, podcast, and event coverage.",
  openGraph: {
    type: "website",
    locale: "en_BD",
    siteName: "Halal Shoot",
    title: "Halal Shoot — Where Creativity Meets Halal",
    description:
      "Creative, Shariah-compliant video solutions in Feni and Dhaka.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Halal Shoot — Where Creativity Meets Halal",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Halal Shoot — Where Creativity Meets Halal",
    description:
      "Creative, Shariah-compliant video solutions in Feni and Dhaka.",
    images: ["/opengraph-image"],
  },
}

export default function EnglishRootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <RootDocument>{children}</RootDocument>
}
