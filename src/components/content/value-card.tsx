import {
  ShieldCheck,
  Sparkles,
  TrendingUp,
  type LucideIcon,
} from "lucide-react"

import { ApertureMark } from "@/components/brand/aperture-mark"
import type { Value, ValueId } from "@/lib/content-types"

interface ValueCardProps {
  value: Value
  index: number
}

const valueIcons: Record<ValueId, LucideIcon> = {
  "shariah-integrity": ShieldCheck,
  "creative-quality": Sparkles,
  "brand-growth": TrendingUp,
}

/** Principle card. Hover and keyboard focus open the aperture accent. */
export function ValueCard({ value, index }: ValueCardProps) {
  const Icon = valueIcons[value.id]

  return (
    <article
      aria-labelledby={`value-${value.id}-title`}
      className="value-card group relative flex h-full min-h-64 flex-col overflow-hidden rounded-2xl border border-ivory/12 bg-ivory/[0.025] p-5 transition duration-300 hover:border-brand-lime/45 hover:bg-ivory/[0.04] focus-visible:border-brand-lime focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-lime motion-safe:hover:-translate-y-0.5 sm:p-6"
      tabIndex={0}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -right-12 size-44 rounded-full bg-brand-lime/10 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100"
      />

      <div className="relative flex items-start justify-between gap-3">
        <span className="grid size-11 place-items-center rounded-xl border border-brand-lime/25 bg-brand-lime/10 text-brand-lime shadow-[0_0_26px_-10px_rgba(182,255,130,0.65)] transition duration-300 group-hover:border-brand-lime/55 group-hover:bg-brand-lime/15">
          <Icon aria-hidden="true" size={19} strokeWidth={1.6} />
        </span>
        <span className="flex items-start gap-2">
          <span className="pt-1 font-mono text-[10px] tracking-[0.16em] text-ivory/35 tabular-nums">
            {String(index + 1).padStart(2, "0")}
          </span>
          <ApertureMark className="size-12 text-brand-lime sm:size-14" />
        </span>
      </div>

      <h3
        className="relative mt-10 font-display text-2xl leading-[1.08] tracking-[-0.03em] text-ivory transition-colors group-hover:text-brand-lime sm:text-[1.7rem]"
        id={`value-${value.id}-title`}
      >
        {value.title}
      </h3>
      <p className="relative mt-3 max-w-sm text-sm leading-6 text-ivory/60">
        {value.description}
      </p>
    </article>
  )
}
