import { PortfolioGrid } from "@/components/sections/portfolio-grid"
import { SiteShell } from "@/components/layout/site-shell"
import { portfolioItems, portfolioPlaylists } from "@/content/portfolio"
import { getPageMetadata } from "@/content/page-metadata"

export const metadata = getPageMetadata("portfolio", "en")

export default function PortfolioPage() {
  return (
    <SiteShell locale="en">
      <PortfolioGrid
        items={portfolioItems}
        locale="en"
        playlists={portfolioPlaylists}
      />
    </SiteShell>
  )
}
