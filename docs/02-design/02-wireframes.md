# Low-fidelity Wireframes

## Shared mobile rules

- 320 px minimum width
- 16 px page gutters
- One-column grids
- 44 px minimum tap targets
- Sticky/fixed header; WhatsApp visible in header and floating at bottom/right

## Hero

### Mobile

```text
+--------------------------------+
| [Logo]                 [Menu]  |
+--------------------------------+
|       Brand/outro visual       |
|  HALAL SHOOT                   |
|  Where Creativity Meets Halal |
|  Short approved value summary  |
|  [Talk on WhatsApp]            |
|  [View our work]               |
|  Feni | Dhaka | Outdoor        |
+--------------------------------+
```

### Desktop

```text
+--------------------------------------------------------------+
| Logo        Services  Portfolio  About  Contact  [WhatsApp]  |
+--------------------------------------------------------------+
| Text/value proposition          | Portrait/brand/outro visual |
| Tagline                         |                              |
| CTA: WhatsApp                   |                              |
| Secondary: Explore portfolio    |                              |
+--------------------------------------------------------------+
| Feni | Dhaka | Outdoor shoots                                |
+--------------------------------------------------------------+
```

## Services

### Mobile

```text
[Eyebrow] Services
[Section heading]
+------------------------------+
| Icon | Service name          |
| Short verified description   |
| [Ask on WhatsApp ->]         |
+------------------------------+
| repeated as 9 cards          |
+------------------------------+
```

### Desktop

```text
[Heading and short intro]
+---------------+ +---------------+ +---------------+
| Studio Rental | | Shooting      | | Full Production|
+---------------+ +---------------+ +---------------+
| Studio Rental card may include supplied photocard/package image |
| Pre/Post      | | Podcast       | | Equipment     |
+---------------+ +---------------+ +---------------+
| Event         | | Ads/Boosting  | | Monthly Social|
+---------------+ +---------------+ +---------------+
```

Cards use one consistent service-specific WhatsApp message.

## Portfolio

### Mobile

```text
[Heading]
[Production Work] [Editing Work]
[All][Events][Commercial][Real Estate][Podcast]
 horizontal, wrapping, or scrollable filter row
[Production Work heading and description]
+------------------------------+
| [16:9 thumbnail]             |
| Title                        |
| Category | Watch icon         |
+------------------------------+
| repeated cards               |
+------------------------------+
[Production playlist ->]
[Editing playlist ->]
```

### Desktop

```text
[Heading]
[Production Work] [Editing Work]
[All] [Events] [Commercial] [Real Estate] [Podcast]
[Production Work heading and description]
+----------------+ +----------------+ +----------------+
| thumbnail      | | thumbnail      | | thumbnail      |
| title          | | title          | | title          |
+----------------+ +----------------+ +----------------+
...
[Full production playlist] [Editing playlist]
```

### Video modal/lightbox

```text
+-------------------------------------------+
| [Close X]                                 |
|                                           |
|          16:9 Lite embed/player           |
|                                           |
+-------------------------------------------+
| Title                                     |
| Approved description (not hashtags)       |
| [Ask about a similar project]             |
+-------------------------------------------+
```

- The card loads a local/YouTube thumbnail, not an iframe.
- The embed opens only after “Watch project” is selected.
- Dialog traps focus, closes by Escape, and restores focus to the card.

## About

### Mobile

```text
[Heading]
[Short brand story]
+------------+ +------------+
| Verified   | | Verified   |
| stat       | | stat       |
+------------+ +------------+
| later-supplied stats only |

What we stand for
+----------------+
| Proposed value |
+----------------+

Team
[Team card] / omitted until approved member assets arrive
```

### Desktop

```text
[Story copy]                 [Visual]
        [4 stat cards]
      [3 value cards]
      [Team cards, as supplied]
```

ASSUMPTION: team cards and highlighted stats are not rendered with placeholder names or numbers.

## Contact and footer

### Mobile

```text
[Contact heading]
[Primary WhatsApp card]
+------------------------------+
| Feni                         |
| Full address                 |
| [WhatsApp] [Call] [Directions]
+------------------------------+
+------------------------------+
| Dhaka                        |
| Full address                 |
| [WhatsApp] [Call] [Directions]
+------------------------------+
[Email] [YouTube][Facebook][Instagram][LinkedIn]
--------------------------------
Logo | Section links | Copyright
```

### Desktop

```text
[Contact copy + WhatsApp CTA] | [Feni location card]
                              | [Dhaka location card]
| Email/phone/social links                    |
| Footer logo | navigation | social | copyright |
```
