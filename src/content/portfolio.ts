import type { PortfolioCategory, PortfolioItem } from "@/lib/content-types"

const catalog = [
  ["Jorm3UbHjRg", "Promo Project for ZEIN perfume brand", "Commercial"],
  ["Bq2Qk7W0_GM", "Islamic Dawah Content", "Commercial"],
  ["l703-pht1ZY", "Educational Islamic Content", "Commercial"],
  ["FjJ5el5RDBg", "Book Promotional Video | Our Production", "Commercial"],
  ["kOyzIutv6Z0", "Institutional Promotional Content", "Commercial"],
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
  ["oiE3stIGi3M", "Recent project for Abdullah Mart", "Commercial"],
  ["ajRhiMwZldQ", "Promotional Content for SKY BAZAR BD", "Commercial"],
  ["FgP8eLlb3OA", "OVC for Taher Store | Script to Screen", "Commercial"],
  ["INtB5ozLEJw", "Refine Publication Book Promo", "Commercial"],
  [
    "4VnqgpWI_oA",
    "Kids Book Promotion Video for Refine Publication",
    "Commercial",
  ],
  ["GuRjF76zh7Q", "Promotional content for Mati", "Commercial"],
  [
    "cVL4X8i3qw4",
    "Real Estate Promo Project featuring Takbir Properties",
    "Real Estate",
  ],
  ["pBe8VeXSVWM", "Spoken English Book Promo", "Commercial"],
  ["WzQ3BXN6aAw", "Bron Velvet | Sky Bazar BD", "Commercial"],
  ["CrKeHvyHN_g", "Content for Revelman Leaf Balm", "Commercial"],
  ["AFRdAcEGm8c", "Video Production For Our Client Mati", "Commercial"],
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
    "Commercial",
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
  ["VjP4oMJua4U", "Insha Organic promotional video", "Commercial"],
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
    "Commercial",
  ],
] as const satisfies readonly [string, string, PortfolioCategory][]

const editingVideoIds = new Set([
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
  })
)

export const portfolioPlaylists = {
  production:
    "https://www.youtube.com/playlist?list=PLVCgzAV3C_aPQsxG9eIt5TjbRxSZCsHUN",
  editing:
    "https://www.youtube.com/playlist?list=PLVCgzAV3C_aNs_Fm8gGAEe-bRg17ZIz35",
} as const
