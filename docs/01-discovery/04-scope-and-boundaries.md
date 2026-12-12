# Scope and Boundaries

## In scope

- Responsive static marketing site.
- Hero and primary brand message.
- Services overview.
- Filterable portfolio by All, Events, Commercial, Real Estate, Podcast, Islamic, Personal Branding, and Institutional.
- About section with team members and verified highlighted stats.
- Contact area with WhatsApp, email, telephone, and social links.
- Feni and Dhaka studio information.
- SEO metadata and semantic page structure.
- Static local content and appropriately optimized media.
- Analytics hooks only if explicitly approved and privacy-compatible.

## Out of scope

- Backend, database, authentication, server state, or custom API routes.
- CMS, blog, booking engine, customer accounts, or payment processing.
- Dynamic inventory, availability, or equipment reservation.
- CRM or lead-management integration.
- Price comparison or automated package creation unless content and rules are supplied.

## MoSCoW

| Priority   | Section or feature                                                                                                                                  |
| ---------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| Must       | Hero with clear value proposition and WhatsApp CTA                                                                                                  |
| Must       | Services covering all nine supplied services                                                                                                        |
| Must       | Portfolio filters for Events, Commercial, Real Estate, Podcast, Islamic, Personal Branding, and Institutional, plus an operable All filter          |
| Must       | Feni and Dhaka addresses and outdoor-shoot availability                                                                                             |
| Must       | Contact methods: WhatsApp, email, phone, and approved social links                                                                                  |
| Must       | Mobile responsiveness, keyboard access, and strong text/asset contrast                                                                              |
| Must       | SEO title, description, semantic structure, and fast media loading                                                                                  |
| Should     | About team area, subject to verified member and asset availability                                                                                  |
| Should     | Highlighted stats after source and publication approval: 100M+ overall views (client-provided); other discovery figures remain pending verification |
| Should     | Portfolio item detail behavior and additional categories                                                                                            |
| Won't (v1) | Branch-specific WhatsApp routing; Feni and Dhaka share the confirmed single number                                                                  |
| Could      | Client names, logos, case studies, quotes, or testimonials once the approved source material is supplied                                            |
| Could      | Light portfolio search or category enhancements beyond the core filters                                                                             |
| Could      | Bangla localized content if complete source copy is provided                                                                                        |
| Won't (v1) | Booking, account, payment, CMS, blog, CRM, or API-backed forms                                                                                      |

## Language scope

- English is the default content and interface language.
- Bangla/Bangla-English support is in scope for v1, subject to reviewed source copy.
- ASSUMPTION: the default route renders English; no translated copy is published unless approved.

## Hard boundaries

- No backend or database.
- No custom API routes.
- No booking or scheduling system.
- No payments or deposits.
- No user accounts or authentication.
- No CMS, editorial workflow, or blog in v1.
- No server state or server-managed configuration.
- Contact must use WhatsApp deep links, `mailto:`, or `tel:` links.
- Do not invent claims, portfolio work, client names, reviews, quotes, or performance stats. Use only source material supplied and approved for publication.

## What triggers v2

- A confirmed requirement for dynamic booking or availability.
- A need to accept and store inquiries rather than redirect to WhatsApp.
- Repeated content updates that justify a CMS.
- Approved blog or news publishing.
- Paid services, checkout, or equipment rental reservation.
- User accounts or client portals.
- A large, searchable portfolio or CRM-scale workflow.
