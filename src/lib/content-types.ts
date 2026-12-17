export type PortfolioCategory =
  | "Events"
  | "Commercial"
  | "Motion Graphics or Animation"
  | "Real Estate"
  | "Podcast"
  | "Islamic"
  | "Personal Branding"
  | "Institutional"
  | "Documentary"

export const portfolioCategories = [
  "All",
  "Events",
  "Commercial",
  "Motion Graphics or Animation",
  "Real Estate",
  "Podcast",
  "Islamic",
  "Personal Branding",
  "Institutional",
  "Documentary",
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

export type ServiceGroupId =
  "studios" | "production" | "post-production" | "podcast" | "growth"

export interface ServiceMedia {
  src: string
  alt: string
  title?: string
}

export interface ServicePrice {
  location: string
  duration: string
  price: string
  note?: string
}

export interface ServiceStoryPoint {
  body: string
  /** Substring of `body` emphasized as the key takeaway. */
  highlight?: string
}

export interface ServicePackage {
  name: string
  note?: string
  items: readonly string[]
  excluded?: readonly string[]
  footnote?: string
  featured?: boolean
}

export interface ServiceCta {
  label: string
  href: string
  /** Opens in a new tab (external playlists) when true. */
  external?: boolean
}

export interface Service {
  id: ServiceId
  title: string
  description: string
  image?: string
  gallery?: readonly ServiceMedia[]
  price?: string
  pricing?: readonly ServicePrice[]
  packages?: readonly ServicePackage[]
  story?: readonly ServiceStoryPoint[]
  cta?: ServiceCta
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

export type VideoSource = "youtube" | "facebook"
export const portfolioWorkTypes = ["production", "editing"] as const
export type PortfolioWorkType = (typeof portfolioWorkTypes)[number]

export interface PortfolioItem {
  id: string
  title: string
  categories: readonly PortfolioCategory[]
  workType: PortfolioWorkType
  videoSource: VideoSource
  videoId: string
  /**
   * Canonical watch URL. Derived from `videoId` for YouTube items;
   * set explicitly for Facebook where the share link is preferred.
   */
  link?: string
  thumbnail: string
  client?: string
  year?: number
  description?: string
  featured?: boolean
}

/** A customer/client feedback video featured on the homepage only. */
export interface FeedbackVideo {
  /** YouTube video id used for the embed and thumbnail. */
  id: string
  title: string
  /** Canonical YouTube URL for the video. */
  link: string
  description: string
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
  icon?: "views" | "brands" | "content" | "edited"
  source?: string
  visible: boolean
}

export type ValueId = "shariah-integrity" | "creative-quality" | "brand-growth"

export type CompanyFactId =
  "industry" | "headquarters" | "team" | "type" | "founded"

export interface CompanyFact {
  id: CompanyFactId
  label: string
  value: string
}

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
  email: string
  phones: readonly ContactNumber[]
  whatsapp: string
  note: string
  /** Marks the registered head office so the studio card can be featured. */
  headquarters?: boolean
  officeHours?: readonly { days: string; hours: string }[]
  googleMapsUrl?: string
  outdoorAvailable?: boolean
}

/** A dialable number. `whatsapp` marks numbers that also accept WhatsApp messages. */
export interface ContactNumber {
  number: string
  whatsapp?: boolean
}

export interface SocialLink {
  id: "youtube" | "facebook" | "instagram" | "linkedin"
  label: string
  href: string
}

export interface Client {
  id: string
  name: string
  src: string
  alt: string
}

export interface SiteConfig {
  brandName: string
  tagline: string
  tagWords: readonly [string, string, string]
  whatsappNumber: string
  email: string
  phones: readonly ContactNumber[]
  heroPromoVideo: string
  showreel: {
    enabled: boolean
    src?: string
    poster?: string
  }
}
