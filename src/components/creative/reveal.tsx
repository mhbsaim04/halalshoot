import type { ComponentProps } from "react"

import { cn } from "@/lib/utils"

type RevealProps = ComponentProps<"div">

/** Adds a restrained CSS reveal while keeping children in the server-rendered markup. */
export function Reveal({ children, className, ...props }: RevealProps) {
  return (
    <div className={cn("reveal", className)} {...props}>
      {children}
    </div>
  )
}
