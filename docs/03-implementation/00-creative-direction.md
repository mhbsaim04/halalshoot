# Creative Direction: The Frame

## Interpretation

Treat Halal Shoot as a camera viewfinder: deliberate framing, quiet technical labels, and a sense of moving through film scenes. Keep the work professional, warm, and confident; let the supplied brand assets remain the source of truth and use geometric ornament as a restrained supporting motif.

## Palette

| Token                   | Value                         | Use                                                          |
| ----------------------- | ----------------------------- | ------------------------------------------------------------ |
| `--ink`                 | `#050807`                     | Studio-black page and hero base                              |
| `--ink-2`               | `#080D0B`                     | Alternating section surface                                  |
| `--ivory`               | `#F2F1E9`                     | Warm primary text                                            |
| `--brand-accent`        | `#B6FF82`                     | Supplied lime, used sparingly for focus and light leaks      |
| `--brand-teal`          | `#001E21`                     | Supplied deep teal, supporting contrast and brand continuity |
| `--light-leak-gradient` | Layered lime radial gradients | Subtle atmosphere, never behind long body copy               |

These are grounded in the authoritative supplied lime and teal swatches; ink and ivory are implementation neutrals. Keep text contrast at WCAG AA minimum and do not use lime as small body text.

## Type

- **Display:** Space Grotesk via `next/font/google` for compact, confident Latin headlines.
- **Technical labels:** Geist Mono via `next/font/google`, uppercase and small, with generous tracking.
- **Bengali:** Noto Sans Bengali via `next/font/google`; `:lang(bn)` resets letter spacing to `0` and uses a `1.9` line height to protect conjunct shaping.
- Keep headlines as real text and the LCP element. Do not turn text into images.

## Motion

- Reserve expressive motion for the aperture/headline, service-row hover, and portfolio hover/modal.
- Shared `--ease-cine` and `--duration-cine*` tokens keep movement consistent.
- Marquees are CSS-only, pause on hover/focus, and become static under reduced motion.
- Magnetic movement is limited to mouse input on `(hover: hover) and (pointer: fine)`.
- Keep all content in server-rendered markup. Motion decorates content; it never gates it.
- Honor `prefers-reduced-motion`; no autoplay audio, WebGL, scroll-jacking, or persistent motion beyond the optional marquee.

## Do / don't

**Do**

- Use viewfinder corner brackets, concise `SCENE` labels, restrained REC/timecode details, soft grain, and a subtle vignette.
- Use the aperture and repeating eight-fold geometry as separate decorative SVG elements.
- Use only verified supplied logos and real portfolio work for human imagery.
- Keep visible keyboard focus, readable contrast, and a calm no-motion fallback.

**Don't**

- Redraw or alter the supplied logo.
- Use mosque/stock religious imagery, decorative human imagery, music, or ornamental borders.
- Overuse lime, gradients, grain, or blinking elements.
- Hide content until JavaScript runs or make visual motion necessary to understand the page.

## Brand assets to supply/confirm

- The selected logo variant and approved placement/crop.
- Any approved production stills and portfolio thumbnails.
- Brand-color swatch files remain authoritative; extracted values above are the accepted lime and teal values.

## Decision

This dark, cinematic direction takes precedence over the earlier light-mode default in `docs/02-design/03-design-system.md`; the conflict and typography choice are recorded in `docs/03-implementation/decisions.md`.
