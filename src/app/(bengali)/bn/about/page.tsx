import { About } from "@/components/sections/about"
import { SiteShell } from "@/components/layout/site-shell"
import { getPageMetadata } from "@/content/page-metadata"

export const metadata = getPageMetadata("about", "bn")

export default function BengaliAboutPage() {
  return (
    <SiteShell locale="bn">
      <About locale="bn" />
    </SiteShell>
  )
}
