# Folder Structure

## Final repository shape

```text
app/
  layout.tsx
  page.tsx
  globals.css
  sitemap.ts
  robots.ts
  manifest.ts                    # optional only if approved
  favicon.ico

components/
  theme-provider.tsx
  ui/
  layout/
    navbar.tsx
    footer.tsx
  sections/
    hero.tsx
    services.tsx
    portfolio.tsx
    about.tsx
    contact.tsx
  portfolio/
    category-filter.tsx
    portfolio-grid.tsx
    video-card.tsx
    video-modal.tsx
  integrations/
    whatsapp-button.tsx
    floating-whatsapp.tsx
  content/
    service-card.tsx
    stat-counter.tsx
    team-card.tsx
    value-card.tsx
    location-card.tsx

content/
  copy.ts
  site.ts
  services.ts
  portfolio.ts
  team.ts
  stats.ts
  values.ts
  locations.ts
  social.ts

lib/
  content-types.ts
  integrations.ts
  utils.ts

public/
  assets/
  images/
    portfolio/
    team/
    og/

docs/
  01-discovery/
  02-design/
```

## Naming conventions

- React components: PascalCase filenames and exports.
- Hooks: `use-*.ts` only if introduced.
- Content exports: exported `const` arrays matching `NounItems`.
- Route files: Next.js reserved names.
- Utility files: lowercase kebab-case.
- IDs: stable lowercase kebab-case.
- Assets: lowercase kebab-case; preserve only if already supplied.

## Imports

- Use `@/*` for repository-root imports.
- Prefer server components in route/section files and explicit `"use client"` only in interactive components.
- Import types with `import type`.
- UI primitives come from `@/components/ui/*`.
- Typed content comes from `@/content/*`.
- Integration helpers come from `@/lib/integrations`.

## Lint and format

- `npm run lint`
- `npx eslint app/page.tsx components/sections/hero.tsx`
- `npm run typecheck`
- `npm run format`
- `npm run build`
- No test runner exists. Add a test setup only in a future phase with explicit acceptance requirements.
