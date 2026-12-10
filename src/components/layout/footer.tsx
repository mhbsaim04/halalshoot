import { ApertureMark } from "@/components/brand/aperture-mark"
import { Marquee } from "@/components/creative/marquee"
import { locations } from "@/content/locations"
import { siteConfig } from "@/content/site"
import { socialLinks } from "@/content/social"
import { buildTelUrl, buildWhatsAppUrl } from "@/lib/integrations"

const sectionLinks = [
  { href: "#hero", label: "Home" },
  { href: "#services", label: "Services" },
  { href: "#portfolio", label: "Portfolio" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
]

export function Footer() {
  const whatsappNumber =
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? siteConfig.whatsappNumber

  return (
    <footer className="end-credits relative overflow-hidden px-6 pt-10 pb-8 sm:px-10 lg:px-16">
      <ApertureMark className="pointer-events-none absolute -right-20 -bottom-36 size-80 text-brand-lime opacity-[0.07]" />
      <div className="relative mx-auto max-w-[1320px]">
        <div className="mb-8 flex flex-col gap-2">
          <p className="font-mono text-xs tracking-[0.16em] text-ivory uppercase">
            {siteConfig.brandName}
          </p>
          <p className="text-sm text-ivory/55">{siteConfig.tagline}</p>
        </div>

        <Marquee
          className="credits-marquee mb-10 border-y border-ivory/10 py-4"
          label="Creative. Halal. Growth."
        >
          {siteConfig.tagWords.map((word) => (
            <span
              className="font-mono text-[10px] tracking-[0.16em] text-brand-lime uppercase"
              key={word}
            >
              {word}
              <span aria-hidden="true" className="ml-8 text-ivory/40">
                ✦
              </span>
            </span>
          ))}
        </Marquee>

        <div className="credits-grid relative">
          <section aria-labelledby="credits-studios">
            <h2 className="credits-heading" id="credits-studios">
              Studios
            </h2>
            <div className="grid gap-4">
              {locations.map((location) => (
                <div className="grid gap-1" key={location.id}>
                  <h3 className="font-display text-sm text-ivory">
                    {location.city}
                  </h3>
                  <address className="max-w-xs text-xs leading-5 text-ivory/60 not-italic">
                    {location.address}
                  </address>
                </div>
              ))}
            </div>
          </section>

          <section
            aria-labelledby="credits-contact"
            className="grid content-start gap-2"
          >
            <h2 className="credits-heading" id="credits-contact">
              Contact
            </h2>
            <a
              className="credits-link text-xs"
              href={`mailto:${siteConfig.email}`}
            >
              {siteConfig.email}
            </a>
            <a
              className="credits-link text-xs"
              href={buildTelUrl(siteConfig.phone)}
            >
              {siteConfig.phone}
            </a>
            <a
              className="credits-link text-xs"
              href={buildWhatsAppUrl(
                "Hello Halal Shoot, I would like to discuss a project.",
                whatsappNumber
              )}
              rel="noopener noreferrer"
              target="_blank"
            >
              WhatsApp
            </a>
          </section>

          <nav aria-label="Footer sections">
            <h2 className="credits-heading">Explore</h2>
            <ul className="grid gap-2">
              {sectionLinks.map((link) => (
                <li key={link.href}>
                  <a className="credits-link text-xs" href={link.href}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Social media">
            <h2 className="credits-heading">Follow</h2>
            <ul className="grid gap-2">
              {socialLinks.map((social) => (
                <li key={social.id}>
                  <a
                    className="credits-link text-xs"
                    href={social.href}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <p className="relative mt-10 border-t border-ivory/10 pt-5 font-mono text-[9px] tracking-[0.1em] text-ivory/35 uppercase">
          © {new Date().getFullYear()} Halal Shoot / Creative. Halal. Growth.
        </p>
      </div>
    </footer>
  )
}
