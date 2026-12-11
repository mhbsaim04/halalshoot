"use client"

import { useEffect } from "react"
import { usePathname, useRouter } from "next/navigation"

import type { Locale } from "@/content/locales"

export function LocalePreference({ locale }: { locale: Locale }) {
  const pathname = usePathname()
  const router = useRouter()

  useEffect(() => {
    const savedLocale = window.localStorage.getItem("halal-shoot-locale")
    const isBengaliPath = pathname === "/bn" || pathname.startsWith("/bn/")

    if (savedLocale === "bn" && locale === "en" && !isBengaliPath) {
      router.replace(`/bn${pathname === "/" ? "" : pathname}`)
    } else if (savedLocale === "en" && locale === "bn" && isBengaliPath) {
      router.replace(pathname.replace(/^\/bn(?=\/|$)/, "") || "/")
    }
  }, [locale, pathname, router])

  return null
}
