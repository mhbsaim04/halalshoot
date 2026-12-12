import { WhatsAppIcon } from "@/components/brand/whatsapp-icon"
import { siteConfig } from "@/content/site"
import { buildWhatsAppUrl } from "@/lib/integrations"

interface WhatsAppButtonProps {
  message: string
  label: string
  className?: string
  tabIndex?: number
  variant?: "primary" | "outline"
}

export function WhatsAppButton({
  message,
  label,
  className = "",
  tabIndex,
  variant = "primary",
}: WhatsAppButtonProps) {
  const number =
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? siteConfig.whatsappNumber

  return (
    <a
      className={`brand-sweep-button inline-flex min-h-12 items-center justify-center rounded-sm px-5 font-mono text-xs tracking-[0.08em] uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-lime ${
        variant === "primary"
          ? "bg-brand-lime text-brand-teal"
          : "border border-ivory/35 text-ivory hover:border-brand-lime hover:text-brand-lime"
      } ${className}`}
      href={buildWhatsAppUrl(message, number)}
      rel="noopener noreferrer"
      tabIndex={tabIndex}
      target="_blank"
    >
      <span aria-hidden="true" className="brand-sweep-button__fill" />
      <span className="brand-sweep-button__content inline-flex items-center gap-2">
        <WhatsAppIcon className="size-[1.125rem]" />
        {label}
      </span>
      <span className="sr-only">Opens WhatsApp in a new tab</span>
    </a>
  )
}
