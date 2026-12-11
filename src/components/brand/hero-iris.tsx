"use client"

import { useEffect, useRef } from "react"
import {
  animate,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react"

import { ApertureMark } from "@/components/brand/aperture-mark"

export function HeroIris() {
  const reduceMotion = useReducedMotion()
  const irisRef = useRef<HTMLDivElement>(null)
  const introOpenness = useMotionValue(1)
  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const openness = useMotionValue(1)
  const springX = useSpring(pointerX, { damping: 24, stiffness: 60 })
  const springY = useSpring(pointerY, { damping: 24, stiffness: 60 })
  const { scrollYProgress } = useScroll({
    target: irisRef,
    offset: ["start start", "end start"],
  })
  const scrollOpenness = useTransform(scrollYProgress, [0, 1], [1, 0.28])
  useMotionValueEvent(introOpenness, "change", () => {
    openness.set(reduceMotion ? 1 : introOpenness.get() * scrollOpenness.get())
  })
  useMotionValueEvent(scrollOpenness, "change", () => {
    openness.set(reduceMotion ? 1 : introOpenness.get() * scrollOpenness.get())
  })
  useMotionValueEvent(openness, "change", (value) => {
    irisRef.current?.style.setProperty("--aperture-openness", String(value))
  })

  useEffect(() => {
    if (reduceMotion) return

    introOpenness.set(0.12)
    const controls = animate(introOpenness, 1, {
      duration: 1.15,
      ease: [0.16, 1, 0.3, 1],
    })

    return () => controls.stop()
  }, [introOpenness, reduceMotion])

  useEffect(() => {
    if (reduceMotion) return

    function trackPointer(event: PointerEvent) {
      const bounds = irisRef.current?.getBoundingClientRect()
      if (
        event.pointerType !== "mouse" ||
        !window.matchMedia("(hover: hover) and (pointer: fine)").matches ||
        !bounds ||
        event.clientX < bounds.left ||
        event.clientX > bounds.right ||
        event.clientY < bounds.top ||
        event.clientY > bounds.bottom
      ) {
        pointerX.set(0)
        pointerY.set(0)
        return
      }

      pointerX.set(((event.clientX - bounds.left) / bounds.width - 0.5) * 14)
      pointerY.set(((event.clientY - bounds.top) / bounds.height - 0.5) * 14)
    }

    window.addEventListener("pointermove", trackPointer, { passive: true })
    return () => window.removeEventListener("pointermove", trackPointer)
  }, [pointerX, pointerY, reduceMotion])

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 grid place-items-center overflow-hidden text-brand-lime/35"
      ref={irisRef}
      style={{
        x: reduceMotion ? 0 : springX,
        y: reduceMotion ? 0 : springY,
      }}
    >
      <ApertureMark className="size-[min(82vw,24rem)] sm:size-[min(88vw,42rem)] lg:size-[min(78vw,54rem)]" />
    </motion.div>
  )
}
