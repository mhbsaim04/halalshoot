import type { ReactNode } from "react"

import { cn } from "@/lib/utils"

interface MarqueeProps {
  children: ReactNode
  label: string
  className?: string
}

/** Renders duplicated CSS-only scrolling content with pause and reduced-motion support. */
export function Marquee({ children, label, className }: MarqueeProps) {
  return (
    <div
      aria-label={label}
      className={cn("marquee", className)}
      role="region"
      tabIndex={0}
    >
      <div className="marquee-track">
        <div className="marquee-group">{children}</div>
        <div
          aria-hidden="true"
          className="marquee-group marquee-group--duplicate"
        >
          {children}
        </div>
      </div>
    </div>
  )
}
