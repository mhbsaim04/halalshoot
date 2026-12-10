import type { Stat } from "@/lib/content-types"

// TODO(content): Confirm values and source before making any statistic visible.
export const stats: readonly Stat[] = [
  {
    id: "views",
    value: "500M+",
    label: "Views generated",
    visible: false,
  },
  {
    id: "brands",
    value: "200+",
    label: "Brands and clients",
    visible: false,
  },
  {
    id: "content",
    value: "200+",
    label: "Content produced",
    visible: false,
  },
  {
    id: "edited",
    value: "400+",
    label: "Edited services",
    visible: false,
  },
]
