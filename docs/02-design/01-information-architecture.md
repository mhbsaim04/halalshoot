# Information Architecture

## Approved direction

Use five static, multipage routes in English:

- `/`, `/services`, `/portfolio`, `/about`, `/contact`

Each route has a focused page heading and relevant section content. The shared navigation, footer, and WhatsApp conversion paths remain consistent across pages.

### Rationale

- Dedicated pages make services and portfolio easier to navigate, share, and expand while remaining static-generated.
- Dedicated routes provide focused English content and metadata.
- Visitors can explore focused content before using the persistent WhatsApp conversion.

### Trade-offs

- More routes require English copy and metadata to stay aligned.

## Section order and purpose

| Section       | Purpose                                                                               | Primary CTA                              |
| ------------- | ------------------------------------------------------------------------------------- | ---------------------------------------- |
| Page/section  | Purpose                                                                               | Primary CTA                              |
| ------------- | ------------------------------------------------------------------------------------- | ---------------------------------------- |
| Home/Hero     | State the brand promise and immediate trust; identify two studios and outdoor shoots. | “Talk on WhatsApp”                       |
| Services      | Help visitors select a production need quickly.                                       | Service-specific WhatsApp message        |
| Portfolio     | Demonstrate credibility through approved YouTube work and categories.                 | “Watch project” / “Request similar work” |
| About         | Explain trust, team, values, and later-supplied stats.                                | “Meet Halal Shoot” / WhatsApp            |
| Contact       | Make Feni, Dhaka, phone, email, social, and WhatsApp paths clear.                     | WhatsApp                                 |
| Shared footer | Reinforce navigation and provide contact/social details.                              | WhatsApp or email                        |

## Navigation

Desktop:

- Brand logo + links to `Home`, `Services`, `Portfolio`, `About`, `Contact`
- Persistent WhatsApp button in the header

Mobile:

- Brand logo + menu icon
- Full-width sheet/menu with page links
- Header and menu WhatsApp CTA

## URL and language behavior

- English is the only supported site language; the root document uses `<html lang="en">`.
- The language switch and locale persistence are removed.
- Legacy `/bn` paths permanently redirect to the matching English route.
