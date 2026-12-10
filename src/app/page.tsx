import { About } from "@/components/sections/about"
import { Contact } from "@/components/sections/contact"
import { Hero } from "@/components/sections/hero"
import { PortfolioGrid } from "@/components/sections/portfolio-grid"
import { Services } from "@/components/sections/services"
import { Footer } from "@/components/layout/footer"
import { Navbar } from "@/components/layout/navbar"
import { FloatingWhatsApp } from "@/components/integrations/floating-whatsapp"
import { BusinessJsonLd } from "@/components/seo/business-json-ld"
import { portfolioItems, portfolioPlaylists } from "@/content/portfolio"

export default function Page() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <Hero />
        <Services />
        <PortfolioGrid items={portfolioItems} playlists={portfolioPlaylists} />
        <About />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
      <div aria-hidden="true" className="film-grain" />
      <div aria-hidden="true" className="studio-vignette" />
      <BusinessJsonLd />
    </>
  )
}
