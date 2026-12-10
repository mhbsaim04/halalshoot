"use client"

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

const links = [
  { href: "#services", label: "Services" },
  { href: "#portfolio", label: "Portfolio" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
]

export function Navbar() {
  return (
    <header className="border-ivory/10 sticky top-0 z-50 border-b bg-background/90 backdrop-blur-md">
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
          <span className="text-ivory font-mono text-xs tracking-[0.18em] uppercase">
            Halal Shoot
          </span>
        </a>

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-8 lg:flex"
        >
          {links.map((link, index) => (
            <a
              className="text-ivory/65 font-mono text-[11px] tracking-[0.12em] uppercase transition-colors hover:text-brand-lime focus-visible:text-brand-lime"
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
            label="Start a conversation"
            message="Hello Halal Shoot, I would like to discuss a video production service."
          />
        </nav>

        <Sheet>
          <SheetTrigger
            aria-label="Open navigation menu"
            className="border-ivory/20 text-ivory grid size-11 place-items-center rounded-sm border hover:border-brand-lime lg:hidden"
          >
            <Menu aria-hidden="true" size={20} />
          </SheetTrigger>
          <SheetContent
            className="border-ivory/15 text-ivory bg-[#050807]"
            side="right"
          >
            <SheetHeader className="border-ivory/10 border-b py-6">
              <SheetTitle className="font-mono text-xs tracking-[0.2em] text-brand-lime uppercase">
                Halal Shoot / Menu
              </SheetTitle>
            </SheetHeader>
            <nav aria-label="Mobile navigation" className="grid gap-2 px-4">
              {links.map((link, index) => (
                <SheetClose
                  className="border-ivory/10 text-ivory flex min-h-14 items-center border-b font-display text-2xl hover:text-brand-lime"
                  key={link.href}
                  nativeButton={false}
                  render={<a href={link.href} />}
                >
                  <span className="mr-4 font-mono text-xs text-brand-lime/60">
                    0{index + 1}
                  </span>
                  {link.label}
                </SheetClose>
              ))}
            </nav>
            <div className="mt-8 px-4">
              <WhatsAppButton
                className="w-full"
                label="Start a conversation"
                message="Hello Halal Shoot, I would like to discuss a video production service."
              />
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  )
}
