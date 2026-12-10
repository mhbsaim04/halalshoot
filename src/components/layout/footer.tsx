import { ApertureMark } from "@/components/brand/aperture-mark"
import { socialLinks } from "@/content/social"
import { siteConfig } from "@/content/site"

export function Footer() {
  return (
    <footer className="relative overflow-hidden px-6 py-12 sm:px-10 lg:px-16">
      <ApertureMark className="pointer-events-none absolute -right-20 -bottom-36 size-80 text-brand-lime opacity-[0.07]" />
      <div className="relative mx-auto flex max-w-[1320px] flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs tracking-[0.16em] text-ivory uppercase">
            {siteConfig.brandName}
          </p>
          <p className="mt-2 text-xs text-ivory/50">{siteConfig.tagline}</p>
          <p className="mt-5 font-mono text-[9px] tracking-[0.1em] text-ivory/35 uppercase">
            Creative <span className="px-1 text-brand-lime">/</span> Halal{" "}
            <span className="px-1 text-brand-lime">/</span> Growth
          </p>
        </div>
        <div className="flex flex-col gap-5 sm:items-end">
          <nav aria-label="Social media" className="flex items-center gap-2">
            {socialLinks.map((social) => (
              <a
                aria-label={social.label}
                className="inline-flex min-h-10 items-center justify-center border border-ivory/15 px-3 font-mono text-[9px] tracking-[0.08em] text-ivory/65 uppercase transition-colors hover:border-brand-lime hover:text-brand-lime focus-visible:outline-2 focus-visible:outline-brand-lime"
                href={social.href}
                key={social.id}
                rel="noopener noreferrer"
                target="_blank"
              >
                {social.label}
              </a>
            ))}
          </nav>
          <p className="font-mono text-[9px] tracking-[0.08em] text-ivory/35 uppercase">
            © {new Date().getFullYear()} Halal Shoot
          </p>
        </div>
      </div>
    </footer>
  )
}
