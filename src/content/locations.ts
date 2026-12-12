import { siteConfig } from "@/content/site"
import type { Location } from "@/lib/content-types"

export const locations: readonly Location[] = [
  {
    id: "feni",
    city: "Feni",
    address: "9th floor, Haji Siddique Square, Court Building Road, Feni 3900",
    email: siteConfig.email,
    phones: [
      { number: "01605958636", whatsapp: true },
      { number: "01816271003" },
    ],
    whatsapp: "01605958636",
    note: "Compact podcast and content studio. Outdoor shoots available.",
    headquarters: true,
    officeHours: [
      { days: "Monday–Thursday, Saturday–Sunday", hours: "10:00–22:30" },
      { days: "Friday", hours: "Closed" },
    ],
    outdoorAvailable: true,
  },
  {
    id: "dhaka",
    city: "Dhaka",
    address:
      "House #771, Ground Floor, Road #10, Avenue #06, Mirpur DOHS, Dhaka 1216",
    email: siteConfig.email,
    phones: [
      { number: "01605958636", whatsapp: true },
      { number: "01816271003" },
    ],
    whatsapp: "01605958636",
    note: "Compact podcast and content studio. Outdoor shoots available.",
    outdoorAvailable: true,
  },
]
