import type { Service } from "@/lib/content-types"

export const services: readonly Service[] = [
  {
    id: "studio-rental",
    title: "Studio Rental",
    description:
      "Compact podcast and content studio support in Feni and Dhaka.",
    image: "/assets/studio-rent-photocard/studio_rent_basic_pakage.png",
    gallery: [
      {
        src: "/assets/studio-rent-photocard/studio_rent_basic_pakage.png",
        title: "Feni Studio — 1 Hour Basic Package — ৳1,999",
        alt: "Halal Shoot Feni Studio 1 Hour Basic package at ৳1,999 Taka with air-conditioned space, background choice, Sony ZV-E10 with Sigma 30mm f/1.4 or Viltrox 15mm f/1.7, two Godox SL60IID lights, Godox LC500R mini, operator support, wireless or dynamic microphone, and teleprompter",
      },
      {
        src: "/assets/studio-rent-photocard/studio-for-rent-pricing-photocard.jpg",
        title: "Studio for Rent Packages",
        alt: "Halal Shoot Studio for Rent packages cover graphic",
      },
    ],
    price: "Feni ৳1,999 / hr · Dhaka from ৳3,000",
    pricing: [
      {
        location: "Feni Studio",
        duration: "1 hour",
        price: "৳1,999",
        note: "1 Hour Basic Package",
      },
      {
        location: "Dhaka Studio",
        duration: "1.5 hours",
        price: "৳3,000",
      },
      {
        location: "Dhaka Studio",
        duration: "3 hours",
        price: "৳5,000",
      },
    ],
    packageDetails: [
      "Feni 1-hour package: air-conditioned studio space",
      "Choice of one professional background",
      "Sony ZV-E10 camera with Sigma 30mm f/1.4 or Viltrox 15mm f/1.7 lens",
      "Two Godox SL60IID lights with softboxes",
      "Godox LC500R mini light",
      "Studio operator support",
      "Wireless or dynamic microphone with dedicated recorder",
      "Teleprompter available if needed",
      "Editing and additional gear cost extra",
    ],
    icon: "studio",
    cta: {
      label: "See our studio",
      href: "https://www.youtube.com/playlist?list=PLVCgzAV3C_aOkjPDywJx96Uwb8ldQ2Ngt",
      external: true,
    },
    whatsappMessage: "Hello Halal Shoot, I am interested in Studio Rental.",
  },
  {
    id: "shooting-services",
    title: "Shooting Services",
    description: "Indoor and outdoor promotional videos and event highlights.",
    icon: "camera",
    details: [
      "Indoor and outdoor promotional videos",
      "Islamic and commercial event highlights",
    ],
    cta: {
      label: "Watch shooting work",
      href: "https://www.youtube.com/playlist?list=PLVCgzAV3C_aMkTEi2YnifYIB_Z7QCePIA",
      external: true,
    },
    whatsappMessage: "Hello Halal Shoot, I am interested in Shooting Services.",
  },
  {
    id: "full-production",
    title: "Full Production",
    description:
      "Shooting and editing with voice-over, scriptwriting, and storytelling.",
    icon: "production",
    cta: {
      label: "See production work",
      href: "/portfolio?workType=production",
    },
    details: [
      "Shooting",
      "Editing",
      "Voice-over",
      "Scriptwriting",
      "Storytelling",
    ],
    packageDetails: [
      "Monthly full production package for recurring business or ongoing content needs",
      "Lower per-content pricing for a monthly commitment",
      "Additional discount for 3 or more full-production services",
    ],
    whatsappMessage:
      "Hello Halal Shoot, I am interested in Full Production, including the monthly package.",
  },
  {
    id: "pre-post-production",
    title: "Pre & Post Production",
    description:
      "Editing, voice-over, scriptwriting, and storytelling support.",
    icon: "editing",
    cta: {
      label: "See editing work",
      href: "/portfolio?workType=editing",
    },
    details: ["Editing", "Voice-over", "Scriptwriting", "Storytelling"],
    packageDetails: [
      "Monthly video editing package for recurring business or ongoing content needs",
      "Lower per-content pricing for a monthly commitment",
      "Additional discount for 3 or more video editing services",
    ],
    whatsappMessage:
      "Hello Halal Shoot, I am interested in Pre & Post Production, including the monthly editing package.",
  },
  {
    id: "podcast-production",
    title: "Podcast Production",
    description:
      "Two studio podcast packages — Basic (shooting only) and Pro (with full editing).",
    icon: "podcast",
    cta: {
      label: "See podcast work",
      href: "/portfolio?workType=production&category=Podcast",
    },
    details: ["Full podcast production", "Shooting-only support"],
    packages: [
      {
        name: "Podcast Basic",
        note: "Up to 2 hours recording",
        items: [
          "Air-conditioned studio",
          "1x wide + 1x close-up camera angle",
          "Sony ZV-E10 + Sigma 30mm f/1.4 lens",
          "1x Godox SL60IID light with softbox and grid",
          "2x RGB edge lights",
          "1 studio operator for smooth podcasting",
          "2x microphones",
        ],
        excluded: ["Editing service"],
        footnote: "* Editing & additional gear will cost extra charges.",
      },
      {
        name: "Podcast Pro",
        note: "Up to 1 hour recording",
        featured: true,
        items: [
          "Air-conditioned studio",
          "1x wide + 1x close-up camera angle",
          "Sony ZV-E10 + Sigma 30mm f/1.4 lens",
          "1x Godox SL60IID light with softbox and grid",
          "2x RGB edge lights",
          "1 studio operator for smooth podcasting",
          "2x high-quality microphones",
          "Full podcast editing with 1-minute hook and basic cuts",
        ],
      },
    ],
    whatsappMessage:
      "Hello Halal Shoot, I am interested in a Podcast studio package (Basic or Pro).",
  },
  {
    id: "equipment-rental",
    title: "Equipment Rental",
    description: "Camera operation and lighting equipment support.",
    image: "/assets/halal-shoot-gears-services/gears-we-provide.png",
    gallery: [
      {
        src: "/assets/halal-shoot-gears-services/gears-we-provide.png",
        title: "Gears We Provide",
        alt: "List of gears Halal Shoot provides, either in studio or as rent",
      },
      {
        src: "/assets/halal-shoot-gears-services/15.png",
        title: "Sony ZV-E10",
        alt: "Sony ZV-E10 compact mirrorless camera for capturing every vibrant detail of your video",
      },
      {
        src: "/assets/halal-shoot-gears-services/17.png",
        title: "Sigma 30mm F1.4 DC DN",
        alt: "Sigma 30mm F1.4 DC DN lens with compression and background blur for a professional look",
      },
      {
        src: "/assets/halal-shoot-gears-services/14.png",
        title: "DJI Mic Mini",
        alt: "DJI Mic mini for crisp, professional-grade audio for interviews, podcasts, and on-the-go shoots",
      },
      {
        src: "/assets/halal-shoot-gears-services/16.png",
        title: "Maono PM461TR",
        alt: "Maono PM461TR condenser mic for recording crystal clear audio for talking-head videos",
      },
      {
        src: "/assets/halal-shoot-gears-services/18.png",
        title: "Godox SL60IID Light",
        alt: "Godox SL60IID light accompanied with softbox and honeycomb grid",
      },
      {
        src: "/assets/halal-shoot-gears-services/19.png",
        title: "Ulanzi VL119 RGB",
        alt: "Ulanzi VL119 RGB tube lights for adding extra depth to edges or background colors",
      },
    ],
    icon: "equipment",
    details: [
      "Camera operation",
      "Lighting equipment",
      "Sony ZV-E10 & Sigma 30mm F1.4 DC DN",
      "DJI Mic mini & Maono PM461TR",
      "Godox SL60IID light & Ulanzi VL119 RGB",
    ],
    whatsappMessage: "Hello Halal Shoot, I am interested in Equipment Rental.",
  },
  {
    id: "event-highlights",
    title: "Event Highlights",
    description: "Coverage for Islamic events and business conferences.",
    icon: "event",
    details: ["Islamic events", "Business conferences"],
    whatsappMessage: "Hello Halal Shoot, I am interested in Event Highlights.",
  },
  {
    id: "facebook-ads",
    title: "Facebook Ads and Boosting",
    description:
      "Social media ads and boosting support to reach the right potential customers.",
    icon: "ads",
    story: [
      {
        body: "Business owners post regularly with good content and quality products, yet they don't see customer responses or sales.",
        highlight: "don't see customer responses or sales",
      },
      {
        body: "The issue isn't the quality of the posts—it's that the posts aren't reaching the right potential customers.",
        highlight: "aren't reaching the right potential customers",
      },
      {
        body: "Halal Shoot offers social media ads and boosting support to help businesses reach more potential customers.",
        highlight: "social media ads and boosting support",
      },
      {
        body: "Instead of making hundreds of unnecessary posts, use one quality post and boost it to reach a larger, targeted audience.",
        highlight:
          "one quality post and boost it to reach a larger, targeted audience",
      },
    ],
    details: ["Facebook Ads support", "Boosting support"],
    whatsappMessage:
      "Hello Halal Shoot, I am interested in Facebook Ads and Boosting.",
  },
  {
    id: "monthly-social-media",
    title: "Monthly Social Media Handling",
    description: "Monthly social media handling and marketing support.",
    icon: "social",
    details: ["Monthly social media handling", "Marketing support"],
    whatsappMessage:
      "Hello Halal Shoot, I am interested in monthly social media handling.",
  },
]
