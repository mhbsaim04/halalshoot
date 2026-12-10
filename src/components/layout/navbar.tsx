"use client"

import { useEffect, useState } from "react"
import { usePathname } from "next/navigation"
import Image from "next/image"
import { Menu } from "lucide-react"

import { WhatsAppButton } from "@/components/integrations/whatsapp-button"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { cn } from "@/lib/utils"

const links = [
  { href: "#services", label: "Services" },
  { href: "#portfolio", label: "Portfolio" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
]

const generalMessage =
  "Hello Halal Shoot, I would like to discuss a video production service."

export function Navbar() {
  const pathname = usePathname()
  return <NavbarContent key={pathname} />
}

function NavbarContent() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [menuIsOpen, setMenuIsOpen] = useState(false)

  useEffect(() => {
    function updateScrollState() {
      setIsScrolled(window.scrollY > 24)
    }

    updateScrollState()
    window.addEventListener("scroll", updateScrollState, { passive: true })

    return () => window.removeEventListener("scroll", updateScrollState)
  }, [])

  useEffect(() => {
    function closeMenu() {
      setMenuIsOpen(false)
    }

    window.addEventListener("hashchange", closeMenu)
    return () => window.removeEventListener("hashchange", closeMenu)
  }, [])

  return (
    <header
      className={cn("site-navbar", isScrolled && "site-navbar--scrolled")}
    >
      <div className="mx-auto flex h-[4.5rem] max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-10">
        <a
          aria-label="Halal Shoot home"
          className="inline-flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-brand-lime"
          href="#hero"
        >
          <Image
            alt=""
            className="size-10 rounded-sm object-cover"
            height={48}
            src="/assets/halal shoot logo main.png"
            width={48}
          />
          <span className="font-mono text-xs tracking-[0.18em] text-ivory uppercase">
            Halal Shoot
          </span>
        </a>

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-8 lg:flex"
        >
          {links.map((link, index) => (
            <a
              className="site-nav-link font-mono text-[11px] tracking-[0.12em] text-ivory/75 uppercase transition-colors hover:text-brand-lime focus-visible:text-brand-lime"
              href={link.href}
              key={link.href}
            >
              <span aria-hidden="true" className="mr-2 text-brand-lime/50">
                0{index + 1}
              </span>
              {link.label}
            </a>
          ))}
          <WhatsAppButton
            className="min-h-10 px-4"
            label="WhatsApp"
            message={generalMessage}
          />
        </nav>

        <Sheet onOpenChange={setMenuIsOpen} open={menuIsOpen}>
          <SheetTrigger
            aria-label="Open navigation menu"
            className="grid size-11 place-items-center rounded-sm border border-ivory/20 text-ivory hover:border-brand-lime lg:hidden"
          >
            <Menu aria-hidden="true" size={20} />
          </SheetTrigger>
          <SheetContent
            className="mobile-sheet bg-ink px-6 pt-16 pb-[max(2rem,env(safe-area-inset-bottom))] text-ivory"
            side="right"
          >
            <SheetHeader className="border-b border-ivory/10 px-0 py-4">
              <SheetTitle className="font-mono text-xs tracking-[0.2em] text-brand-lime uppercase">
                Halal Shoot / Menu
              </SheetTitle>
            </SheetHeader>
            <nav aria-label="Mobile navigation" className="grid gap-2 pt-8">
              {links.map((link, index) => (
                <SheetClose
                  className="mobile-nav-link flex min-h-16 items-center border-b border-ivory/10 font-display text-4xl tracking-[-0.05em] text-ivory hover:text-brand-lime"
                  key={link.href}
                  nativeButton={false}
                  render={<a href={link.href} />}
                >
                  <span
                    aria-hidden="true"
                    className="mr-5 font-mono text-xs tracking-normal text-brand-lime/60"
                  >
                    0{index + 1}
                  </span>
                  {link.label}
                </SheetClose>
              ))}
            </nav>
            <div className="mt-auto pt-8">
              <WhatsAppButton
                className="w-full"
                label="WhatsApp"
                message={generalMessage}
              />
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  )
}
