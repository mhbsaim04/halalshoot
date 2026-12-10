"use client"

import { motion, useReducedMotion } from "motion/react"

import { ApertureMark } from "@/components/brand/aperture-mark"

export function HeroIris() {
  const reduceMotion = useReducedMotion()

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 grid place-items-center text-brand-lime/50"
      initial={
        reduceMotion ? false : { opacity: 0.7, scale: 0.82, rotate: -18 }
      }
      animate={{ opacity: 1, scale: 1, rotate: 0 }}
      transition={{ duration: 1.15, ease: [0.16, 1, 0.3, 1] }}
    >
      <ApertureMark className="aperture-svg size-[min(88vw,42rem)]" />
    </motion.div>
  )
}
