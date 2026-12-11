import type { Metadata } from "next"

import "../globals.css"
import { RootDocument } from "@/components/layout/root-document"

export const metadata: Metadata = {
  metadataBase: process.env.NEXT_PUBLIC_SITE_URL
    ? new URL(process.env.NEXT_PUBLIC_SITE_URL)
    : undefined,
  title: {
    default: "হালাল শুট",
    template: "%s | Halal Shoot",
  },
  description:
    "ফেনী ও ঢাকায় শরিয়াহসম্মত ভিডিও প্রোডাকশন, স্টুডিও ভাড়া, এডিটিং, পডকাস্ট ও ইভেন্ট কভারেজ।",
  openGraph: {
    type: "website",
    locale: "bn_BD",
    siteName: "Halal Shoot",
    title: "হালাল শুট — সৃজনশীলতার সাথে হালাল",
    description: "ফেনী ও ঢাকায় সৃজনশীল, শরিয়াহসম্মত ভিডিও সমাধান।",
  },
  twitter: {
    card: "summary_large_image",
    title: "হালাল শুট — সৃজনশীলতার সাথে হালাল",
    description: "ফেনী ও ঢাকায় সৃজনশীল, শরিয়াহসম্মত ভিডিও সমাধান।",
  },
}

export default function BengaliRootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <RootDocument locale="bn">{children}</RootDocument>
}
