import { ArrowUpRight } from "lucide-react"

import { siteConfig } from "@/content/site"
import type { Locale } from "@/content/locales"
import { buildWhatsAppUrl } from "@/lib/integrations"

interface WhatsAppButtonProps {
  message: string
  label: string
  className?: string
  variant?: "primary" | "outline"
  locale?: Locale
}

export function WhatsAppButton({
  message,
  label,
  className = "",
  variant = "primary",
  locale = "en",
}: WhatsAppButtonProps) {
  const number =
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? siteConfig.whatsappNumber

  return (
    <a
      className={`inline-flex min-h-12 items-center justify-center gap-3 rounded-sm px-5 font-mono text-xs tracking-[0.08em] uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-lime ${
        variant === "primary"
          ? "bg-brand-lime text-brand-teal hover:bg-ivory"
          : "border border-ivory/35 text-ivory hover:border-brand-lime hover:text-brand-lime"
      } ${className}`}
      href={buildWhatsAppUrl(message, number)}
      rel="noopener noreferrer"
      target="_blank"
    >
      <span>{label}</span>
      <ArrowUpRight aria-hidden="true" size={15} />
      <span className="sr-only">
        {locale === "bn"
          ? "নতুন ট্যাবে WhatsApp খুলবে"
          : "Opens WhatsApp in a new tab"}
      </span>
    </a>
  )
}
