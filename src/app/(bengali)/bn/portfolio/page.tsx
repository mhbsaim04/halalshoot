import { PortfolioGrid } from "@/components/sections/portfolio-grid"
import { SiteShell } from "@/components/layout/site-shell"
import { portfolioItems, portfolioPlaylists } from "@/content/portfolio"
import { getPageMetadata } from "@/content/page-metadata"

export const metadata = getPageMetadata("portfolio", "bn")

export default function BengaliPortfolioPage() {
  return (
    <SiteShell locale="bn">
      <PortfolioGrid
        items={portfolioItems}
        locale="bn"
        playlists={portfolioPlaylists}
      />
    </SiteShell>
  )
}
