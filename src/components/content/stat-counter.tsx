"use client"

import { useEffect, useRef, useState } from "react"
import {
  Clapperboard,
  Eye,
  Scissors,
  Users,
  type LucideIcon,
} from "lucide-react"

import type { Stat } from "@/lib/content-types"
import { cn } from "@/lib/utils"

interface StatCounterProps {
  value: string
  label: string
  icon?: Stat["icon"]
  source?: string
  featured?: boolean
  className?: string
}

interface ParsedStat {
  target: number
  amount: string
  suffix: string
}

const statIcons: Record<NonNullable<Stat["icon"]>, LucideIcon> = {
  views: Eye,
  brands: Users,
  content: Clapperboard,
  edited: Scissors,
}

function parseStat(value: string): ParsedStat | null {
  const match = /^(\d+(?:\.\d+)?)(.*)$/.exec(value.trim())
  if (!match) return null
  const target = Number(match[1])
  if (!Number.isFinite(target)) return null
  return { target, amount: match[1], suffix: match[2] ?? "" }
}

function formatCount(current: number, target: number): string {
  if (Number.isInteger(target)) return String(Math.round(current))
  const decimals = String(target).split(".")[1]?.length ?? 0
  return current.toFixed(decimals)
}

/** Stat card. Counts up in view; reduced motion keeps the final figure. */
export function StatCounter({
  value,
  label,
  icon,
  source,
  featured = false,
  className,
}: StatCounterProps) {
  const parsed = parseStat(value)
  const ref = useRef<HTMLDivElement>(null)
  const [current, setCurrent] = useState(parsed?.target ?? 0)
  const Icon = icon ? statIcons[icon] : null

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

  const amount = parsed ? formatCount(current, parsed.target) : value
  const suffix = parsed?.suffix ?? ""

  return (
    <div
      className={cn(
        "stat-slate group relative h-full overflow-hidden rounded-2xl border transition duration-300",
        featured
          ? "border-brand-lime/35 bg-[radial-gradient(ellipse_at_15%_0%,#183329_0%,#0a120f_55%,#070c0a_100%)] shadow-[0_28px_70px_-40px_rgba(0,0,0,0.95)]"
          : "border-ivory/12 bg-ivory/[0.025] hover:border-ivory/25 hover:bg-ivory/[0.04] motion-safe:hover:-translate-y-0.5",
        className
      )}
      ref={ref}
    >
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute -top-20 -right-10 size-44 rounded-full bg-brand-lime/15 blur-3xl transition-opacity duration-500",
          featured ? "opacity-100" : "opacity-0 group-hover:opacity-100"
        )}
      />
      <div className="relative flex h-full flex-col p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          {Icon ? (
            <span className="grid size-11 place-items-center rounded-xl border border-brand-lime/25 bg-brand-lime/10 text-brand-lime shadow-[0_0_26px_-10px_rgba(182,255,130,0.65)] transition duration-300 group-hover:border-brand-lime/55 group-hover:bg-brand-lime/15">
              <Icon aria-hidden="true" size={19} strokeWidth={1.6} />
            </span>
          ) : (
            <span />
          )}
        </div>

        <dd
          className={cn(
            "mt-6 font-display leading-none tracking-[-0.03em] text-ivory tabular-nums",
            featured ? "text-5xl sm:text-6xl" : "text-5xl"
          )}
        >
          {amount}
          {suffix && <span className="text-brand-lime">{suffix}</span>}
        </dd>
        <dt
          className={cn(
            "mt-3 font-mono text-[10px] tracking-[0.16em] uppercase",
            featured ? "text-brand-lime/90" : "text-ivory/55"
          )}
        >
          {label}
        </dt>
        {source && (
          <p className="mt-1.5 text-[11px] leading-4 text-ivory/40">{source}</p>
        )}
      </div>
    </div>
  )
}
