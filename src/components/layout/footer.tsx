import Link from "next/link"
import Image from "next/image"
import { ArrowUp, ArrowUpRight, Mail, MapPin } from "lucide-react"

import { ApertureMark } from "@/components/brand/aperture-mark"
import { WhatsAppIcon } from "@/components/brand/whatsapp-icon"
import { PhoneLink } from "@/components/content/phone-link"
import { WhatsAppButton } from "@/components/integrations/whatsapp-button"
import { locations } from "@/content/locations"
import { copy } from "@/content/copy"
import { siteConfig } from "@/content/site"
import { socialLinks } from "@/content/social"
import { buildWhatsAppUrl } from "@/lib/integrations"

const paths = ["/", "/services", "/portfolio", "/about", "/contact"] as const

function SocialIcon({ id }: { id: string }) {
  const common = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
    focusable: false,
  }

  switch (id) {
    case "youtube":
      return (
        <svg {...common}>
          <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
          <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
        </svg>
      )
    case "facebook":
      return (
        <svg {...common}>
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
        </svg>
      )
    case "instagram":
      return (
        <svg {...common}>
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      )
    case "linkedin":
      return (
        <svg {...common}>
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4V8h4" />
          <rect x="2" y="9" width="4" height="12" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      )
    default:
      return null
  }
}

export function Footer() {
  const text = copy
  const whatsappNumber =
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? siteConfig.whatsappNumber

  return (
    <footer className="end-credits relative overflow-hidden px-6 pt-14 pb-8 sm:px-10 sm:pt-16 lg:px-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-44 left-1/2 h-80 w-[46rem] max-w-[130%] -translate-x-1/2 rounded-full bg-brand-lime/10 blur-3xl"
      />
      <ApertureMark className="pointer-events-none absolute -right-28 -bottom-44 size-[26rem] text-brand-lime opacity-[0.05]" />

      <div className="relative mx-auto max-w-[1320px]">
        {/* Brand + CTA */}
        <div className="grid gap-10 pb-12 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-16">
          <div className="min-w-0">
            <Link
              aria-label="Halal Shoot — home"
              className="inline-flex flex-col"
              href="/"
            >
              <span className="relative block aspect-[2377/2269] w-32 overflow-hidden sm:w-36">
                <Image
                  alt="Halal Shoot"
                  className="scale-[1.65] object-contain"
                  fill
                  sizes="(min-width: 640px) 144px, 128px"
                  src="/assets/halal shoot logo-02.png"
                />
              </span>
              <span className="mt-1 font-mono text-[9px] tracking-[0.22em] text-ivory/45 uppercase">
                Where creativity meets Halal
              </span>
            </Link>

            <h2 className="mt-7 max-w-xl font-display text-2xl leading-snug font-semibold tracking-tight text-ivory sm:text-3xl">
              Have a project in mind?{" "}
              <span className="text-brand-lime">
                Let&apos;s make something worth watching.
              </span>
            </h2>
          </div>

          <div className="flex flex-col items-start gap-3 lg:items-end">
            <WhatsAppButton
              className="w-full sm:w-auto"
              label="Talk on WhatsApp"
              message={copy.whatsapp.generic}
            />
          </div>
        </div>

        {/* Divider */}
        <div className="h-px w-full bg-gradient-to-r from-brand-lime/40 via-ivory/10 to-transparent" />

        {/* Link columns */}
        <div className="grid grid-cols-2 gap-x-8 gap-y-10 py-10 sm:gap-x-10 sm:py-12 lg:grid-cols-[1.45fr_1.15fr_0.85fr_1.05fr] lg:gap-x-10">
          <section
            aria-labelledby="credits-studios"
            className="col-span-2 min-w-0 lg:col-span-1"
          >
            <h2 className="credits-heading" id="credits-studios">
              {text.footer.studios}
            </h2>
            <div className="grid gap-6">
              {locations.map((location) => (
                <div className="grid gap-1.5" key={location.id}>
                  <h3 className="font-display text-base text-ivory">
                    {location.city}
                  </h3>
                  <address
                    className="flex max-w-[19rem] gap-2 text-xs leading-5 text-ivory/60 not-italic"
                    lang="en"
                  >
                    <MapPin
                      aria-hidden="true"
                      className="mt-0.5 size-3.5 shrink-0 text-brand-lime/70"
                    />
                    <span>{location.address}</span>
                  </address>
                </div>
              ))}
            </div>
          </section>

          <section
            aria-labelledby="credits-contact"
            className="col-span-2 min-w-0 lg:col-span-1"
          >
            <h2 className="credits-heading" id="credits-contact">
              {text.footer.contact}
            </h2>
            <ul className="grid gap-3">
              <li>
                <a
                  className="credits-link text-sm"
                  href={`mailto:${siteConfig.email}`}
                  lang="en"
                >
                  <Mail
                    aria-hidden="true"
                    className="size-4 shrink-0 text-brand-lime/70"
                  />
                  <span className="truncate">{siteConfig.email}</span>
                </a>
              </li>
              {siteConfig.phones.map((entry) => (
                <li key={entry.number}>
                  <PhoneLink className="credits-link text-sm" entry={entry} />
                </li>
              ))}
              <li>
                <a
                  className="credits-link text-sm"
                  href={buildWhatsAppUrl(copy.whatsapp.generic, whatsappNumber)}
                  lang="en"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <WhatsAppIcon className="size-4" />
                  WhatsApp
                </a>
              </li>
            </ul>
          </section>

          <nav aria-label={text.footer.explore} className="min-w-0">
            <h2 className="credits-heading">{text.footer.explore}</h2>
            <ul className="grid gap-3">
              {text.footer.navigation.map((label, index) => (
                <li key={paths[index]}>
                  <Link className="credits-link text-sm" href={paths[index]}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label={text.footer.follow} className="min-w-0">
            <h2 className="credits-heading">{text.footer.follow}</h2>
            <ul className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
              {socialLinks.map((social) => (
                <li key={social.id}>
                  <a
                    aria-label={`Halal Shoot on ${social.label}`}
                    className="group flex w-full items-center gap-2 rounded-full border border-ivory/12 bg-ivory/[0.04] py-2 pr-2 pl-2.5 text-xs font-medium text-ivory/80 transition duration-300 hover:border-brand-lime/60 hover:bg-brand-lime/10 hover:text-brand-lime focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-lime sm:w-auto sm:pr-3 sm:hover:-translate-y-0.5"
                    href={social.href}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    <span className="size-3.5 shrink-0 [&>svg]:size-full">
                      <SocialIcon id={social.id} />
                    </span>
                    <span className="truncate">{social.label}</span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="ml-auto hidden size-3 shrink-0 opacity-40 transition duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100 sm:ml-0 sm:block"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-center gap-5 border-t border-ivory/10 pt-6 sm:flex-row sm:justify-between sm:gap-6">
          <p className="order-2 font-mono text-[9px] tracking-[0.12em] text-ivory/40 uppercase sm:order-1">
            © {new Date().getFullYear()} Halal Shoot / {text.footer.copyright}
          </p>
          <p className="order-1 hidden font-mono text-[9px] tracking-[0.18em] text-ivory/40 uppercase md:order-2 md:block">
            {siteConfig.tagWords.join(" · ")}
          </p>
          <a
            aria-label="Back to top"
            className="group order-0 inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-ivory/15 bg-ivory/[0.04] text-ivory/75 transition duration-300 hover:border-brand-lime/60 hover:bg-brand-lime/10 hover:text-brand-lime focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-lime sm:order-3"
            href="#main-content"
          >
            <ArrowUp
              aria-hidden="true"
              className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5"
            />
          </a>
        </div>
      </div>
    </footer>
  )
}
