import type { ReactNode } from "react"

import { BusinessJsonLd } from "@/components/seo/business-json-ld"
import { Footer } from "@/components/layout/footer"
import { LocalePreference } from "@/components/layout/locale-preference"
import { Navbar } from "@/components/layout/navbar"
import { FloatingWhatsApp } from "@/components/integrations/floating-whatsapp"
import type { Locale } from "@/content/locales"

export function SiteShell({
  children,
  locale,
  hasHero = false,
}: {
  children: ReactNode
  locale: Locale
  hasHero?: boolean
}) {
  return (
    <div lang={locale}>
      <LocalePreference locale={locale} />
      <Navbar locale={locale} />
      <main id="main-content">{children}</main>
      <Footer locale={locale} />
      <FloatingWhatsApp hasHero={hasHero} locale={locale} />
      <BusinessJsonLd />
    </div>
  )
}
