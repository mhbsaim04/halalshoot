import Link from "next/link"
import Image from "next/image"

import { ApertureMark } from "@/components/brand/aperture-mark"
import { locations } from "@/content/locations"
import { copy } from "@/content/copy"
import { siteConfig } from "@/content/site"
import { socialLinks } from "@/content/social"
import { buildTelUrl, buildWhatsAppUrl } from "@/lib/integrations"

const paths = ["/", "/services", "/portfolio", "/about", "/contact"] as const

export function Footer() {
  const text = copy
  const whatsappNumber =
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? siteConfig.whatsappNumber

  return (
    <footer className="end-credits relative overflow-hidden px-6 pt-10 pb-8 sm:px-10 lg:px-16">
      <ApertureMark className="pointer-events-none absolute -right-20 -bottom-36 size-80 text-brand-lime opacity-[0.07]" />
      <div className="relative mx-auto max-w-[1320px]">
        <div className="relative z-50 mb-10 border-y border-ivory/10 bg-ink py-5 sm:py-7">
          <ul
            aria-label="Creative. Halal. Growth."
            className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 sm:gap-x-6"
            lang="en"
          >
            {siteConfig.tagWords.map((word, index) => (
              <li className="flex items-center gap-3 sm:gap-6" key={word}>
                <span className="font-display text-xl font-medium tracking-tight text-ivory sm:text-3xl lg:text-4xl">
                  {word}
                </span>
                {index < siteConfig.tagWords.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="text-sm text-brand-lime sm:text-base"
                  >
                    ✦
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>

        <div className="credits-grid relative">
          <section aria-labelledby="credits-studios">
            <div className="relative mb-3 aspect-[2377/2269] w-36 overflow-hidden sm:w-40">
              <Image
                alt="Halal Shoot"
                className="scale-[1.65] object-contain"
                fill
                sizes="(min-width: 640px) 160px, 144px"
                src="/assets/halal shoot logo-02.png"
              />
            </div>
            <h2 className="credits-heading" id="credits-studios">
              {text.footer.studios}
            </h2>
            <div className="grid gap-4">
              {locations.map((location) => (
                <div className="grid gap-1" key={location.id}>
                  <h3 className="font-display text-sm text-ivory">
                    {location.city}
                  </h3>
                  <address
                    className="max-w-xs text-xs leading-5 text-ivory/60 not-italic"
                    lang="en"
                  >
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
              {text.footer.contact}
            </h2>
            <a
              className="credits-link text-xs"
              href={`mailto:${siteConfig.email}`}
              lang="en"
            >
              {siteConfig.email}
            </a>
            <a
              className="credits-link text-xs"
              href={buildTelUrl(siteConfig.phone)}
              lang="en"
            >
              {siteConfig.phone}
            </a>
            <a
              className="credits-link text-xs"
              href={buildWhatsAppUrl(copy.whatsapp.generic, whatsappNumber)}
              lang="en"
              rel="noopener noreferrer"
              target="_blank"
            >
              WhatsApp
            </a>
          </section>

          <nav aria-label={text.footer.explore}>
            <h2 className="credits-heading">{text.footer.explore}</h2>
            <ul className="grid gap-2">
              {text.footer.navigation.map((label, index) => (
                <li key={paths[index]}>
                  <Link className="credits-link text-xs" href={paths[index]}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label={text.footer.follow}>
            <h2 className="credits-heading">{text.footer.follow}</h2>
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
          © {new Date().getFullYear()} Halal Shoot / {text.footer.copyright}
        </p>
      </div>
    </footer>
  )
}
