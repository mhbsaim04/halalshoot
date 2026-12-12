# Implementation Decisions

## 2026-12-10 - Creative direction overrides light-mode default

- **Conflict:** `docs/02-design/03-design-system.md` specifies light mode as the marketing-site default; Phase C creative direction specifies studio-black/dark as the hero experience.
- **Decision:** Use dark studio styling as the default site experience, with warm ivory text and the supplied lime/teal palette.
- **Reason:** The Phase C agreement explicitly makes creative direction authoritative for visual expression.
- **Trade-off:** Brand palette is used against dark surfaces rather than the design doc's initial light surface; test all text and lime pairings for WCAG AA contrast.

## 2026-12-10 - Display and mono fonts follow The Frame

- **Conflict:** `docs/02-design/03-design-system.md` proposes Geist Sans for English; the Phase C creative direction calls for an expressive display face and a technical mono face.
- **Decision:** Use Space Grotesk for display, Geist Mono for technical labels, and the already configured Noto Sans Bengali for Bengali text.
- **Reason:** This preserves a distinctive cinematic headline while keeping labels crisp and Bengali shaping intact.
- **Trade-off:** Space Grotesk has a more expressive voice than the original neutral-font proposal; use it for display and retain readable body sizing.

## 2026-12-10 - Motion package and scope

- **Decision:** Use the current `motion` package (imported from `motion/react`) only for the three signature moments: aperture opening, service hover, and portfolio hover/modal.
- **Reason:** Phase C creative direction requests one animation library and identifies Motion; official Motion docs use `npm install motion` and `motion/react`.
- **Trade-off:** Restrict animation to small client leaves; static content remains visible when JavaScript is unavailable.

## 2026-12-11 - Approved Bengali translation and multipage routes

- **Status:** Superseded by the 2026-12-11 English-only decision below.
- **Conflict:** Discovery originally deferred a language control until complete Bengali copy was provided.
- **Decision:** At the client's request, provide Bengali UI and service translations and add paired static routes for Home, Services, Portfolio, About, and Contact. English remains the default; the language control switches equivalent pages and persists the selected locale.
- **Reason:** The client explicitly asked for Bangla translation, a language switch, and a multipage site.
- **Trade-off:** Bengali copy is an assistant-produced translation and should receive client review. Every new page/content change must keep both locale versions and metadata in sync. Two route-group root layouts ensure each static document receives the correct `lang` attribute without client-side correction.
- **Motion:** Use the existing Motion page-template transition; reduced-motion users receive the no-transition fallback.

## 2026-12-11 - English-only site

- **Conflict:** The previous implementation added Bengali routes, translated copy, a Bengali font, and a language switch.
- **Decision:** Keep English as the only rendered site language. Remove Bengali copy, routes, font loading, locale persistence, and the language control; set the document language to English and permanently redirect legacy `/bn` URLs to matching English routes.
- **Reason:** The client requested an English-only site as the complete default.
- **Trade-off:** Bengali visitors use the English experience; old Bengali URLs continue to resolve through redirects.

## 2026-12-10 - Unverified About content stays hidden

- **Decision:** Do not render stats or team cards until client-provided values, sources, names, photos, and bios are available. Show only the three values the client requested us to draft.
- **Reason:** Phase C forbids invented team members or stats; the client explicitly delegated the "three things" copy.
- **Trade-off:** The About section will be visually lighter until approved About assets arrive.

## 2026-12-10 - Supplied portfolio categorization and local SEO URLs

- **Decision:** Classify the supplied portfolio entries using their provided titles and the discovery defaults; keep categories with no supplied entries as honest empty states. Use YouTube thumbnails with a video iframe created only after the visitor opens a project.
- **Reason:** The client supplied project titles and IDs but no category mapping. No portfolio item is added or renamed.
- **Trade-off:** Category assignments should be reviewed by the client; thumbnails require a network request to YouTube.
- **Decision:** Do not publish a canonical site URL or sitemap entry for localhost; derive public sitemap and robots URLs only from the configured `NEXT_PUBLIC_SITE_URL`.
- **Reason:** The production domain has not been confirmed.

## 2026-12-10 - Client content permissions and service detail

- **Decision:** Treat the supplied brand-color references and extracted values as authoritative. Client attribution, logos, quotes, and testimonials are permitted only when the corresponding source material is supplied. Continue to omit team profiles until names, photos, and bios are provided and approved.
- **Reason:** The client confirmed color authority and publication permission, while team content is explicitly deferred.
- **Trade-off:** Permission does not supply or verify missing assets, testimonials, service deliverables, process steps, or prices. Show only exact service details already provided; request additional details rather than inventing them.

## 2026-12-12 - Published Halal Shoot performance figures

- **Decision:** Publish 50M+ overall views, 60+ brands and clients, 500+ content produced, and 1000+ edited services in the About section.
- **Reason:** Halal Shoot supplied the corrected figures and identified the sources as its own content, social media channels, and client work.
- **Trade-off:** The figures are displayed as supplied without separately linkable audits or publication dates.

## 2026-12-11 - Supplied outro video as hero background

- **Conflict:** The creative direction uses the aperture iris as the hero's signature graphic and keeps the optional showreel disabled by default.
- **Decision:** Use the client-supplied `public/assets/Outro.mp4` as a muted, lazy-loaded hero background instead of the large aperture iris. Crop the video framing to keep its embedded star mark out of view. Do not load it when reduced motion or Save-Data is enabled.
- **Reason:** The client requested a modern, attention-grabbing hero using the supplied video.
- **Trade-off:** The hero falls back to its static dark treatment when video playback is unavailable or data/motion preferences disable it.

## 2026-12-12 - WhatsApp number is also a callable phone

- **Decision:** Treat 01605958636 as both the WhatsApp line and a callable phone. Publish both 01605958636 and 01816271003 wherever a call action appears: footer contact column, Contact page direct-contact block, both studio location cards, and Organization/LocalBusiness JSON-LD telephone values.
- **Reason:** The client confirmed customers can call the WhatsApp number directly, so every call affordance must offer it instead of only the studio line.
- **Trade-off:** Contact areas now list two numbers; the WhatsApp-capable line carries a visible tag so visitors know both channels reach the same team. The single WhatsApp routing number is unchanged.

## 2026-12-13 - SEO final pass, dead-code removal, and dependency audit

- **Decision:** Complete the SEO wiring from `docs/02-design/07-seo-performance-a11y.md`: per-page metadata/canonicals and OG/Twitter cards already resolve through `src/content/page-metadata.ts` and the root layout; the branded 1200×630 `opengraph-image.tsx` serves social shares; `robots.ts` now also disallows the production-404 `/dev/kit/` showcase. JSON-LD keeps the Organization + per-studio LocalBusiness graph and gains structured postal addresses (street/city/postcode split from the location address strings), per-studio email, international-format telephones, `areaServed`, and a `url` only when `NEXT_PUBLIC_SITE_URL` is a non-localhost origin.
- **Decision:** Remove dead code found by reference scan: `hero-iris.tsx` (superseded by the Outro.mp4 hero background), `ui/skeleton`, `ui/aspect-ratio`, `ui/navigation-menu`, and `ui/separator`. Remove the now-unused `motion` dependency (only hero-iris imported it). The `shadcn` package is retained: although no JavaScript imports it, `globals.css` imports `shadcn/tailwind.css`, so uninstalling it breaks the Tailwind/prettier stylesheet resolution.
- **Reason:** The final pass requires verified SEO output, no unused dependencies, and a clean build. `motion` was retained from an earlier creative decision that the supplied-video hero replaced; the four UI primitives had no importers.
- **Trade-off:** `next-themes` stays because the root document uses its ThemeProvider wrapper; removing it was judged higher-risk than useful for this pass. `/dev/kit` stays as a development-only showcase (production 404), documented in `docs/03-implementation/progress.md` alongside remaining placeholder content and gaps.
