# Information Architecture

## Recommendation

Use a **single-page `/` experience** for v1 with anchored sections:

1. Hero
2. Services
3. Portfolio
4. About
5. Contact
6. Footer

### Rationale

- The primary conversion is one WhatsApp inquiry, and the approved scope has no search or deep editorial need.
- Anchored sections keep implementation static, fast, and shareable without route infrastructure.
- Visitors can compare services and portfolio work before reaching one persistent conversion.

### Trade-offs

- A dedicated `/portfolio` would offer stronger filtering and deep-linkable work but adds complexity and slower discovery for a single-page lead-generation site.
- Revisit dedicated routes only if the portfolio becomes large, SEO landing pages are approved, or portfolio categories need indexable URLs.

## Section order and purpose

| Section     | Purpose                                                                               | Primary CTA                              |
| ----------- | ------------------------------------------------------------------------------------- | ---------------------------------------- |
| Header/Hero | State the brand promise and immediate trust; identify two studios and outdoor shoots. | “Talk on WhatsApp”                       |
| Services    | Help visitors select a production need quickly.                                       | Service-specific WhatsApp message        |
| Portfolio   | Demonstrate credibility through approved YouTube work and categories.                 | “Watch project” / “Request similar work” |
| About       | Explain trust, team, values, and later-supplied stats.                                | “Meet Halal Shoot” / WhatsApp            |
| Contact     | Make Feni, Dhaka, phone, email, social, and WhatsApp paths clear.                     | WhatsApp                                 |
| Footer      | Reinforce navigation and provide legal/social details.                                | WhatsApp or email                        |

## Navigation

Desktop:

- Brand logo + `Services`, `Portfolio`, `About`, `Contact`
- Persistent WhatsApp button in the header

Mobile:

- Brand logo + menu icon
- Full-width sheet/menu with section anchors
- Header and menu WhatsApp CTA

All anchors use stable IDs: `#hero`, `#services`, `#portfolio`, `#about`, `#contact`.

## URL and i18n behavior

- English is the default and canonical experience.
- ASSUMPTION: add a language control only after complete Bangla content is supplied.
- If dual-language copy is implemented, keep a single route and switch visible text client-side or render `/<lang>` routes only with complete translated content.
- No RTL layout is planned; set `<html lang="en">` unless a complete Bangla/English language implementation changes it to `en`/`bn` as appropriate.
