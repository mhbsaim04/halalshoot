import { getPageMetadata } from "@/content/page-metadata"
import { Hero } from "@/components/sections/hero"
import {
  HomeAbout,
  HomeProjects,
  HomeServices,
} from "@/components/sections/home-highlights"
import { SiteShell } from "@/components/layout/site-shell"

export const metadata = getPageMetadata("home")

export default function Page() {
  return (
    <SiteShell hasHero>
      <Hero />
      <HomeServices />
      <HomeProjects />
      <HomeAbout />
    </SiteShell>
  )
}
