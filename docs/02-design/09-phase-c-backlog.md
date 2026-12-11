# Phase C Implementation Backlog

## Milestone 1 - Foundation

### C01 Configure global brand tokens and assets

- **Estimate:** M
- **Dependencies:** Approved primary logo/variants and extracted brand color values
- **Acceptance:** Tokens in `app/globals.css` cover supplied lime/teal; logo files load without layout shift; light/dark semantic colors pass contrast.

### C02 Create typed content foundation

- **Estimate:** M
- **Dependencies:** Discovery and content model
- **Acceptance:** `content-types.ts` and initial content exports compile; all required services, locations, social links, and site config exist.

### C03 Install required UI primitives

- **Estimate:** S
- **Dependencies:** C01
- **Acceptance:** Only approved shadcn primitives are installed; variants and `data-slot` conventions remain intact.

### C04 Build metadata and static route shell

- **Estimate:** M
- **Dependencies:** C01, C02
- **Acceptance:** Metadata, semantic document structure, sitemap, robots, canonical, and Open Graph scaffold compile.

## Milestone 2 - Main Experience

### C05 Build Navbar and mobile navigation

- **Estimate:** M
- **Dependencies:** C02, C03
- **Acceptance:** All anchors work; menu closes on selection/Escape; focus and scroll behavior pass keyboard checks.

### C06 Build Hero

- **Estimate:** M
- **Dependencies:** C01, C02, C05
- **Acceptance:** English headline/tagline render; WhatsApp and portfolio CTAs work; no LCP regression.

### C07 Build Services

- **Estimate:** M
- **Dependencies:** C02, C03
- **Acceptance:** All nine supplied services render; each card has a service-specific encoded WhatsApp link.

### C08 Build Portfolio data and grid

- **Estimate:** L
- **Dependencies:** C02, C03
- **Acceptance:** Supplied YouTube items load from one typed array; five filters render; category assignments and thumbnails are approved or visibly pending.

### C09 Build privacy-friendly video modal

- **Estimate:** L
- **Dependencies:** C08
- **Acceptance:** Facade loads no iframe initially; dialog traps/restores focus; Escape and backdrop close; YouTube activation loads iframe lazily.

### C10 Build About section

- **Estimate:** M
- **Dependencies:** C02
- **Acceptance:** Proposed values render only after copy approval; team cards remain omitted until assets arrive; stats render only when supplied/approved.

### C11 Build Contact and Footer

- **Estimate:** M
- **Dependencies:** C02, C03
- **Acceptance:** Both addresses, WhatsApp, phone, email, and social links are correct; one WhatsApp number is used everywhere.

### C12 Build Floating WhatsApp

- **Estimate:** S
- **Dependencies:** C02
- **Acceptance:** Fixed accessible 48 px CTA uses `wa.me/8801605958636`; safe-area, overlap, and reduced-motion behavior pass.

## Milestone 3 - Quality and Launch

### C13 Implement JSON-LD and SEO routes

- **Estimate:** M
- **Dependencies:** C02, C04
- **Acceptance:** Both locations validate in JSON-LD; no unverified rating, hours, or price is published.

### C14 Optimize media and video thumbnails

- **Estimate:** M
- **Dependencies:** C06, C08
- **Acceptance:** Local image sizes, explicit dimensions, lazy loading, no player in initial viewport, and tested LCP budget.

### C15 Keep English-only routes and language behavior

- **Estimate:** M
- **Dependencies:** None
- **Acceptance:** English is the only rendered language, no language switch or locale persistence remains, and legacy `/bn` URLs redirect to matching English routes.

### C16 Accessibility QA

- **Estimate:** M
- **Dependencies:** C05-C12
- **Acceptance:** Keyboard, screen-reader labels, contrast, 320 px layout, dialog behavior, and reduced motion pass manual checklist.

### C17 Performance QA

- **Estimate:** M
- **Dependencies:** C14
- **Acceptance:** LCP <=2.5 s, CLS <=0.1, JS/CSS budgets met, and no unnecessary third-party load.

### C18 Build and lint verification

- **Estimate:** S
- **Dependencies:** C01-C17
- **Acceptance:** `npm run lint`, `npm run typecheck`, and `npm run build` succeed; responsive smoke test covers 320 px and desktop.
