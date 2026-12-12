import type { PortfolioCategory, PortfolioItem } from "@/lib/content-types"

const catalog = [
  [
    "cVL4X8i3qw4",
    "Real Estate Promo Project featuring Takbir Properties",
    "Real Estate",
  ],
  ["FgP8eLlb3OA", "OVC for Taher Store | Script to Screen", "Commercial"],
  ["Jorm3UbHjRg", "Promo Project for ZEIN perfume brand", "Commercial"],
  ["Bq2Qk7W0_GM", "Islamic Dawah Content", "Islamic"],
  ["l703-pht1ZY", "Educational Islamic Content", "Islamic"],
  ["FjJ5el5RDBg", "Book Promotional Video | Our Production", "Commercial"],
  ["kOyzIutv6Z0", "Institutional Promotional Content", "Institutional"],
  [
    "MdE_F2OV-RU",
    "Land for Sale | Filmed & Edited by Halal Shoot",
    "Real Estate",
  ],
  [
    "h5eY1Z5mmWs",
    "Clothing Store Promo Video | Winter Wear | Jontu Garments",
    "Commercial",
  ],
  ["AdeWGB7Q8iY", "Product Promo | Run Footwear", "Commercial"],
  ["H1Oo-pEQvOM", "wafilife.com Book Promo Content", "Commercial"],
  ["ijgKUP0spzQ", "Product Promo Content for Jubba Collection", "Commercial"],
  [
    "oiE3stIGi3M",
    "Gadget Promo Content | Recent project for Abdullah Mart",
    "Commercial",
  ],
  ["ajRhiMwZldQ", "Promotional Content for SKY BAZAR BD", "Commercial"],
  ["INtB5ozLEJw", "Refine Publication Book Promo", "Commercial"],
  [
    "4VnqgpWI_oA",
    "Kids Book Promotion Video for Refine Publication",
    "Commercial",
  ],
  ["GuRjF76zh7Q", "Promotional content for Mati", "Commercial"],
  ["pBe8VeXSVWM", "Spoken English Book Promo", "Commercial"],
  ["WzQ3BXN6aAw", "Bron Velvet | Sky Bazar BD", "Commercial"],
  [
    "CrKeHvyHN_g",
    "Creative & Engaging Content for Revelman Leaf Balm",
    "Commercial",
  ],
  [
    "AFRdAcEGm8c",
    "Attention-grabbing Video Production For Our Client Mati",
    "Commercial",
  ],
  ["HJH9kjhM9S4", "Another production for our client Mati", "Commercial"],
  [
    "XWlRtJpNKek",
    "Promo Content of Muslim Kids Spoken English Series",
    "Commercial",
  ],
  [
    "Ioba2ss9-Tc",
    "Clothing product video production without model and voice-over",
    "Commercial",
  ],
  ["g7dw2-J9Q5Y", "Tushar's Learning Academy", "Commercial"],
  ["I7uzcSNughg", "Bron Velvet promo for Sky Bazar BD", "Commercial"],
  ["1VfcOC-WzJY", "Izaan's product promotional content", "Commercial"],
  [
    "1daHEqPnnwQ",
    "Tour Video Production for Darut Tawheed Al Madaniyyah Madrasa, Feni",
    "Islamic",
  ],
  ["qF374Acx-dU", "Mattress Topper Product Promo | Taher Store", "Commercial"],
  [
    "5xJVOBjYpvc",
    "Uddin Builders | Housing Project Promotion in Dhaka",
    "Real Estate",
  ],
  [
    "yWpc_ymkgeE",
    "Foldable Boti Product Promo for Da Boti House",
    "Commercial",
  ],
  [
    "Pe_0VMHwtLg",
    "Google Ads Offline Conversion Tracking | Oct Unlocked",
    "Commercial",
  ],
  [
    "kJYv9CpzkZU",
    "Promotional Video Editing for Sheikhul Fashions",
    "Commercial",
  ],
  [
    "mntp_yF56ww",
    "Experience the quality of our Video Editing Service",
    "Commercial",
  ],
  [
    "gzSUs4Kl1L4",
    "Elevate your content with our Video Editing Service",
    "Commercial",
  ],
  ["p9EeBPaGmSY", "Promo Content Edited for Grean Mart", "Commercial"],
  ["smprINAuvNY", "Video Editing Service | Client: E-Fatah", "Commercial"],
  ["MZckyRrc11A", "Sunnah Bazar | Product Promo", "Commercial"],
  ["GnqfETWULIw", "Taher Store's Product Promo", "Commercial"],
  ["yhvAW0RXUzM", "Taher's Store Blanket Promotion", "Commercial"],
  ["VjP4oMJua4U", "Insha Organic shop's promotional video", "Commercial"],
  ["ocKq8ZwOdis", "Brand Promo Content of Green Mart", "Commercial"],
  ["4RObdczE2CM", "Taher Store Mattress Topper Promo", "Commercial"],
  ["BygMQvyVcEk", "Honey Product Promo | Sunnah Bazar", "Commercial"],
  [
    "8flScl0Zrck",
    "Professional Video Editing | Property Decision Advisor",
    "Real Estate",
  ],
  ["UB5hKuGIPCU", "Mosquito Net Product Promo | Taher Store", "Commercial"],
  ["dNHEHojbkEs", "Sushi Food Promotional Video", "Commercial"],
  [
    "_6btQBGI5nE",
    "Business Advice for Entrepreneurs | Personal Branding",
    "Personal Branding",
  ],
  ["4uQKW8qK-nc", "পডকাস্ট তৈরীর জন্য মানসম্মত স্টুডিও খুঁজছেন??", "Podcast"],
  [
    "KUMHcYk8Qhk",
    "ক্রিকেটার মৃত্যুঞ্জয় চৌধুরী হালালশুটেই কেন?? | Book Your Podcast Slot with Halal Shoot",
    "Podcast",
  ],
] as const satisfies readonly [string, string, PortfolioCategory][]

const descriptionsById: Readonly<Record<string, string>> = {
  "4uQKW8qK-nc":
    "Let's shoot with Halal Shoot\n\n✉️Email: shoothalal@gmail.com\n☎️Phone/WhatsApp: 01605958636\n\n📍Location: 9th floor, Haji Siddique Square, Court Building Road, Feni, Bangladesh, 3900\n\n#podcast #studiorental #podcasting #creativestudio #halalshoot",
  KUMHcYk8Qhk:
    "আপনার স্লট বুক করতে আজই যোগাযোগ করুনঃ\n\n✉️Email: shoothalal@gmail.com\n☎️Phone/WhatsApp: 01605958636",
}

const editingVideoIds = new Set([
  "Pe_0VMHwtLg",
  "kJYv9CpzkZU",
  "mntp_yF56ww",
  "gzSUs4Kl1L4",
  "p9EeBPaGmSY",
  "smprINAuvNY",
  "MZckyRrc11A",
  "GnqfETWULIw",
  "yhvAW0RXUzM",
  "VjP4oMJua4U",
  "ocKq8ZwOdis",
  "4RObdczE2CM",
  "BygMQvyVcEk",
  "8flScl0Zrck",
  "UB5hKuGIPCU",
  "dNHEHojbkEs",
  "_6btQBGI5nE",
])

export const portfolioItems: readonly PortfolioItem[] = catalog.map(
  ([videoId, title, category]) => ({
    id: videoId,
    title,
    category,
    workType: editingVideoIds.has(videoId) ? "editing" : "production",
    videoSource: "youtube",
    videoId,
    thumbnail: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
    ...(descriptionsById[videoId]
      ? { description: descriptionsById[videoId] }
      : {}),
  })
)

export const portfolioPlaylists = {
  production:
    "https://www.youtube.com/playlist?list=PLVCgzAV3C_aPQsxG9eIt5TjbRxSZCsHUN",
  editing:
    "https://www.youtube.com/playlist?list=PLVCgzAV3C_aNs_Fm8gGAEe-bRg17ZIz35",
} as const
