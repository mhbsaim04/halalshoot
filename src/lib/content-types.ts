export type PortfolioCategory =
  | "Events"
  | "Commercial"
  | "Real Estate"
  | "Podcast"
  | "Islamic"
  | "Personal Branding"
  | "Institutional"

export const portfolioCategories = [
  "All",
  "Events",
  "Commercial",
  "Real Estate",
  "Podcast",
  "Islamic",
  "Personal Branding",
  "Institutional",
] as const

export type PortfolioCategoryFilter = (typeof portfolioCategories)[number]

export type ServiceId =
  | "studio-rental"
  | "shooting-services"
  | "full-production"
  | "pre-post-production"
  | "podcast-production"
  | "equipment-rental"
  | "event-highlights"
  | "facebook-ads"
  | "monthly-social-media"

export interface ServiceMedia {
  src: string
  alt: string
  title?: string
}

export interface Service {
  id: ServiceId
  title: string
  description: string
  image?: string
  gallery?: readonly ServiceMedia[]
  price?: string
  details?: readonly string[]
  process?: readonly string[]
  packageDetails?: readonly string[]
  icon:
    | "studio"
    | "camera"
    | "production"
    | "editing"
    | "podcast"
    | "equipment"
    | "event"
    | "ads"
    | "social"
  whatsappMessage: string
}

export type VideoSource = "youtube"
export const portfolioWorkTypes = ["production", "editing"] as const
export type PortfolioWorkType = (typeof portfolioWorkTypes)[number]

export interface PortfolioItem {
  id: string
  title: string
  category: PortfolioCategory
  workType: PortfolioWorkType
  videoSource: VideoSource
  videoId: string
  thumbnail: string
  client?: string
  year?: number
  description?: string
  featured?: boolean
}

export interface TeamSocialLink {
  label: string
  href: string
}

export interface TeamMember {
  id: string
  name: string
  role: string
  photo?: string
  bio: string
  socials?: readonly TeamSocialLink[]
  visible: boolean
}

export interface Stat {
  id: string
  value: string
  label: string
  source?: string
  visible: boolean
}

export type ValueId = "shariah-integrity" | "creative-quality" | "brand-growth"

export interface Value {
  id: ValueId
  title: string
  description: string
  icon?: string
  visible: boolean
}

export interface Location {
  id: "feni" | "dhaka"
  city: "Feni" | "Dhaka"
  address: string
  phone: string
  whatsapp: string
  note: string
  officeHours?: readonly { days: string; hours: string }[]
  googleMapsUrl?: string
  outdoorAvailable?: boolean
}

export interface SocialLink {
  id: "youtube" | "facebook" | "instagram" | "linkedin"
  label: string
  href: string
}

export interface SiteConfig {
  brandName: string
  tagline: string
  tagWords: readonly [string, string, string]
  whatsappNumber: string
  email: string
  phone: string
  heroPromoVideo: string
  showreel: {
    enabled: boolean
    src?: string
    poster?: string
  }
}
