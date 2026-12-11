import { Services } from "@/components/sections/services"
import { SiteShell } from "@/components/layout/site-shell"
import { getPageMetadata } from "@/content/page-metadata"

export const metadata = getPageMetadata("services")

export default function ServicesPage() {
  return (
    <SiteShell>
      <Services />
    </SiteShell>
  )
}
