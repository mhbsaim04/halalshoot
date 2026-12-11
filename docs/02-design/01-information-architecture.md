# Information Architecture

## Approved direction

Use five static, multipage routes in English and Bengali:

- English: `/`, `/services`, `/portfolio`, `/about`, `/contact`
- Bengali: `/bn`, `/bn/services`, `/bn/portfolio`, `/bn/about`, `/bn/contact`

Each route has a focused page heading and relevant section content. The shared navigation, footer, and WhatsApp conversion paths remain consistent across pages.

### Rationale

- Dedicated pages make services and portfolio easier to navigate, share, and expand while remaining static-generated.
- Route pairs provide equivalent English and Bengali content, metadata, and document language.
- Visitors can explore focused content before using the persistent WhatsApp conversion.

### Trade-offs

- More routes require translated copy and metadata to stay aligned.
- Language preference is persisted locally and may redirect a visitor to the matching language route.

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

## URL and i18n behavior

- English is the default experience; Bengali routes are available at `/bn` and their matching subpaths.
- The language control switches to the equivalent page and persists the chosen locale.
- Set the document language on the server-rendered root document to `en` or `bn` according to the route group.
- No RTL layout is needed for Bengali.
