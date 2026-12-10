import type { Service } from "@/lib/content-types"

export const services: readonly Service[] = [
  {
    id: "studio-rental",
    title: "Studio Rental",
    description:
      "Compact podcast and content studio support in Feni and Dhaka.",
    image:
      "/assets/studio-rent-photocard/studio-for-rent-pricing-photocard.jpg",
    price: "৳1,999 / 1 hour",
    packageDetails: [
      "Air-conditioned studio space",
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
    whatsappMessage: "Hello Halal Shoot, I am interested in Shooting Services.",
  },
  {
    id: "full-production",
    title: "Full Production",
    description:
      "Shooting and editing with voice-over, scriptwriting, and storytelling.",
    icon: "production",
    details: [
      "Shooting",
      "Editing",
      "Voice-over",
      "Scriptwriting",
      "Storytelling",
    ],
    whatsappMessage: "Hello Halal Shoot, I am interested in Full Production.",
  },
  {
    id: "pre-post-production",
    title: "Pre & Post Production",
    description:
      "Editing, voice-over, scriptwriting, and storytelling support.",
    icon: "editing",
    details: ["Editing", "Voice-over", "Scriptwriting", "Storytelling"],
    whatsappMessage:
      "Hello Halal Shoot, I am interested in Pre & Post Production.",
  },
  {
    id: "podcast-production",
    title: "Podcast Production",
    description: "Full podcast production or shooting-only support.",
    icon: "podcast",
    details: ["Full podcast production", "Shooting-only support"],
    whatsappMessage:
      "Hello Halal Shoot, I am interested in Podcast Production.",
  },
  {
    id: "equipment-rental",
    title: "Equipment Rental",
    description: "Camera operation and lighting equipment support.",
    image: "/assets/halal-shoot-gears-services/gears-we-provide.png",
    icon: "equipment",
    details: ["Camera operation", "Lighting equipment"],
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
    description: "Facebook ads and boosting support.",
    icon: "ads",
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
