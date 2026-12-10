"use client"

import { useEffect, useState } from "react"
import { MessageCircle } from "lucide-react"

import { siteConfig } from "@/content/site"
import { buildWhatsAppUrl } from "@/lib/integrations"

export function FloatingWhatsApp() {
  const [contactIsVisible, setContactIsVisible] = useState(false)
  const number =
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? siteConfig.whatsappNumber

  useEffect(() => {
    const contact = document.getElementById("contact")

    if (!contact) return

    const observer = new IntersectionObserver(
      ([entry]) => setContactIsVisible(entry.isIntersecting),
      { threshold: 0.1 }
    )
    observer.observe(contact)

    return () => observer.disconnect()
  }, [])

  return (
    <a
      aria-label="Contact Halal Shoot on WhatsApp"
      className={`fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 grid size-14 place-items-center rounded-full border border-brand-lime/45 bg-brand-teal text-brand-lime shadow-[0_0_30px_#b6ff8220] transition-[opacity,transform] hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-lime md:right-8 ${
        contactIsVisible ? "pointer-events-none translate-y-3 opacity-0" : ""
      }`}
      href={buildWhatsAppUrl(
        "Hello Halal Shoot, I would like to discuss a project.",
        number
      )}
      rel="noopener noreferrer"
      target="_blank"
      tabIndex={contactIsVisible ? -1 : undefined}
    >
      <MessageCircle aria-hidden="true" size={22} />
    </a>
  )
}
