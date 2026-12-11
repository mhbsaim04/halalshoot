import { Services } from "@/components/sections/services"
import { SiteShell } from "@/components/layout/site-shell"
import { getPageMetadata } from "@/content/page-metadata"

export const metadata = getPageMetadata("services", "bn")

export default function BengaliServicesPage() {
  return (
    <SiteShell locale="bn">
      <Services locale="bn" />
    </SiteShell>
  )
}
