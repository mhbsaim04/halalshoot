import Image from "next/image"

import { cn } from "@/lib/utils"

interface WhatsAppIconProps {
  className?: string
}

const DEFAULT_SIZE = "size-4"

/** Brand-supplied WhatsApp glyph, used inside every WhatsApp call to action. */
export function WhatsAppIcon({ className }: WhatsAppIconProps) {
  return (
    <Image
      alt=""
      aria-hidden="true"
      className={cn(
        "shrink-0 object-contain select-none",
        DEFAULT_SIZE,
        className
      )}
      height={512}
      sizes="2rem"
      src="/assets/whatsapp.png"
      width={512}
    />
  )
}
