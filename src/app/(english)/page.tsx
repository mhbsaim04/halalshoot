import { getPageMetadata } from "@/content/page-metadata"
import { Hero } from "@/components/sections/hero"
import { SiteShell } from "@/components/layout/site-shell"

export const metadata = getPageMetadata("home", "en")

export default function Page() {
  return (
    <SiteShell hasHero locale="en">
      <Hero locale="en" />
    </SiteShell>
  )
}
