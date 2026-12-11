import type { Metadata } from "next"

import type { Locale } from "@/content/locales"

export type SiteRoute = "home" | "services" | "portfolio" | "about" | "contact"

const paths: Record<SiteRoute, string> = {
  home: "",
  services: "/services",
  portfolio: "/portfolio",
  about: "/about",
  contact: "/contact",
}

const titles: Record<Locale, Record<SiteRoute, string>> = {
  en: {
    home: "Creative. Halal. Growth.",
    services: "Video Production Services",
    portfolio: "Selected Video Projects",
    about: "About Halal Shoot",
    contact: "Contact Halal Shoot",
  },
  bn: {
    home: "সৃজনশীল। হালাল। উন্নতি।",
    services: "ভিডিও প্রোডাকশন সেবা",
    portfolio: "নির্বাচিত ভিডিও প্রজেক্ট",
    about: "হালাল শুট সম্পর্কে",
    contact: "হালাল শুটের সঙ্গে যোগাযোগ",
  },
}

const descriptions: Record<Locale, Record<SiteRoute, string>> = {
  en: {
    home: "Creative, Shariah-compliant video solutions in Feni and Dhaka.",
    services:
      "Studio rental, video production, podcast, event coverage, editing, and social media support in Feni and Dhaka.",
    portfolio:
      "Explore video projects produced by Halal Shoot for businesses and organizations.",
    about:
      "Learn about Halal Shoot and its Shariah-compliant video production approach.",
    contact:
      "Contact Halal Shoot in Feni or Dhaka about video production and studio rental.",
  },
  bn: {
    home: "ফেনী ও ঢাকায় সৃজনশীল, শরিয়াহসম্মত ভিডিও সমাধান।",
    services:
      "ফেনী ও ঢাকায় স্টুডিও ভাড়া, ভিডিও প্রোডাকশন, পডকাস্ট, ইভেন্ট কভারেজ, এডিটিং ও সোশ্যাল মিডিয়া সহায়তা।",
    portfolio:
      "ব্যবসা প্রতিষ্ঠান ও বিভিন্ন সংস্থার জন্য হালাল শুটের তৈরি ভিডিও প্রজেক্ট দেখুন।",
    about: "হালাল শুট এবং তাদের শরিয়াহসম্মত ভিডিও প্রোডাকশন পদ্ধতি সম্পর্কে জানুন।",
    contact:
      "ভিডিও প্রোডাকশন ও স্টুডিও ভাড়া সম্পর্কে ফেনী বা ঢাকায় হালাল শুটের সঙ্গে যোগাযোগ করুন।",
  },
}

export function getPageMetadata(route: SiteRoute, locale: Locale): Metadata {
  const enPath = paths[route] || "/"
  const bnPath = `/bn${paths[route]}`
  const canonicalPath = locale === "bn" ? bnPath : enPath

  return {
    title: titles[locale][route],
    description: descriptions[locale][route],
    alternates: {
      canonical: canonicalPath,
      languages: {
        en: enPath,
        bn: bnPath,
        "x-default": enPath,
      },
    },
    openGraph: {
      type: "website",
      locale: locale === "bn" ? "bn_BD" : "en_BD",
      siteName: "Halal Shoot",
      title: titles[locale][route],
      description: descriptions[locale][route],
    },
    twitter: {
      card: "summary_large_image",
      title: titles[locale][route],
      description: descriptions[locale][route],
    },
  }
}
