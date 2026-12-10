import type { Metadata } from "next"
import { Geist_Mono, Noto_Sans_Bengali, Space_Grotesk } from "next/font/google"

import "./globals.css"
import { FilmGrain } from "@/components/creative/film-grain"
import { ScrollProgress } from "@/components/layout/scroll-progress"
import { ThemeProvider } from "@/components/theme-provider"
import { TooltipProvider } from "@/components/ui/tooltip"
import { cn } from "@/lib/utils"

const display = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
})
const notoSansBengali = Noto_Sans_Bengali({
  subsets: ["bengali"],
  preload: false,
  variable: "--font-noto-sans-bengali",
})
const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
})

export const metadata: Metadata = {
  metadataBase: process.env.NEXT_PUBLIC_SITE_URL
    ? new URL(process.env.NEXT_PUBLIC_SITE_URL)
    : undefined,
  title: {
    default: "Halal Shoot",
    template: "%s | Halal Shoot",
  },
  description:
    "Shariah-compliant video production, studio rental, editing, podcast, and event coverage.",
  openGraph: {
    type: "website",
    locale: "en_BD",
    siteName: "Halal Shoot",
    title: "Halal Shoot — Where Creativity Meets Halal",
    description:
      "Creative, Shariah-compliant video solutions in Feni and Dhaka.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Halal Shoot — Where Creativity Meets Halal",
    description:
      "Creative, Shariah-compliant video solutions in Feni and Dhaka.",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "antialiased",
        fontMono.variable,
        notoSansBengali.variable,
        display.variable
      )}
    >
      <body>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[100] focus:rounded-md focus:bg-background focus:px-4 focus:py-2 focus:text-foreground"
        >
          Skip to main content
        </a>
        <ThemeProvider>
          <TooltipProvider>
            <ScrollProgress />
            <div aria-hidden="true" className="studio-vignette" />
            <FilmGrain />
            {children}
          </TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
