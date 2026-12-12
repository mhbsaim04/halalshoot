import type { ReactNode } from "react"
import { DM_Sans, Geist_Mono, Playfair_Display } from "next/font/google"

import { FilmGrain } from "@/components/creative/film-grain"
import { ScrollProgress } from "@/components/layout/scroll-progress"
import { ThemeProvider } from "@/components/theme-provider"
import { TooltipProvider } from "@/components/ui/tooltip"
import { cn } from "@/lib/utils"

const display = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
})
const body = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
})
const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
})

export function RootDocument({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={cn(
        "antialiased",
        fontMono.variable,
        display.variable,
        body.variable
      )}
    >
      <body>
        <a
          href="#main-content"
          lang="en"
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
