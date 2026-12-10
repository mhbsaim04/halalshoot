# Integrations Specification

## WhatsApp

International format: Bangladesh number `01605958636` becomes `8801605958636`.

```ts
export function buildWhatsAppUrl(message: string, source = "general"): string {
  const text = encodeURIComponent(`${message}\n\nInquiry source: ${source}`)
  return `https://wa.me/8801605958636?text=${text}`
}
```

ASSUMPTION: source text is useful for attribution only if analytics is later approved. For the default implementation, use service/location-specific message text without hidden tracking metadata.

## CTA message templates

| CTA location               | Prefilled message                                                                     |
| -------------------------- | ------------------------------------------------------------------------------------- |
| General Hero/header/footer | `Hello Halal Shoot, I would like to discuss a video production service.`              |
| Service card               | `Hello Halal Shoot, I am interested in ${serviceTitle}. Please share the next steps.` |
| Portfolio project          | `Hello Halal Shoot, I would like to create a project similar to ${projectTitle}.`     |
| Feni location              | `Hello Halal Shoot, I would like to inquire about the Feni studio.`                   |
| Dhaka location             | `Hello Halal Shoot, I would like to inquire about the Dhaka studio.`                  |
| Floating WhatsApp          | `Hello Halal Shoot, I would like to discuss a project.`                               |

All strings must be `encodeURIComponent`-safe. Use new Bangla messages only from reviewed content.

## Floating WhatsApp

- Fixed bottom-right on desktop and mobile.
- Minimum 48 px touch target.
- Include accessible name: `Contact Halal Shoot on WhatsApp`.
- Hide at the bottom contact CTA if it obscures the primary WhatsApp action.
- No aggressive popover or notification badge.
- Respect safe-area insets and never cover footer action text.

## Phone and email

```ts
tel:+8801816271003
mailto:shoothalal@gmail.com
```

ASSUMPTION: `01816271003` remains the public direct-call number; open question 6.6 requires final confirmation.

## Social links

Open in a new tab with `rel="noopener noreferrer"`, and provide the platform name in accessible link text.

```text
YouTube: https://youtube.com/@HalalShoot
Facebook: https://facebook.com/halalsh00t
Instagram: https://instagram.com/halalshoot
LinkedIn: https://linkedin.com/company/halalshoot
```

## YouTube strategy

### Item data

```ts
interface YouTubeItem {
  videoSource: "youtube"
  videoId: string
}
```

### Thumbnail

- Use a locally stored, appropriately sized thumbnail when approved.
- If using YouTube's thumbnail URL, render it through `next/image` only if Next.js remote patterns are configured and the image is documented.
- Default modal thumbnail aspect ratio is `16 / 9`.
- Shorts may use `9 / 16` preview art, but the card must reserve a consistent card size.

### Facade/lite embed

1. Server renders a `<button>` around the thumbnail and play icon.
2. No YouTube iframe exists in initial HTML.
3. On click, client replaces the facade with `iframe`.
4. Add `loading="lazy"`, `title`, `allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"`, and `referrerPolicy="strict-origin-when-cross-origin"`.
5. Use `?rel=0&modestbranding=1` only if supported; do not rely on branding parameters as privacy guarantees.
6. Confirm privacy-enhanced domain `youtube-nocookie.com` for embeds; trade-off: some Shorts or ownership configurations may require validation.

### Modal behavior

- Close on button, backdrop, and Escape.
- Lock/restores body scroll.
- Trap focus and restore focus to the invoking card.
- Support keyboard activation.
- Do not autoplay; user activation is the first playback signal.
