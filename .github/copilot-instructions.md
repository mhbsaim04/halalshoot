# Copilot Instructions

## Project overview

- Next.js 16.4.6 App Router project using React 19.3.1 and strict TypeScript.
- Tailwind CSS 4 and shadcn/ui components are configured for the neutral theme.
- The package manager is npm; use `package-lock.json` and npm scripts for reproducible commands.
- This repository currently has no test suite or test-runner configuration.
- Halal Shoot is a Shariah-compliant video production company marketing website.
- The website is static-first and must perform well on mobile and slow networks in Bangladesh.
- Do not add a backend, database, authentication, custom API routes, CMS, or server state unless explicitly requested later.
- Keep content in typed local files. Use WhatsApp deep links, `mailto:` links, and `tel:` links for contact actions.

## Business context

- Brand: **Halal Shoot**
- Tagline: "Halal Shoot – Where Creativity Meets Halal"
- Tag words: Creative. Halal. Growth.
- USP: Creative, Shariah-compliant video solutions that help clients grow their brand and connect with audiences through impactful storytelling.
- Primary conversion: send visitors to WhatsApp Business.

### Studios

- Feni: 9th floor, Haji Siddique Square, Court Building Road, Feni 3900
- Dhaka: House #771, Ground Floor, Road #10, Avenue #06, Mirpur DOHS, Dhaka 1216
- Outdoor shoots are available across various locations.

### Contact details

- Email: `shoothalal@gmail.com`
- WhatsApp: `01605958636`
- Phone: `01816271003`
- YouTube: `youtube.com/@HalalShoot`
- Facebook: `facebook.com/halalsh00t`
- Instagram: `instagram.com/halalshoot`
- LinkedIn: `linkedin.com/company/halalshoot`

Treat these values as repository content rather than generic placeholders. Verify or ask before changing them.

## Commands

- Install dependencies: `npm install`
- Start the development server: `npm run dev`
- Create a production build: `npm run build`
- Run the production server after a build: `npm start`
- Run all lint checks: `npm run lint`
- Lint one file or a focused set of files: `npx eslint app/page.tsx` or `npx eslint app/page.tsx components/ui/button.tsx`
- Run the strict TypeScript check: `npm run typecheck`
- Format TypeScript and TSX files: `npm run format`

## Repository structure

- `app/layout.tsx` is the root layout. It applies the global CSS, Google fonts, the `cn` helper, and the theme provider.
- `app/page.tsx` is the initial route for `/`.
- `app/globals.css` contains Tailwind imports, the shadcn theme mappings, CSS variables for light/dark themes, and shared base styles.
- `components/ui/` contains shadcn-style reusable UI primitives.
- `components/theme-provider.tsx` owns theme initialization and the global `d` key theme-toggle behavior.
- `lib/utils.ts` re-exports `cn` from the `cn` package for Tailwind class merging.
- `components.json` is the shadcn configuration; keep its aliases and output paths aligned when generating components.

## Architecture and conventions

- Keep route-specific UI in `app/`. Root-level providers and shared application configuration belong in `app/layout.tsx`.
- Use the `@/*` alias for imports from the repository root (for example, `@/components/ui/button` and `@/lib/utils`).
- Reuse and extend components under `components/ui/` instead of defining ad hoc primitives. Add shadcn components with `npx shadcn@latest add <component>`.
- UI primitives use Base UI primitives, `class-variance-authority` variants, and the shared `cn` helper. Preserve `data-slot` attributes and variant/size APIs when modifying primitives.
- Tailwind utilities are the primary styling mechanism. Add theme tokens in `app/globals.css` with light and dark CSS variable values, and use semantic Tailwind theme colors in components.
- The theme provider uses `next-themes`, applies the `.dark` class, follows the system theme by default, and suppresses transition changes. The `d` keyboard shortcut toggles themes except when focus is in an editable element or when a modifier key is pressed.
- Preserve strict TypeScript and the existing Next.js App Router conventions. Do not switch to legacy Pages Router patterns or add unnecessary `use client` boundaries.
- Prefer static generation and server components. Add a `use client` boundary only for interaction that cannot be implemented server-side.
- Keep content in typed local files when implementing the marketing sections. Do not introduce a CMS or server state.
- The primary page sections are Hero, Services, Portfolio, About, and Contact.
- Portfolio categories must include All, Events, Commercial, Real Estate, and Podcast, with support for additional categories as content is added.
- The About section must include team members with photos and short bios, plus these highlighted stats: 500M+ views generated, 200+ brands and clients, 200+ content produced, and 400+ edited services.
- Preserve these services in typed content: Studio Rental, Shooting Services, Full Production, Pre & Post Production, Podcast Production, Equipment Rental, Event Highlights, Facebook Ads and Boosting support, and Monthly Social Media Handling and Marketing.
- Do not invent portfolio items, team members, statistics, reviews, client names, or service details absent from supplied project content.
- Target content and navigation toward content creators, businesses, Islamic event organizers, and small/medium entrepreneurs.
- Build for WCAG 2.2 AA: retain visible keyboard focus, sufficient contrast, semantic HTML, usable text alternatives, and accessible form and link names.
- Use responsive layouts and optimize media for mobile and slow networks. Prefer appropriately sized local or remote images and avoid layout shift.
- Implement SEO-ready metadata for the current route. Use descriptive page titles and metadata when adding routes, and add structured data only for verified business facts.
