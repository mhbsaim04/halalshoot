import { Services } from "@/components/sections/services"
import { SiteShell } from "@/components/layout/site-shell"
import { getPageMetadata } from "@/content/page-metadata"

export const metadata = getPageMetadata("services", "en")

export default function ServicesPage() {
  return (
    <SiteShell locale="en">
      <Services locale="en" />
    </SiteShell>
  )
}
