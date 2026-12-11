import { Hero } from "@/components/sections/hero"
import { SiteShell } from "@/components/layout/site-shell"
import { getPageMetadata } from "@/content/page-metadata"

export const metadata = getPageMetadata("home", "bn")

export default function BengaliHomePage() {
  return (
    <SiteShell hasHero locale="bn">
      <Hero locale="bn" />
    </SiteShell>
  )
}
