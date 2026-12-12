"use client"

import { useEffect, useState } from "react"
import { usePathname } from "next/navigation"
import Link from "next/link"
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
import { copy } from "@/content/copy"
import { cn } from "@/lib/utils"

const paths = ["/services", "/portfolio", "/about", "/contact"] as const
const generalMessage =
  "Hello Halal Shoot, I would like to discuss a video production service."

export function Navbar() {
  const pathname = usePathname()
  return <NavbarContent key={pathname} pathname={pathname} />
}

function NavbarContent({ pathname }: { pathname: string }) {
  const text = copy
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
      className={cn(
        "site-navbar px-3 pt-2.5 sm:px-6 sm:pt-3.5 lg:px-10",
        isScrolled && "site-navbar--scrolled"
      )}
    >
      <div className="site-navbar__bar mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 rounded-full px-3.5 sm:h-[4.75rem] sm:px-5 lg:px-6">
        <Link
          aria-label="Halal Shoot home"
          className="group inline-flex shrink-0 items-center gap-2.5 rounded-full pr-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-lime sm:gap-3.5"
          href="/"
        >
          <Image
            alt=""
            className="site-navbar__logo size-14 shrink-0 object-contain transition-transform duration-300 group-hover:scale-105 sm:size-16 lg:size-[4.25rem]"
            height={72}
            preload
            src="/assets/halal shoot logo main.png"
            width={72}
          />
          <span className="flex flex-col">
            <span className="font-display text-lg leading-none font-semibold tracking-[-0.015em] text-ivory transition-colors group-hover:text-brand-lime sm:text-xl lg:text-[1.35rem]">
              Halal <span className="text-brand-lime">Shoot</span>
            </span>
            <span className="mt-1 hidden font-sans text-[10px] font-medium tracking-[0.16em] text-ivory/55 uppercase sm:block">
              Creative · Halal · Growth
            </span>
          </span>
        </Link>

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-1 rounded-full border border-ivory/12 bg-ink/70 p-1.5 backdrop-blur-md lg:flex"
        >
          {text.navigation.map((label, index) => {
            const href = paths[index]
            const isCurrent = pathname === href

            return (
              <Link
                aria-current={isCurrent ? "page" : undefined}
                className={cn(
                  "site-nav-pill inline-flex min-h-9 items-center rounded-full px-4 font-sans text-[13px] font-medium tracking-[0.01em] transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-lime",
                  isCurrent
                    ? "bg-brand-lime font-semibold text-brand-teal shadow-[0_0_22px_#b6ff8240]"
                    : "text-ivory/80 hover:bg-ivory/[0.08] hover:text-brand-lime"
                )}
                href={href}
                key={href}
              >
                <span>{label}</span>
              </Link>
            )
          })}
        </nav>

        <div className="hidden shrink-0 items-center lg:flex">
          <WhatsAppButton
            className="min-h-10 rounded-full px-5 font-sans text-xs font-semibold tracking-[0.04em] shadow-[0_0_26px_#b6ff8233]"
            label="WhatsApp"
            message={generalMessage}
          />
        </div>

        <Sheet onOpenChange={setMenuIsOpen} open={menuIsOpen}>
          <SheetTrigger
            aria-label={text.openMenu}
            className="grid size-11 shrink-0 place-items-center rounded-full border border-ivory/20 bg-ink/60 text-ivory transition-colors hover:border-brand-lime hover:text-brand-lime focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-lime lg:hidden"
          >
            <Menu aria-hidden="true" size={20} />
          </SheetTrigger>
          <SheetContent
            className="mobile-sheet bg-ink px-6 pt-16 pb-[max(2rem,env(safe-area-inset-bottom))] text-ivory"
            side="right"
          >
            <SheetHeader className="border-b border-ivory/10 px-0 py-4">
              <SheetTitle className="font-display text-lg tracking-wide text-brand-lime">
                {text.menuTitle}
              </SheetTitle>
            </SheetHeader>
            <nav aria-label="Mobile navigation" className="grid gap-2 pt-8">
              {text.navigation.map((label, index) => {
                const href = paths[index]

                return (
                  <SheetClose
                    className={cn(
                      "mobile-nav-link flex min-h-16 items-center border-b border-ivory/10 font-display text-4xl tracking-[-0.025em] text-ivory hover:text-brand-lime",
                      pathname === href && "text-brand-lime"
                    )}
                    key={href}
                    nativeButton={false}
                    render={
                      <Link
                        aria-current={pathname === href ? "page" : undefined}
                        href={href}
                      />
                    }
                  >
                    {label}
                  </SheetClose>
                )
              })}
            </nav>
            <div className="mt-auto grid gap-3 pt-8">
              <WhatsAppButton
                className="w-full rounded-full font-sans font-semibold"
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
