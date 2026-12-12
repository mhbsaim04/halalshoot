"use client"

import { useEffect, useRef, useState } from "react"

interface StatCounterProps {
  value: string
  label: string
}

interface ParsedStat {
  target: number
  suffix: string
}

function parseStat(value: string): ParsedStat | null {
  const match = /^(\d+(?:\.\d+)?)(.*)$/.exec(value.trim())
  if (!match) return null
  const target = Number(match[1])
  if (!Number.isFinite(target)) return null
  return { target, suffix: match[2] ?? "" }
}

function formatCount(current: number, target: number): string {
  if (Number.isInteger(target)) return String(Math.round(current))
  const decimals = String(target).split(".")[1]?.length ?? 0
  return current.toFixed(decimals)
}

/** Film-slate stat. Counts up in view; reduced motion keeps the final figure. */
export function StatCounter({ value, label }: StatCounterProps) {
  const parsed = parseStat(value)
  const ref = useRef<HTMLDivElement>(null)
  const [current, setCurrent] = useState(parsed?.target ?? 0)

  useEffect(() => {
    const next = parseStat(value)
    if (!next) return

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches
    if (reduced || typeof IntersectionObserver === "undefined") return

    const node = ref.current
    if (!node) return

    let frame = 0
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return
        observer.disconnect()
        const started = performance.now()
        const duration = 1100
        setCurrent(0)
        const tick = (now: number) => {
          const progress = Math.min(1, (now - started) / duration)
          const eased = 1 - (1 - progress) ** 3
          setCurrent(next.target * eased)
          if (progress < 1) frame = requestAnimationFrame(tick)
        }
        frame = requestAnimationFrame(tick)
      },
      { threshold: 0.45 }
    )

    observer.observe(node)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [value])

  const figure = parsed
    ? `${formatCount(current, parsed.target)}${parsed.suffix}`
    : value

  return (
    <div
      className="stat-slate border border-ivory/15 bg-[#111a17] px-5 py-6"
      ref={ref}
    >
      <dd className="font-display text-4xl tracking-tight text-ivory tabular-nums sm:text-5xl">
        {figure}
      </dd>
      <dt className="mt-3 font-mono text-[10px] tracking-[0.16em] text-ivory/55 uppercase">
        {label}
      </dt>
    </div>
  )
}
