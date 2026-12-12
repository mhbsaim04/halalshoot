"use client"

import { useEffect, useRef, type ComponentProps } from "react"

import { cn } from "@/lib/utils"

type RevealProps = ComponentProps<"div">

/** Triggers a restrained CSS reveal on scroll entry while keeping markup visible. */
export function Reveal({ children, className, ...props }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      typeof IntersectionObserver === "undefined"
    ) {
      node.dataset.revealed = "true"
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          node.dataset.revealed = "true"
          observer.disconnect()
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -4% 0px" }
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <div className={cn("reveal", className)} ref={ref} {...props}>
      {children}
    </div>
  )
}
