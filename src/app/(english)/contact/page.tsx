import { Contact } from "@/components/sections/contact"
import { SiteShell } from "@/components/layout/site-shell"
import { getPageMetadata } from "@/content/page-metadata"

export const metadata = getPageMetadata("contact")

export default function ContactPage() {
  return (
    <SiteShell>
      <Contact />
    </SiteShell>
  )
}
