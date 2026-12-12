import { ApertureMark } from "@/components/brand/aperture-mark"
import type { Value } from "@/lib/content-types"

interface ValueCardProps {
  value: Value
}

/** Principle card. Hover and keyboard focus open the aperture accent. */
export function ValueCard({ value }: ValueCardProps) {
  return (
    <article
      aria-labelledby={`value-${value.id}-title`}
      className="value-card group relative flex min-h-72 flex-col border border-ivory/15 bg-card/70 p-6 transition-colors hover:border-brand-lime/50 focus-visible:border-brand-lime focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-lime sm:min-h-80 sm:p-8"
      tabIndex={0}
    >
      <div className="flex items-start justify-end">
        <ApertureMark className="size-16 text-brand-lime sm:size-20" />
      </div>
      <h3
        className="mt-auto pt-16 font-display text-3xl leading-[1.05] tracking-[-0.04em] text-ivory"
        id={`value-${value.id}-title`}
      >
        {value.title}
      </h3>
      <p className="mt-4 max-w-sm text-sm leading-6 text-ivory/60">
        {value.description}
      </p>
    </article>
  )
}
