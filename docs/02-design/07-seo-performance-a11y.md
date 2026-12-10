# SEO, Performance, and Accessibility

## Metadata API

Use Next.js `Metadata` and `generateMetadata` in the route layout/page.

```ts
export const metadata: Metadata = {
  title: {
    default: "Halal Shoot | Creative. Halal. Growth.",
    template: "%s | Halal Shoot",
  },
  description:
    "Shariah-compliant video production, studio rental, editing, podcast, and event coverage in Feni and Dhaka.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_BD",
    siteName: "Halal Shoot",
  },
}
```

ASSUMPTION: the final domain and canonical URL are supplied before launch.

## Open Graph

- Create `app/opengraph-image.tsx` or a static `public/og/halal-shoot-share.jpg`.
- Primary image: 1200x630, under 300 KB, without unreadable text at small sizes.
- Use the supplied logo and brand teal/lime once final variant selection is confirmed.
- No team or client face should appear unless approved.

## Sitemap and robots

- `app/sitemap.ts`: include `/`.
- `app/robots.ts`: allow public site crawling and disallow `/api/` and private assets only if they exist.
- Since v1 has no custom routes, do not add placeholder routes.

## JSON-LD

Create a `VideoProductionService` or `LocalBusiness` graph containing both physical locations.

```ts
const localBusiness = {
  "@context": "https://schema.org",
  "@type": "VideoProductionService",
  name: "Halal Shoot",
  url: "ASSUMPTION_DOMAIN",
  telephone: "+8801816271003",
  email: "shoothalal@gmail.com",
  areaServed: ["Feni", "Dhaka", "Bangladesh"],
  location: [
    {
      "@type": "Place",
      name: "Halal Shoot Feni",
      address: {
        "@type": "PostalAddress",
        streetAddress: "9th floor, Haji Siddique Square, Court Building Road",
        addressLocality: "Feni",
        postalCode: "3900",
        addressCountry: "BD",
      },
    },
    {
      "@type": "Place",
      name: "Halal Shoot Dhaka",
      address: {
        "@type": "PostalAddress",
        streetAddress:
          "House #771, Ground Floor, Road #10, Avenue #06, Mirpur DOHS",
        addressLocality: "Dhaka",
        postalCode: "1216",
        addressCountry: "BD",
      },
    },
  ],
}
```

Do not add aggregate rating, opening hours, or price unless verified.

## Performance budget

| Metric               | Target                                            |
| -------------------- | ------------------------------------------------- |
| LCP                  | <=2.5 s on agreed throttled 4G                    |
| CLS                  | <=0.1                                             |
| INP                  | <=200 ms                                          |
| Initial JS           | <=150 KB compressed, excluding framework baseline |
| Initial CSS          | <=50 KB compressed                                |
| Initial page weight  | <=1 MB                                            |
| Hero/LCP image       | <=180 KB when locally optimized                   |
| Portfolio thumbnails | <=80-120 KB each; render only near viewport       |

ASSUMPTION: targets are acceptance budgets; mobile field data may differ.

## Asset strategy

- Use `next/image` for local logos, portraits, thumbnails, and team images with explicit width/height or `fill` and an aspect-ratio wrapper.
- Use WebP/AVIF output where supported.
- Preload only the actual LCP image.
- Do not preload `Outro.mp4`.
- Lazy-load below-fold imagery.
- Use `poster` for video and no autoplay.
- Keep the 3.35 MB intro/outro MP4 out of initial LCP unless a measured, approved placement requires it.
- External YouTube/Shorts use thumbnail-first facades; load players only on interaction.

## Accessibility checklist

- WCAG 2.2 AA visual contrast and keyboard coverage.
- Visible 3 px focus ring on links/buttons with no `outline: none` without replacement.
- 44x44 px minimum target size on mobile.
- Semantic `header`, `nav`, `main`, `section`, `footer`.
- One H1; ordered H2/H3 hierarchy.
- Every image has meaningful alt text or `alt=""` for decorative marks.
- Icon-only controls have accessible names.
- Dialog name/description, focus trap, Escape, backdrop close, and focus restoration.
- Filter state uses clear active styling and `aria-pressed` or tabs semantics.
- No animation in `prefers-reduced-motion: reduce`.
- Respect text zoom, 320 px layout, and 200% browser zoom.
- Do not use color alone to identify active filters or errors.
- Verify labels and landmarks with keyboard-only manual testing.

## Language/i18n

- Single default document: `<html lang="en">`.
- If approved Bangla copy is added, use `<html lang="bn">` only on a complete Bangla route; use `lang="bn"` on mixed Bangla fragments otherwise.
- ASSUMPTION: no RTL is required. Arabic text, if later supplied, gets `dir="rtl"` on a specific element only.
- Keep Bangla font fallback and language switching as implementation considerations, not a route split until content is complete.
