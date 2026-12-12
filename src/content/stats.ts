import type { Stat } from "@/lib/content-types"

// Figures supplied and confirmed for publication by Halal Shoot.
export const stats: readonly Stat[] = [
  {
    id: "views",
    value: "50M+",
    label: "Overall views",
    icon: "views",
    source: "Our content & social media",
    visible: true,
  },
  {
    id: "brands",
    value: "60+",
    label: "Brands & clients",
    icon: "brands",
    source: "Brands we've worked with",
    visible: true,
  },
  {
    id: "content",
    value: "500+",
    label: "Content produced",
    icon: "content",
    source: "Produced by Halal Shoot",
    visible: true,
  },
  {
    id: "edited",
    value: "1000+",
    label: "Edited services",
    icon: "edited",
    source: "Editing services delivered",
    visible: true,
  },
]
