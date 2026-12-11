import type { ReactNode } from "react"

import { BusinessJsonLd } from "@/components/seo/business-json-ld"
import { Footer } from "@/components/layout/footer"
import { Navbar } from "@/components/layout/navbar"
import { FloatingWhatsApp } from "@/components/integrations/floating-whatsapp"

export function SiteShell({
  children,
  hasHero = false,
}: {
  children: ReactNode
  hasHero?: boolean
}) {
  return (
    <div>
      <Navbar />
      <main id="main-content">{children}</main>
      <Footer />
      <FloatingWhatsApp hasHero={hasHero} />
      <BusinessJsonLd />
    </div>
  )
}
