import { Phone } from "lucide-react"

import type { ContactNumber } from "@/lib/content-types"
import { buildTelUrl } from "@/lib/integrations"

interface PhoneLinkProps {
  entry: ContactNumber
  className?: string
  iconClassName?: string
  /** Show a small "WhatsApp" tag when the number also accepts messages. */
  showWhatsAppTag?: boolean
}

/**
 * Dialable phone number. Numbers that also accept WhatsApp carry a small tag so
 * visitors know they can call or message the same line.
 */
export function PhoneLink({
  entry,
  className = "",
  iconClassName = "size-4 shrink-0 text-brand-lime/70",
  showWhatsAppTag = true,
}: PhoneLinkProps) {
  return (
    <a
      className={className}
      href={buildTelUrl(entry.number)}
      lang="en"
    >
      <Phone aria-hidden="true" className={iconClassName} />
      <span>{entry.number}</span>
      {entry.whatsapp && showWhatsAppTag && (
        <span className="rounded-full border border-brand-lime/35 bg-brand-lime/10 px-1.5 py-px font-mono text-[8px] tracking-[0.1em] text-brand-lime uppercase">
          Call / WhatsApp
        </span>
      )}
    </a>
  )
}
