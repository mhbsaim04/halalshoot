import type { Client } from "@/lib/content-types"

const logoDir = "/assets/clients-logo-with-whom-we-wroked-or-still-working"

export const clients: readonly Client[] = [
  {
    id: "wafilife",
    name: "WafiLife",
    src: `${logoDir}/1-wafilife.png`,
    alt: "WafiLife logo",
  },
  {
    id: "fly-rihlah",
    name: "Fly Rihlah Aviation",
    src: `${logoDir}/2-flyrihla.png`,
    alt: "Fly Rihlah Aviation logo",
  },
  {
    id: "sunnah-bazar",
    name: "Sunnah Bazar",
    src: `${logoDir}/3-sunnahbazar.webp`,
    alt: "Sunnah Bazar logo",
  },
  {
    id: "jubbah-collection",
    name: "Jubbah Collection",
    src: `${logoDir}/4-jubbabd_logo.svg`,
    alt: "Jubbah Collection logo",
  },
  {
    id: "taher-store",
    name: "Taher Store",
    src: `${logoDir}/5-taherstore.png`,
    alt: "Taher Store logo",
  },
  {
    id: "darut-tawheed-madrasah",
    name: "Darut Tawheed Al-Madaniyyah Madrasah",
    src: `${logoDir}/6-dtm.png`,
    alt: "Darut Tawheed Al-Madaniyyah Madrasah logo",
  },
  {
    id: "greanmart",
    name: "GreanMart",
    src: `${logoDir}/7-greanmart.png`,
    alt: "GreanMart logo",
  },
]
