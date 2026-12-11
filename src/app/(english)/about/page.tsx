import { About } from "@/components/sections/about"
import { SiteShell } from "@/components/layout/site-shell"
import { getPageMetadata } from "@/content/page-metadata"

export const metadata = getPageMetadata("about")

export default function AboutPage() {
  return (
    <SiteShell>
      <About />
    </SiteShell>
  )
}
