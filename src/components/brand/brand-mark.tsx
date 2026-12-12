import Image from "next/image"

type BrandMarkVariant = "aperture" | "clapperboard"

const marks: Record<
  BrandMarkVariant,
  { src: string; width: number; height: number }
> = {
  aperture: {
    src: "/assets/aperture photography icon_8153232.png",
    width: 1200,
    height: 1200,
  },
  clapperboard: {
    src: "/assets/Clapperboard_design.png",
    width: 800,
    height: 697,
  },
}

interface BrandMarkProps {
  variant: BrandMarkVariant
  className?: string
}

/** Decorative brand artwork used as a section accent. */
export function BrandMark({ variant, className }: BrandMarkProps) {
  const mark = marks[variant]

  return (
    <Image
      alt=""
      aria-hidden="true"
      className={className}
      height={mark.height}
      sizes="(min-width: 1024px) 18rem, 12rem"
      src={mark.src}
      width={mark.width}
    />
  )
}
