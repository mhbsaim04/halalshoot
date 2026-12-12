# Content Model

## File layout

```text
content/
  site.ts
  services.ts
  portfolio.ts
  team.ts
  stats.ts
  values.ts
  locations.ts
  social.ts
components/
  sections/
  portfolio/
lib/
  content-types.ts
  integrations.ts
public/
  assets/
  og/
```

ASSUMPTION: split files keep data reviewable and ensure all portfolio additions occur in `content/portfolio.ts`.

## Strict types

```ts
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
export type PortfolioWorkType = "production" | "editing"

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
  description: string
  featured?: boolean
}

export interface TeamMember {
  id: string
  name: string
  role: string
  photo: string
  bio: string
}

export interface Stat {
  id: string
  value: string
  label: string
  source?: string
  show: boolean
}

export interface Value {
  id: string
  title: string
  description: string
  icon?: string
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
  showreel: {
    enabled: boolean
    src?: string
    poster?: string
  }
}
```

## Content exports

```ts
// content/portfolio.ts
export const portfolioItems: readonly PortfolioItem[] = [
  {
    id: "zein-perfume-promo",
    title: "Promo Project for ZEIN perfume brand",
    category: "Commercial",
    videoSource: "youtube",
    videoId: "Jorm3UbHjRg",
    thumbnail: "/images/portfolio/zein-perfume-promo.jpg",
    description: "Promotional video produced for ZEIN perfume.",
  },
]
```

## Categories

```ts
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

export const portfolioCategoryOptions = portfolioCategories.filter(
  (category) => category !== "All"
)
```

- `All` is a UI filter, not stored on an item.
- Item category is explicit and validated by `PortfolioCategory`.
- `workType` explicitly separates full production projects from editing-only projects.
- The category filter derives its labels and values from `portfolioCategories`.
- For supplied work, category assignment remains an implementation review task:
  - product/brand promos: `Commercial`
  - personal-branding projects: `Personal Branding`
  - institutional projects: `Institutional`
  - Islamic-focused projects: `Islamic`
  - property: `Real Estate`
  - institutional/madrasa/event work: `Events`
  - podcast-specific work: `Podcast`

## Adding a portfolio video

1. Add one object to `portfolioItems` in `content/portfolio.ts`.
2. Add an approved thumbnail under `public/images/portfolio/` or use a generated thumbnail reference.
3. Reuse the existing `PortfolioGrid`, `VideoCard`, and `VideoModal`.

No component or route edit is required for a standard YouTube item.

The optional hero showreel remains disabled until an approved video and poster are supplied. When enabled, it loads only when visible and plays only when reduced-motion and Save-Data settings allow it.
