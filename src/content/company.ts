import type { CompanyFact } from "@/lib/content-types"

export const companyEmployees = { min: 2, max: 10 } as const

export const companyProfile: readonly CompanyFact[] = [
  {
    id: "industry",
    label: "Industry",
    value: "Media Production",
  },
  {
    id: "headquarters",
    label: "Headquarters",
    value: "Feni, Bangladesh",
  },
  {
    id: "team",
    label: "Company size",
    value: `${companyEmployees.min}–${companyEmployees.max} employees`,
  },
  {
    id: "type",
    label: "Type",
    value: "Partnership",
  },
  {
    id: "founded",
    label: "Founded",
    value: "2025",
  },
]

export const specialties: readonly string[] = [
  "Shariah-Compliant Video Production",
  "Islamic Event Videography",
  "Podcast Recording & Production",
  "Professional Studio Rental",
  "Creative Storytelling & Scriptwriting",
  "Promotional & Commercial Video Creation",
  "Indoor & Outdoor Shooting Services",
  "Camera & Lighting Equipment Rental",
  "Documentary & Short Film Production",
]
