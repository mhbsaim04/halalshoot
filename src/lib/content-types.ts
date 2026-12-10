export type PortfolioCategory =
  "Events" | "Commercial" | "Real Estate" | "Podcast"

export const portfolioCategories = [
  "All",
  "Events",
  "Commercial",
  "Real Estate",
  "Podcast",
] as const

export type PortfolioCategoryFilter = (typeof portfolioCategories)[number]

export interface Service {
  id: string
  title: string
  description: string
  image?: string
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

export interface PortfolioItem {
  id: string
  title: string
  category: PortfolioCategory
  videoSource: VideoSource
  videoId: string
  thumbnail: string
  client?: string
  year?: number
  description?: string
  featured?: boolean
}

export interface TeamMember {
  id: string
  name: string
  role: string
  photo: string
  bio: string
  visible: boolean
}

export interface Stat {
  id: string
  value: string
  label: string
  source?: string
  visible: boolean
}

export interface Value {
  id: string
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
  defaultLocale: "en"
  locales: readonly ["en", "bn"]
}
