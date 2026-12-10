"use client"

import { useEffect, useState } from "react"
import { MessageCircle } from "lucide-react"

import { siteConfig } from "@/content/site"
import { buildWhatsAppUrl } from "@/lib/integrations"
import { cn } from "@/lib/utils"

const generalMessage = "Hello Halal Shoot, I would like to discuss a project."

export function FloatingWhatsApp() {
  const [hasPassedHero, setHasPassedHero] = useState(false)
  const [isNearContact, setIsNearContact] = useState(false)
  const number =
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? siteConfig.whatsappNumber
  const isVisible = hasPassedHero && !isNearContact

  useEffect(() => {
    const hero = document.getElementById("hero")
    const contact = document.getElementById("contact")
    const footer = document.querySelector("footer")

    if (!hero || !contact || !footer) return

    const heroObserver = new IntersectionObserver(
      ([entry]) => {
        setHasPassedHero(
          !entry.isIntersecting && entry.boundingClientRect.top < 0
        )
      },
      { threshold: 0 }
    )
    heroObserver.observe(hero)

    const endSections = new Set<Element>()
    const endObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            endSections.add(entry.target)
          } else {
            endSections.delete(entry.target)
          }
        }

        setIsNearContact(endSections.size > 0)
      },
      { threshold: 0 }
    )
    endObserver.observe(contact)
    endObserver.observe(footer)

    return () => {
      heroObserver.disconnect()
      endObserver.disconnect()
    }
  }, [])

  return (
    <a
      aria-hidden={!isVisible}
      aria-label="Contact Halal Shoot on WhatsApp"
      className={cn(
        "floating-whatsapp",
        isVisible &&
          "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-lime",
        !isVisible && "floating-whatsapp--hidden"
      )}
      href={buildWhatsAppUrl(generalMessage, number)}
      rel="noopener noreferrer"
      tabIndex={isVisible ? undefined : -1}
      target="_blank"
    >
      <MessageCircle aria-hidden="true" size={22} />
      <span aria-hidden="true" className="floating-whatsapp__label">
        WhatsApp
      </span>
    </a>
  )
}
