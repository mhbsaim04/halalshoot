"use client"

import { useRef, type PointerEvent, type ReactNode } from "react"

import { cn } from "@/lib/utils"

interface MagneticProps {
  children: ReactNode
  className?: string
  strength?: number
}

/** Applies a small pointer attraction only on desktop fine-pointer devices. */
export function Magnetic({
  children,
  className,
  strength = 0.12,
}: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null)

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (
      event.pointerType !== "mouse" ||
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches ||
      !ref.current
    ) {
      return
    }

    const bounds = ref.current.getBoundingClientRect()
    const offsetX = event.clientX - bounds.left - bounds.width / 2
    const offsetY = event.clientY - bounds.top - bounds.height / 2
    ref.current.style.setProperty("--magnetic-x", `${offsetX * strength}px`)
    ref.current.style.setProperty("--magnetic-y", `${offsetY * strength}px`)
  }

  function handlePointerLeave() {
    ref.current?.style.setProperty("--magnetic-x", "0px")
    ref.current?.style.setProperty("--magnetic-y", "0px")
  }

  return (
    <div
      className={cn("magnetic", className)}
      onPointerLeave={handlePointerLeave}
      onPointerMove={handlePointerMove}
      ref={ref}
    >
      {children}
    </div>
  )
}
