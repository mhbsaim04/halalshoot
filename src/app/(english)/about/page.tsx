import { About } from "@/components/sections/about"
import { SiteShell } from "@/components/layout/site-shell"
import { getPageMetadata } from "@/content/page-metadata"

export const metadata = getPageMetadata("about", "en")

export default function AboutPage() {
  return (
    <SiteShell locale="en">
      <About locale="en" />
    </SiteShell>
  )
}
