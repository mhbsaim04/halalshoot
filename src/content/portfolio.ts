import type {
  PortfolioCategory,
  PortfolioItem,
  PortfolioWorkType,
} from "@/lib/content-types"

const catalog = [
  [
    "j7O-xmWQ6g0",
    "Promotional content for the Darut Tawheed Al Madaniyyah Madrasa | Video Produced By Halal Shoot",
    ["Islamic", "Institutional"],
  ],
  ["vlyE5CLP4d8", "Product Promotional Video", ["Commercial"]],
  [
    "XJNtM-_DKhI",
    "Halal Shoot's production | Jubba Collection | Moroccan Thobe",
    ["Commercial"],
  ],
  [
    "ChefME1fJhc",
    "Recent product promo video production for Revel Man Glow X Face Bar!",
    ["Commercial"],
  ],
  [
    "cVL4X8i3qw4",
    "Real Estate Promo Project featuring Takbir Properties",
    ["Real Estate"],
  ],
  ["FgP8eLlb3OA", "OVC for Taher Store | Script to Screen", ["Commercial"]],
  ["Jorm3UbHjRg", "Promo Project for ZEIN perfume brand", ["Commercial"]],
  [
    "9dPWf_4tCJA",
    "Motion Graphics Video Production for Adjustable Table Builder | Halal Shoot",
    ["Motion Graphics or Animation", "Commercial"],
  ],
  [
    "gDuyTiFI0OU",
    "Production of an animated promo video for Saqafa Academy's courses",
    ["Motion Graphics or Animation", "Commercial", "Institutional"],
  ],
  [
    "3e6voieBolI",
    "New Brand Launch Teaser | Motion Graphics Promo Video for Taher Store | Halal Shoot's Production",
    ["Motion Graphics or Animation", "Commercial"],
  ],
  ["Bq2Qk7W0_GM", "Islamic Dawah Content", ["Islamic"]],
  ["l703-pht1ZY", "Educational Islamic Content", ["Islamic", "Institutional"]],
  ["FjJ5el5RDBg", "Book Promotional Video | Our Production", ["Commercial"]],
  ["kOyzIutv6Z0", "Institutional Promotional Content", ["Institutional"]],
  [
    "MdE_F2OV-RU",
    "Land for Sale | Filmed & Edited by Halal Shoot",
    ["Real Estate"],
  ],
  [
    "h5eY1Z5mmWs",
    "Clothing Store Promo Video | Winter Wear | Jontu Garments",
    ["Commercial"],
  ],
  ["AdeWGB7Q8iY", "Product Promo | Run Footwear", ["Commercial"]],
  ["H1Oo-pEQvOM", "wafilife.com Book Promo Content", ["Commercial"]],
  ["ijgKUP0spzQ", "Product Promo Content for Jubba Collection", ["Commercial"]],
  [
    "oiE3stIGi3M",
    "Gadget Promo Content | Recent project for Abdullah Mart",
    ["Commercial"],
  ],
  ["ajRhiMwZldQ", "Promotional Content for SKY BAZAR BD", ["Commercial"]],
  ["INtB5ozLEJw", "Refine Publication Book Promo", ["Commercial"]],
  [
    "4VnqgpWI_oA",
    "Kids Book Promotion Video for Refine Publication",
    ["Commercial"],
  ],
  ["GuRjF76zh7Q", "Promotional content for Mati", ["Commercial"]],
  ["pBe8VeXSVWM", "Spoken English Book Promo", ["Commercial"]],
  ["WzQ3BXN6aAw", "Bron Velvet | Sky Bazar BD", ["Commercial"]],
  [
    "CrKeHvyHN_g",
    "Creative & Engaging Content for Revelman Leaf Balm",
    ["Commercial"],
  ],
  [
    "AFRdAcEGm8c",
    "Attention-grabbing Video Production For Our Client Mati",
    ["Commercial"],
  ],
  ["HJH9kjhM9S4", "Another production for our client Mati", ["Commercial"]],
  [
    "XWlRtJpNKek",
    "Promo Content of Muslim Kids Spoken English Series",
    ["Commercial", "Islamic"],
  ],
  [
    "Ioba2ss9-Tc",
    "Clothing product video production without model and voice-over",
    ["Commercial"],
  ],
  ["g7dw2-J9Q5Y", "Tushar's Learning Academy", ["Commercial", "Institutional"]],
  ["I7uzcSNughg", "Bron Velvet promo for Sky Bazar BD", ["Commercial"]],
  ["1VfcOC-WzJY", "Izaan's product promotional content", ["Commercial"]],
  [
    "1daHEqPnnwQ",
    "Tour Video Production for Darut Tawheed Al Madaniyyah Madrasa, Feni",
    ["Islamic", "Institutional"],
  ],
  [
    "qF374Acx-dU",
    "Mattress Topper Product Promo | Motion Graphics Video Production for Taher Store",
    ["Commercial", "Motion Graphics or Animation"],
  ],
  [
    "5xJVOBjYpvc",
    "Uddin Builders | Housing Project Promotion in Dhaka",
    ["Real Estate"],
  ],
  [
    "yWpc_ymkgeE",
    "Foldable Boti Product Promo for Da Boti House",
    ["Commercial"],
  ],
  [
    "Pe_0VMHwtLg",
    "Google Ads Offline Conversion Tracking | Oct Unlocked",
    ["Commercial"],
  ],
  [
    "kJYv9CpzkZU",
    "Promotional Video Editing for Sheikhul Fashions",
    ["Commercial"],
  ],
  [
    "mntp_yF56ww",
    "Experience the quality of our Video Editing Service",
    ["Commercial"],
  ],
  [
    "gzSUs4Kl1L4",
    "Elevate your content with our Video Editing Service",
    ["Commercial"],
  ],
  ["p9EeBPaGmSY", "Promo Content Edited for Grean Mart", ["Commercial"]],
  ["smprINAuvNY", "Video Editing Service | Client: E-Fatah", ["Commercial"]],
  ["MZckyRrc11A", "Sunnah Bazar | Product Promo", ["Commercial"]],
  ["GnqfETWULIw", "Taher Store's Product Promo", ["Commercial"]],
  ["yhvAW0RXUzM", "Taher's Store Blanket Promotion", ["Commercial"]],
  ["VjP4oMJua4U", "Insha Organic shop's promotional video", ["Commercial"]],
  ["ocKq8ZwOdis", "Brand Promo Content of Green Mart", ["Commercial"]],
  ["4RObdczE2CM", "Taher Store Mattress Topper Promo", ["Commercial"]],
  ["BygMQvyVcEk", "Honey Product Promo | Sunnah Bazar", ["Commercial"]],
  [
    "8flScl0Zrck",
    "Professional Video Editing | Property Decision Advisor",
    ["Personal Branding", "Real Estate"],
  ],
  ["UB5hKuGIPCU", "Mosquito Net Product Promo | Taher Store", ["Commercial"]],
  ["dNHEJojbkEs", "Sushi Food Promotional Video", ["Commercial"]],
  [
    "_6btQBGI5nE",
    "Business Advice for Entrepreneurs | Personal Branding",
    ["Personal Branding"],
  ],
  ["4uQKW8qK-nc", "পডকাস্ট তৈরীর জন্য মানসম্মত স্টুডিও খুঁজছেন??", ["Podcast"]],
  [
    "KUMHcYk8Qhk",
    "ক্রিকেটার মৃত্যুঞ্জয় চৌধুরী হালালশুটেই কেন?? | Book Your Podcast Slot with Halal Shoot",
    ["Podcast"],
  ],
  [
    "_1YZJAI94yo",
    "Mishkat Cultural Centre's Organizational Activities & Future Plans | Documentary by Halal Shoot",
    ["Documentary", "Institutional"],
  ],
  [
    "n4D3-AP5dec",
    "Institution Promotional Video Editing with mobile recording raw footage for Madrasatut Tawheed  | Edited by Halal Shoot",
    ["Institutional"],
  ],
] as const satisfies readonly [string, string, readonly PortfolioCategory[]][]

const descriptionsById: Readonly<Record<string, string>> = {
  "j7O-xmWQ6g0":
    "Video Created by Halal Shoot\n\nSchedule your session with Halal Shoot:\nEmail: shoothalal@gmail.com\nPhone: 01605956836 (WhatsApp) / 01816271003\n\nFacebook: www.facebook.com/halalshoot/\nInstagram: www.instagram.com/halalshoot/\nLinkedIn: www.linkedin.com/company/halalshoot/\n\n#videography #cinematography #videoproductioncompany #videoproduction #halal #shoot #islamic #promo #ContentCreation #contentstrategy #videoeditingservices #videoediting",
  vlyE5CLP4d8:
    "This promotional content of Jilbab was entirely produced by Halal Shoot Studio, from filming to final edit.\n\nBook your session with Halal Shoot:\nEmail: shoothalal@gmail.com\nPhone: 01605956836 (WhatsApp) / 01816271003\nFacebook: facebook.com/halalshoot\n\n#ProductVideo #productvideography #videography #cinematography #videoproductioncompany #videoproduction #halal #shoot #contentmarketing #contentstrategy #contentcreator",
  "XJNtM-_DKhI":
    "Want to promote your product or brand with professional and quality visuals?\nLet’s collaborate!\nEmail: shoothalal@gmail.com\nPhone: 01605956836 (WhatsApp) / 01816271003",
  ChefME1fJhc:
    "Our recent product promotional video production for Revel Man Glow X Face Bar.\n\nAt Halal Shoot, we create engaging product promo content that highlights product features, captures attention, and helps brands connect with their target audience.\n\nWant to promote your product or brand with professional and quality visuals?\n\nLet's shoot with Halal Shoot\nEmail: shoothalal@gmail.com\nPhone/WhatsApp: 01605956836\n\nHalal Shoot – Where Creativity Meets Halal.\n\n#halalshoot #videoproduction #contentstrategy",
  "9dPWf_4tCJA":
    "We crafted a sleek motion graphics video for our client, Adjustable Table Builder, showcasing their product with dynamic visuals and smooth animations to deliver a clear brand message that converts viewers into customers.",
  gDuyTiFI0OU:
    "We create engaging product promo content that highlights product features, captures attention, and helps brands connect with their target audience through impactful visual storytelling.",
  "3e6voieBolI":
    "A promotional motion graphics video created for Taher Store to build excitement around their upcoming brand launch — keeping the brand name a secret for now.",
  "qF374Acx-dU":
    "A motion graphics video production project for Taher Store, highlighting their mattress topper product through engaging visuals and creative animation.",
  "4uQKW8qK-nc":
    "Let's shoot with Halal Shoot\n\n✉️Email: shoothalal@gmail.com\n☎️Phone/WhatsApp: 01605956836\n\n📍Location: 9th floor, Haji Siddique Square, Court Building Road, Feni, Bangladesh, 3900\n\n#podcast #studiorental #podcasting #creativestudio #halalshoot",
  KUMHcYk8Qhk:
    "আপনার স্লট বুক করতে আজই যোগাযোগ করুনঃ\n\n✉️Email: shoothalal@gmail.com\n☎️Phone/WhatsApp: 01605956836",
  _1YZJAI94yo:
    "This 2-minute 47-second documentary highlights MCC's organizational activities, Dawah initiatives, and future plans, offering a glimpse into its vision and ongoing efforts.\n\n🎬 Produced by Halal Shoot!\n\nNeed a professional documentary or promotional video for your organization? Let's collaborate!\n✉️Email: shoothalal@gmail.com\n☎️Phone/WhatsApp: 01605956836\n\n#dawah #documentary  #OrganizationalActivities #videoproduction #HalalShoot",
  "n4D3-AP5dec":
    "A simple mobile recording can become an engaging and professional promotional video with the right editing approach.\n\nFor Madrasatut Tawheed, we transformed client-provided raw mobile footage into an engaging institutional promotional video.\n\nHave raw footage? Let us turn it into something meaningful!\n\n\n#madrasah  #videoediting  #promotionalvideo  #CreativeEditing #HalalShoot",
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
  "dNHEJojbkEs",
  "_6btQBGI5nE",
  "n4D3-AP5dec",
])

const youtubePortfolioItems: readonly PortfolioItem[] = catalog.map(
  ([videoId, title, categories]) => ({
    id: videoId,
    title,
    categories,
    workType: editingVideoIds.has(videoId) ? "editing" : "production",
    videoSource: "youtube",
    videoId,
    thumbnail: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
    ...(descriptionsById[videoId]
      ? { description: descriptionsById[videoId] }
      : {}),
  })
)

/**
 * Facebook-hosted items (e.g. podcast reels) that have no YouTube
 * equivalent. Thumbnail is downloaded locally because Facebook's
 * signed cdn URLs expire.
 */
const facebookPortfolioItems: readonly PortfolioItem[] = [
  {
    id: "facebook-1925146028036218",
    title:
      "লোকাল বিজনেস GROWTH আদৌ সম্ভব? | Halal Shoot x PodBhai Podcast | EP: 11",
    categories: ["Podcast"],
    workType: "production",
    videoSource: "facebook",
    videoId: "1925146028036218",
    link: "https://www.facebook.com/share/v/1FjaMQoamF/",
    thumbnail: "/assets/podcast/podbh-ep11.jpg",
    description:
      "Guest: Nurun Nabi\nFounder, Grean Mart\nHost: Sayem Chowdhury",
  },
]

export const portfolioItems: readonly PortfolioItem[] = [
  ...youtubePortfolioItems,
  ...facebookPortfolioItems,
]

/**
 * Videos pinned to the front of each Projects-page tab. The homepage
 * "Selected work" preview shows the first three of the production order,
 * so both surfaces stay in sync through this single list.
 */
export const portfolioPriorityIds: Record<
  PortfolioWorkType,
  readonly string[]
> = {
  production: ["cVL4X8i3qw4", "FgP8eLlb3OA"],
  editing: ["gzSUs4Kl1L4", "ocKq8ZwOdis"],
}

export function sortByPortfolioPriority<T extends { id: string }>(
  items: readonly T[],
  workType: PortfolioWorkType
): T[] {
  const priorityIds = portfolioPriorityIds[workType]

  return [...items].sort((a, b) => {
    const priorityA = priorityIds.indexOf(a.id)
    const priorityB = priorityIds.indexOf(b.id)
    if (priorityA === -1 && priorityB === -1) return 0
    if (priorityA === -1) return 1
    if (priorityB === -1) return -1
    return priorityA - priorityB
  })
}

export const portfolioPlaylists = {
  production:
    "https://www.youtube.com/playlist?list=PLVCgzAV3C_aPQsxG9eIt5TjbRxSZCsHUN",
  editing:
    "https://www.youtube.com/playlist?list=PLVCgzAV3C_aNs_Fm8gGAEe-bRg17ZIz35",
} as const
