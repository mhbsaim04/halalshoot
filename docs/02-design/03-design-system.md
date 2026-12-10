# Design System

## Brand direction

- Professional and trustworthy
- Warm and modern
- Tasteful Islamic influence through restraint, geometry, and spacing
- Avoid religious clichés, excessive patterns, ornamental “Islamic” borders, stock mosque imagery, or low-context green/gold combinations
- Use the brand's supplied geometric mark and deep teal/lime palette

## Supplied brand assets

| Asset                                                | Design use                                                                       |
| ---------------------------------------------------- | -------------------------------------------------------------------------------- |
| `halal shoot logo main.png`                          | ASSUMPTION: primary header/logo mark until selection is confirmed                |
| `halal shoot logo-02.png`, `halal shoot logo-03.png` | Candidate variants for light/dark or compact use                                 |
| `brand_color_1.png`                                  | Lime swatch `#B6FF82`                                                            |
| `brand_color_2.png`                                  | Deep teal swatch `#001E21`                                                       |
| `Outro.mp4`                                          | Candidate intro/outro or portfolio brand transition; placement requires approval |

## Color tokens

| Token                  | Proposed value                          | Use                                             |
| ---------------------- | --------------------------------------- | ----------------------------------------------- |
| `--brand-lime`         | `#B6FF82`                               | Primary highlights, CTA emphasis, focus accents |
| `--brand-teal`         | `#001E21`                               | Page/dark surfaces, headings in light mode      |
| `--background`         | `oklch(0.995 0.003 170)` or near-white  | Light page                                      |
| `--foreground`         | `#001E21`                               | Primary text                                    |
| `--muted`              | warm neutral                            | Secondary surfaces                              |
| `--muted-foreground`   | deep neutral >=4.5:1                    | Secondary text                                  |
| `--primary`            | brand teal                              | Primary button                                  |
| `--primary-foreground` | white/lime as contrast testing requires | Text on primary                                 |
| `--accent`             | brand lime                              | Focus/highlight/accent backgrounds              |
| `--border`             | neutral teal tint                       | Dividers and card borders                       |
| `--destructive`        | existing approved shadcn value          | Errors only                                     |

ASSUMPTION: exact OKLCH values for neutrals must be contrast-tested, not copied from the supplied swatches. Lime is decorative/accent or paired with teal; it should not be used as body text on white.

## Light/dark decision

- Light mode is the default for the marketing site.
- Dark mode is supported through the existing `next-themes` provider.
- `dark` mode uses deep teal surfaces and white/muted text; lime is an accent, not a large text fill.
- Brand logo variants must be tested against both themes.

## Typography

- English: use the existing Geist Sans stack for a modern, local weight.
- Headings: Geist Sans semibold/medium.
- Bangla fallback: add a verified Unicode-capable Bangla webfont if translated copy is supplied. Examples are implementation candidates, not selected assets:
  `Inter`/Geist for Latin plus `Noto Sans Bengali` or `Noto Serif Bengali` for Bangla.
- Display Bengali copy should never rely on browser-only fallback in production.
- Monospace remains Geist Mono only for technical labels if needed.

## Spacing and layout

- Container: max-width 1120-1200 px
- Gutters: 16 px mobile, 24 px tablet, 32-48 px desktop
- Section spacing: 64 px mobile, 96-112 px desktop
- Content scale: 4 px base rhythm
- 320 px minimum viewport

## Radius and shadows

- Radius: 10-16 px for cards and controls
- Buttons: 10 px
- Modals: 16 px
- Avoid excessive pill shapes
- Shadows are subtle: 0 8 24 px rgba(0,30,33,0.08)
- Dialog backdrop: 60-70% opacity neutral/teal

## Motion

- Use short 150-220 ms opacity/transform transitions.
- Avoid continuous hero movement or autoplay.
- Modal and menu transitions should respect `prefers-reduced-motion`.
- Under reduced motion, remove transforms and use instant or 1 ms opacity transitions.
- No scroll hijacking or parallax.

## Tailwind v4 mapping

```css
@theme inline {
  --color-brand-lime: var(--brand-lime);
  --color-brand-teal: var(--brand-teal);
  --color-primary: var(--primary);
  --color-primary-foreground: var(--primary-foreground);
  --color-accent: var(--accent);
  --color-accent-foreground: var(--accent-foreground);
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-muted: var(--muted);
  --color-muted-foreground: var(--muted-foreground);
  --color-border: var(--border);
  --radius-sm: 0.625rem;
  --radius-md: 0.75rem;
  --radius-lg: 1rem;
  --radius-xl: 1.25rem;
}

:root {
  --brand-lime: #b6ff82;
  --brand-teal: #001e21;
  --primary: var(--brand-teal);
  --primary-foreground: #ffffff;
  --accent: var(--brand-lime);
  --accent-foreground: var(--brand-teal);
}
```
