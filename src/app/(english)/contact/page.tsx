import { Contact } from "@/components/sections/contact"
import { SiteShell } from "@/components/layout/site-shell"
import { getPageMetadata } from "@/content/page-metadata"

export const metadata = getPageMetadata("contact", "en")

export default function ContactPage() {
  return (
    <SiteShell locale="en">
      <Contact locale="en" />
    </SiteShell>
  )
}
