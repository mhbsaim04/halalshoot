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

export function HeroIris({ targetOpenness = 1 }: { targetOpenness?: number }) {
  const reduceMotion = useReducedMotion()
  const irisRef = useRef<HTMLDivElement>(null)
  const introOpenness = useMotionValue(1)
  const userOpenness = useMotionValue(targetOpenness)
  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const pointerRotate = useMotionValue(0)
  const openness = useMotionValue(1)
  const springX = useSpring(pointerX, { damping: 24, stiffness: 60 })
  const springY = useSpring(pointerY, { damping: 24, stiffness: 60 })
  const springRotate = useSpring(pointerRotate, { damping: 26, stiffness: 70 })
  const { scrollYProgress } = useScroll({
    target: irisRef,
    offset: ["start start", "end start"],
  })
  const scrollOpenness = useTransform(scrollYProgress, [0, 1], [1, 0.28])

  useEffect(() => {
    function syncOpenness() {
      openness.set(
        reduceMotion
          ? targetOpenness
          : introOpenness.get() * scrollOpenness.get() * userOpenness.get()
      )
    }

    const unsubIntro = introOpenness.on("change", syncOpenness)
    const unsubScroll = scrollOpenness.on("change", syncOpenness)
    const unsubUser = userOpenness.on("change", syncOpenness)
    syncOpenness()

    return () => {
      unsubIntro()
      unsubScroll()
      unsubUser()
    }
  }, [
    introOpenness,
    openness,
    reduceMotion,
    scrollOpenness,
    targetOpenness,
    userOpenness,
  ])

  useMotionValueEvent(openness, "change", (value) => {
    irisRef.current?.style.setProperty("--aperture-openness", String(value))
  })

  useEffect(() => {
    if (reduceMotion) {
      userOpenness.set(targetOpenness)
      return
    }

    const controls = animate(userOpenness, targetOpenness, {
      duration: 0.55,
      ease: [0.16, 1, 0.3, 1],
    })

    return () => controls.stop()
  }, [reduceMotion, targetOpenness, userOpenness])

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
        pointerRotate.set(0)
        return
      }

      const normX = (event.clientX - bounds.left) / bounds.width - 0.5
      const normY = (event.clientY - bounds.top) / bounds.height - 0.5
      pointerX.set(normX * 22)
      pointerY.set(normY * 22)
      pointerRotate.set(normX * 10)
    }

    window.addEventListener("pointermove", trackPointer, { passive: true })
    return () => window.removeEventListener("pointermove", trackPointer)
  }, [pointerRotate, pointerX, pointerY, reduceMotion])

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 grid place-items-center overflow-hidden text-brand-lime/40"
      ref={irisRef}
      style={{
        rotate: reduceMotion ? 0 : springRotate,
        x: reduceMotion ? 0 : springX,
        y: reduceMotion ? 0 : springY,
      }}
    >
      <div className="relative grid place-items-center">
        <div className="hero-focus-ring pointer-events-none absolute size-[min(92vw,30rem)] rounded-full border border-dashed border-brand-lime/15 sm:size-[min(94vw,48rem)] lg:size-[min(86vw,60rem)]" />
        <ApertureMark className="size-[min(82vw,24rem)] sm:size-[min(88vw,42rem)] lg:size-[min(78vw,54rem)]" />
      </div>
    </motion.div>
  )
}
