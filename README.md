# Halal Shoot

Static-first Next.js website for Halal Shoot.

## Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

Copy `.env.example` to `.env.local` for local configuration. Before deployment,
set `NEXT_PUBLIC_SITE_URL` to the verified public site origin; sitemap output is
omitted for localhost or an unset URL.

## Validation

```bash
npm run lint
npm run typecheck
npm run build
npm run format
```

## Add a portfolio video

Edit `src/content/portfolio.ts` and add one `PortfolioItem` object with the
YouTube ID, category, title, thumbnail, and approved description. Reuse the
existing portfolio components in Phase C; no route or component edit should be
needed for a standard YouTube item.

## Change the WhatsApp number

Update `NEXT_PUBLIC_WHATSAPP_NUMBER` in `.env.local` and the verified number in
`src/content/site.ts`. The public format is `01605958636`; the utility converts
Bangladesh local numbers to the international `8801605958636` format.
