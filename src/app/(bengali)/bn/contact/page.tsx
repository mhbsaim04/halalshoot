import { Contact } from "@/components/sections/contact"
import { SiteShell } from "@/components/layout/site-shell"
import { getPageMetadata } from "@/content/page-metadata"

export const metadata = getPageMetadata("contact", "bn")

export default function BengaliContactPage() {
  return (
    <SiteShell locale="bn">
      <Contact locale="bn" />
    </SiteShell>
  )
}
