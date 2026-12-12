import Image from "next/image"

import { ApertureMark } from "@/components/brand/aperture-mark"
import type { TeamMember } from "@/lib/content-types"

function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("")
}

/** Portrait team card. A missing photo becomes initials inside the aperture frame. */
export function TeamCard({ member }: { member: TeamMember }) {
  const photo = member.photo?.trim()

  return (
    <article className="flex h-full flex-col border border-ivory/15 bg-card/60">
      <div className="relative aspect-[3/4] overflow-hidden bg-[#111a17]">
        {photo ? (
          <Image
            alt=""
            className="object-cover"
            fill
            sizes="(min-width: 1024px) 28vw, 78vw"
            src={photo}
          />
        ) : (
          <div className="absolute inset-0 grid place-items-center">
            <ApertureMark className="size-40 text-brand-lime" />
            <span className="relative font-display text-3xl tracking-tight text-ivory">
              {initials(member.name)}
            </span>
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-2xl tracking-tight text-ivory">
          {member.name}
        </h3>
        <p className="mt-1 font-mono text-[10px] tracking-[0.16em] text-brand-lime uppercase">
          {member.role}
        </p>
        <p className="mt-4 text-sm leading-6 text-ivory/60">{member.bio}</p>
        {member.socials && member.socials.length > 0 && (
          <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-2">
            {member.socials.map((social) => (
              <li key={social.href}>
                <a
                  className="font-mono text-[10px] tracking-[0.12em] text-ivory/70 uppercase hover:text-brand-lime"
                  href={social.href}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  {social.label}
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  )
}
