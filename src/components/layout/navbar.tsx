"use client"

import { useEffect, useState } from "react"
import { usePathname, useRouter } from "next/navigation"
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
import { copy, type Locale } from "@/content/locales"
import { cn } from "@/lib/utils"

const paths = ["/services", "/portfolio", "/about", "/contact"] as const
const generalMessages = {
  en: "Hello Halal Shoot, I would like to discuss a video production service.",
  bn: "আসসালামু আলাইকুম হালাল শুট, আমি ভিডিও প্রোডাকশন সেবা নিয়ে কথা বলতে চাই।",
}

function LanguageControl({ locale }: { locale: Locale }) {
  const pathname = usePathname()
  const router = useRouter()
  const text = copy[locale]
  const targetPath =
    locale === "en"
      ? `/bn${pathname === "/" ? "" : pathname}`
      : pathname.replace(/^\/bn(?=\/|$)/, "") || "/"

  function switchLanguage() {
    const targetLocale = locale === "en" ? "bn" : "en"
    window.localStorage.setItem("halal-shoot-locale", targetLocale)
    router.push(`${targetPath}${window.location.hash}`)
  }

  return (
    <button
      aria-label={`Switch language to ${text.languageSwitch}`}
      className="site-nav-link font-mono text-[11px] text-ivory/75 hover:text-brand-lime focus-visible:text-brand-lime"
      lang={locale === "en" ? "bn" : "en"}
      onClick={switchLanguage}
      type="button"
    >
      {text.languageSwitch}
    </button>
  )
}

export function Navbar({ locale }: { locale: Locale }) {
  const pathname = usePathname()
  return <NavbarContent key={pathname} locale={locale} pathname={pathname} />
}

function NavbarContent({
  locale,
  pathname,
}: {
  locale: Locale
  pathname: string
}) {
  const text = copy[locale]
  const [isScrolled, setIsScrolled] = useState(false)
  const [menuIsOpen, setMenuIsOpen] = useState(false)
  const sectionPath = (path: (typeof paths)[number]) =>
    locale === "bn" ? `/bn${path}` : path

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
        <Link
          aria-label="Halal Shoot home"
          className="inline-flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-brand-lime"
          href={locale === "bn" ? "/bn" : "/"}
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
        </Link>

        <nav
          aria-label={locale === "bn" ? "প্রধান নেভিগেশন" : "Main navigation"}
          className="hidden items-center gap-7 lg:flex"
        >
          {text.navigation.map((label, index) => {
            const href = sectionPath(paths[index])
            const isCurrent = pathname === href

            return (
              <Link
                aria-current={isCurrent ? "page" : undefined}
                className={cn(
                  "site-nav-link font-mono text-[11px] tracking-[0.12em] text-ivory/75 uppercase transition-colors hover:text-brand-lime focus-visible:text-brand-lime",
                  isCurrent && "text-brand-lime"
                )}
                href={href}
                key={href}
              >
                <span aria-hidden="true" className="mr-2 text-brand-lime/50">
                  0{index + 1}
                </span>
                {label}
              </Link>
            )
          })}
          <WhatsAppButton
            className="min-h-10 px-4"
            label="WhatsApp"
            locale={locale}
            message={generalMessages[locale]}
          />
          <LanguageControl locale={locale} />
        </nav>

        <Sheet onOpenChange={setMenuIsOpen} open={menuIsOpen}>
          <SheetTrigger
            aria-label={text.openMenu}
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
                {text.menuTitle}
              </SheetTitle>
            </SheetHeader>
            <nav
              aria-label={
                locale === "bn" ? "মোবাইল নেভিগেশন" : "Mobile navigation"
              }
              className="grid gap-2 pt-8"
            >
              {text.navigation.map((label, index) => {
                const href = sectionPath(paths[index])

                return (
                  <SheetClose
                    className={cn(
                      "mobile-nav-link flex min-h-16 items-center border-b border-ivory/10 font-display text-4xl tracking-[-0.05em] text-ivory hover:text-brand-lime",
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
                    <span
                      aria-hidden="true"
                      className="mr-5 font-mono text-xs tracking-normal text-brand-lime/60"
                    >
                      0{index + 1}
                    </span>
                    {label}
                  </SheetClose>
                )
              })}
            </nav>
            <div className="mt-auto grid gap-3 pt-8">
              <WhatsAppButton
                className="w-full"
                label="WhatsApp"
                locale={locale}
                message={generalMessages[locale]}
              />
              <LanguageControl locale={locale} />
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  )
}
