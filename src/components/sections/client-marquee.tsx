import Image from "next/image"

import { Marquee } from "@/components/creative/marquee"
import { clients } from "@/content/clients"
import { copy } from "@/content/copy"

/**
 * Hero trust strip: client logos in a slow, edge-faded marquee.
 * Logos sit directly on the hero background (no tiles/surfaces) at a
 * uniform visual height via object-contain. SVGs carry no intrinsic
 * size, so they are rendered with explicit dimensions fitted to the
 * logo box instead of natural size; the dark-teal SVG is brightened
 * so it stays legible on the dark hero.
 */
export function ClientMarquee() {
  return (
    <div className="border-t border-ivory/10 pt-4">
      <p className="mb-4 flex items-center justify-center gap-3 font-mono text-[9px] tracking-[0.22em] text-ivory/45 uppercase">
        <span aria-hidden="true" className="h-px w-8 bg-gradient-to-r from-transparent to-brand-lime/60" />
        {copy.hero.clientsLabel}
        <span aria-hidden="true" className="h-px w-8 bg-gradient-to-l from-transparent to-brand-lime/60" />
      </p>

      <Marquee className="client-marquee" label={copy.hero.clientsLabel}>
        {clients.map((client) => (
          <span
            className="group relative flex h-14 shrink-0 items-center justify-center sm:h-16"
            key={client.id}
            title={client.name}
          >
            <span className="relative block aspect-[2/1] h-full max-w-32 px-1 py-1.5 sm:max-w-36">
              {client.src.endsWith(".svg") ? (
                <Image
                  alt={client.alt}
                  className="object-contain brightness-[1.85] saturate-[1.05] transition duration-300 group-hover:scale-[1.04] group-hover:brightness-[2.05]"
                  height={112}
                  loading="eager"
                  src={client.src}
                  style={{ height: "100%", width: "100%" }}
                  width={299}
                />
              ) : (
                <Image
                  alt={client.alt}
                  className="object-contain opacity-85 saturate-[0.85] transition duration-300 group-hover:scale-[1.04] group-hover:opacity-100 group-hover:saturate-100"
                  fill
                  loading="eager"
                  sizes="(min-width: 640px) 144px, 128px"
                  src={client.src}
                />
              )}
            </span>
          </span>
        ))}
      </Marquee>
    </div>
  )
}
