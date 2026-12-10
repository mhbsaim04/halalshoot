# Component Architecture

## shadcn/ui components

Install only what implementation requires:

```bash
npx shadcn@latest add button
npx shadcn@latest add card
npx shadcn@latest add badge
npx shadcn@latest add separator
npx shadcn@latest add sheet
npx shadcn@latest add dialog
npx shadcn@latest add tabs
npx shadcn@latest add navigation-menu
npx shadcn@latest add tooltip
npx shadcn@latest add skeleton
npx shadcn@latest add aspect-ratio
```

Trade-off: Tabs may be unnecessary if category buttons implement the portfolio filter directly. Keep tabs only if it improves keyboard semantics and can share the same data model.

## Custom components

| Component        | Rendering boundary                                           | Responsibility                                           | Why                                                                         |
| ---------------- | ------------------------------------------------------------ | -------------------------------------------------------- | --------------------------------------------------------------------------- |
| Navbar           | Client for menu/theme state; Server wrapper preferred        | Anchor navigation, mobile sheet, active section optional | Menu state needs client behavior; link rendering can remain server          |
| Hero             | Server                                                       | Brand copy, media, primary/secondary CTAs                | Mostly static; use `<video>` only if user action or playback policy allows  |
| ServiceCard      | Server                                                       | Display one typed service                                | No interaction beyond WhatsApp link                                         |
| ServiceGrid      | Server                                                       | Render typed service array                               | Static and easy to cache                                                    |
| PortfolioGrid    | Server wrapper + small client filter                         | Filtered cards and empty state                           | Filtering needs client state; initial grid can be server-rendered           |
| CategoryFilter   | Client                                                       | Category selection and accessible pressed/tab state      | DOM interaction                                                             |
| VideoCard        | Server or small client wrapper                               | Thumbnail, title, category, open action                  | Opening the modal requires parent client state                              |
| VideoModal       | Client                                                       | Facade-to-embed replacement, focus trap, Escape close    | Interactive and accessibility-sensitive                                     |
| StatCounter      | Server by default; client only if animation requested        | Stat text                                                | Avoid JS counters; a later CSS/IntersectionObserver enhancement is optional |
| TeamCard         | Server                                                       | Photo, name, role, short approved bio                    | Static                                                                      |
| ValueCard        | Server                                                       | One principle/value                                      | Static                                                                      |
| WhatsAppButton   | Server                                                       | Generate deep link from typed config                     | URL generation is not stateful                                              |
| FloatingWhatsApp | Client for hide/reveal behavior; server link if fixed always | Mobile/desktop fixed conversion CTA                      | Fixed behavior can remain CSS-only unless responsive hide logic is needed   |
| LocationCard     | Server                                                       | Address, call, map/WhatsApp links                        | Static                                                                      |
| Footer           | Server                                                       | Navigation, social links, copyright                      | Static                                                                      |

## Suggested composition

```text
app/page.tsx
  Navbar
  main
    Hero
    ServiceGrid
      ServiceCard[]
    PortfolioSection
      CategoryFilter
      PortfolioGrid
        VideoCard[]
      VideoModal
    About
      StatCounter[]
      TeamCard[]
      ValueCard[]
    Contact
      LocationCard[]
  Footer
FloatingWhatsApp
```

## Server vs. Client rule

- Default every component to Server Component.
- Add `"use client"` only for menu state, theme controls, filters, modal state, or event-triggered video loading.
- Do not pass `Set`, functions, or other non-serializable props across the Server/Client boundary.
- Keep typed content arrays server-side and pass plain serializable props to client components.
