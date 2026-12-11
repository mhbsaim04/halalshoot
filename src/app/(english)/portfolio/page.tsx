import { PortfolioGrid } from "@/components/sections/portfolio-grid"
import { SiteShell } from "@/components/layout/site-shell"
import { portfolioItems, portfolioPlaylists } from "@/content/portfolio"
import { getPageMetadata } from "@/content/page-metadata"

export const metadata = getPageMetadata("portfolio")

export default function PortfolioPage() {
  return (
    <SiteShell>
      <PortfolioGrid items={portfolioItems} playlists={portfolioPlaylists} />
    </SiteShell>
  )
}
