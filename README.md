# Halal Shoot

Static-first Next.js 16 (App Router) marketing site for Halal Shoot — a
Shariah-compliant video production studio in Feni and Dhaka, Bangladesh.
All routes prerender statically; WhatsApp is the only contact backend.

## Quick start

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

Copy `.env.example` to `.env.local` for local configuration. Only
`NEXT_PUBLIC_WHATSAPP_NUMBER` is needed locally. `NEXT_PUBLIC_SITE_URL` is a
**production** setting: set it to the real public origin at deploy time (for
example `https://halalshoot.com`). It powers `sitemap.xml`, the sitemap entry
in `robots.txt`, and absolute canonical/Open Graph URLs. With no value (or a
localhost value) the sitemap is intentionally empty — see
`docs/03-implementation/decisions.md`.

## Validation

```bash
npm run lint
npm run typecheck
npm run build
npm run format
```

## Pages

| Route        | Contents                                                                |
| ------------ | ----------------------------------------------------------------------- |
| `/`          | Hero, featured services/projects/about previews, client feedback videos |
| `/services`  | 9 services in 5 groups, filters, details, galleries, WhatsApp CTAs      |
| `/portfolio` | 57 YouTube projects, category/search filters, video dialog player       |
| `/about`     | Company profile, story, specialties, published stats, values            |
| `/contact`   | Feni/Dhaka studio cards, project brief form (sends via WhatsApp)        |

There is no CMS and no backend. All copy and data live in TypeScript files
under `src/content/` (`copy.ts`, `services.ts`, `portfolio.ts`,
`locations.ts`, `stats.ts`, `feedback-videos.ts`, `site.ts`, …) and are typed
in `src/lib/content-types.ts`.

## Common edits

### Add a portfolio video

Add one entry to the catalog in `src/content/portfolio.ts` with the YouTube
ID, title, and categories. Thumbnails are derived from the ID automatically,
and the player embed loads only when a visitor opens the project. Add the ID
to `editingVideoIds` in the same file if it is editing work rather than a
Halal Shoot production.

### Add a feedback video (homepage)

Add an entry to `src/content/feedback-videos.ts` with the YouTube ID, title,
link, and description. This section renders only on the home page.

### Change studio details

Edit `src/content/locations.ts`: address, email, phones, `googleMapsUrl`
(the "Open in Maps" short link), and Feni `officeHours` all render from this
file in the Contact section cards and the JSON-LD structured data.

### Change the WhatsApp number

Update `NEXT_PUBLIC_WHATSAPP_NUMBER` in `.env.local` and the verified number
in `src/content/site.ts`. The public format is `01605958636`; the utility in
`src/lib/integrations.ts` converts Bangladesh local numbers to the
international `8801605958636` format.

### Update stats or values

Stats live in `src/content/stats.ts` (set `visible: false` to hide one).
The three About values are in `src/content/values.ts`; their wording is still
marked for client confirmation.

## SEO

Sitemap, robots, metadata, the branded social-share image
(`src/app/opengraph-image.tsx`), and LocalBusiness JSON-LD
(`src/components/seo/business-json-ld.tsx`) follow
`docs/02-design/07-seo-performance-a11y.md`. Nothing SEO-critical is published
for localhost: configure `NEXT_PUBLIC_SITE_URL` with the production domain
before launch.

## Docs

- `docs/02-design/07-seo-performance-a11y.md` — SEO, performance, a11y spec
- `docs/03-implementation/decisions.md` — dated decision log
- `docs/03-implementation/progress.md` — what's built, placeholder content, known gaps
