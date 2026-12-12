import type { SiteConfig } from "@/lib/content-types"

export const siteConfig: SiteConfig = {
  brandName: "Halal Shoot",
  tagline: "Halal Shoot – Where Creativity Meets Halal",
  tagWords: ["Creative", "Halal", "Growth"],
  whatsappNumber: "01605958636",
  email: "shoothalal@gmail.com",
  phones: [
    { number: "01605958636", whatsapp: true },
    { number: "01816271003" },
  ],
  heroPromoVideo: "/assets/HSpromo.mp4",
  showreel: {
    enabled: true,
    src: "/assets/Outro.mp4",
  },
}
