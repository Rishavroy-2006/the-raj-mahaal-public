---
name: THE RAJ MAHAAL
description: Architectural night-luxury banquet palace design system for The Raj Mahaal in Sodepur, Kolkata.
colors:
  burgundy-royal: "#3c0610"
  burgundy-bright: "#5c0c1b"
  burgundy-accent: "#7b2d3b"
  burgundy-deep: "#5e1f2b"
  burgundy-crimson: "#8b1224"
  gold-metallic: "#d4af37"
  gold-light: "#edd38c"
  gold-plaque: "#b58924"
  forest-label: "#175938"
  obsidian: "#120c0e"
  obsidian-contact: "#0e090b"
  obsidian-footer: "#0a0607"
  hero-backdrop: "#1a1210"
  espresso: "#1b1013"
  contact-panel: "#181012"
  surface-elevated: "#27181c"
  ivory: "#f4efe8"
  cream: "#ede6dc"
  stone: "#c9bcb0"
  limestone-ground: "#f7f4eb"
  limestone-plaque: "#eeedd9"
  limestone-well: "#d8d5bf"
  ink-charcoal: "#1a1214"
  ink-body: "#3b2d30"
  pure-white: "#ffffff"
  header-cta-ink: "#121212"
  danger-light: "#fda4af"
typography:
  display:
    fontFamily: "Bodoni Moda, Georgia, serif"
    fontSize: "4.5rem"
    fontWeight: 400
    lineHeight: 0.95
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Bodoni Moda, Georgia, serif"
    fontSize: "3rem"
    fontWeight: 500
    lineHeight: 1.1
    letterSpacing: "-0.015em"
  title:
    fontFamily: "Bodoni Moda, Georgia, serif"
    fontSize: "1.875rem"
    fontWeight: 500
    lineHeight: 1.15
    letterSpacing: "-0.015em"
  body:
    fontFamily: "Figtree, system-ui, -apple-system, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.7
    letterSpacing: "0em"
  label:
    fontFamily: "Figtree, system-ui, -apple-system, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "0.18em"
  caption:
    fontFamily: "Figtree, system-ui, -apple-system, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0em"
rounded:
  none: "0px"
  xs: "2px"
  md: "12px"
  card: "26px"
  full: "9999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  2xl: "48px"
  section: "96px"
components:
  button-hero-square:
    backgroundColor: "{colors.pure-white}"
    textColor: "{colors.header-cta-ink}"
    rounded: "{rounded.none}"
    padding: "12px 20px"
  button-hero-square-hover:
    backgroundColor: "{colors.gold-light}"
    textColor: "{colors.obsidian}"
  button-pill-burgundy:
    backgroundColor: "{colors.burgundy-accent}"
    textColor: "{colors.ivory}"
    rounded: "{rounded.full}"
    padding: "16px 32px"
  button-pill-burgundy-hover:
    backgroundColor: "{colors.burgundy-deep}"
    textColor: "{colors.ivory}"
  chip-filter:
    backgroundColor: "{colors.espresso}"
    textColor: "{colors.stone}"
    rounded: "{rounded.full}"
    padding: "8px 20px"
  chip-filter-active:
    backgroundColor: "{colors.pure-white}"
    textColor: "{colors.header-cta-ink}"
    rounded: "{rounded.full}"
    padding: "8px 20px"
  chip-trust:
    backgroundColor: "{colors.burgundy-royal}"
    textColor: "{colors.gold-light}"
    rounded: "{rounded.full}"
    padding: "4px 12px"
  card-inquiry:
    backgroundColor: "{colors.contact-panel}"
    textColor: "{colors.ivory}"
    rounded: "{rounded.card}"
    padding: "48px"
  input-underline:
    backgroundColor: "transparent"
    textColor: "{colors.ivory}"
    rounded: "{rounded.none}"
    padding: "8px 0px 10px 0px"
  input-drawer:
    backgroundColor: "{colors.surface-elevated}"
    textColor: "{colors.ivory}"
    rounded: "{rounded.none}"
    padding: "10px 14px"
---

# Design System: THE RAJ MAHAAL

## Overview

**Creative North Star: "The Luxury Banquet Hall"**

The design system translates the physical architecture of **THE RAJ MAHAAL** in Sodepur, Kolkata into an editorial night-hospitality web experience. Rather than floating marketing badges over stock textures, the layout alternates deeply grounded obsidian night canvases with a single warm limestone sanctuary band for the venue story, allowing illuminated chandelier photography, crimson royal drapery tones, and brushed champagne gold linework to anchor every scroll chapter.

Density stays intentionally restrained and airy. Headings lead with sculptural Didone contrast (`Bodoni Moda`), supporting descriptions hold calm editorial rhythm (`Figtree`), and inquiry pathways stay direct, grounded in genuine family hospitality: real phone lines without clutter, clear inspection hours, and pre-filled WhatsApp quotes instead of automated queues.

**Key Characteristics:**
- Dark obsidian nocturnal architecture punctuated by warm limestone heritage interludes (`#about` and `#faq`)
- Authentic venue photography preserved at natural proportions with soft bottom scims only where overlaid text demands legibility
- Dual geometric dialect: sharp zero-radius architectural framing on primary hero CTAs and corner plaques paired with generous `26px` rounded editorial inquiry cards and pill submits
- Tactile 4px paper-grain overlay over matte obsidian contact surfaces with flat solid burgundy highlights and zero heavy chrome bloat

## Colors

The palette pairs deep obsidian espresso planes with champagne gold accents, regal burgundy action surfaces, and a high-contrast limestone interlude for long-form venue metrics.

### Primary
- **Royal Burgundy (`burgundy-royal`)**: Core brand heritage tone used for text selection backgrounds, inquiry confirmation alerts, and elevated trust chips inside forms.
- **Ceremonial Crimson Accent (`burgundy-accent`)**: Primary filled pill submit button color in `#contact`, matched with a flat horizontal accent bar pinned across the top of the booking inquiry panel.
- **Deep Burgundy (`burgundy-deep` / `burgundy-bright`)**: Interactive hover and press destinations on burgundy pill submits and lightbox close actions.
- **Architectural Crimson (`burgundy-crimson`)**: Dedicated high-contrast focal color for editorial stat numerals (`400-450`, `~500`, `19 HRS`) sitting on warm limestone.

### Secondary
- **Gold Light (`gold-light`)**: Signature luminous foreground token for display highlights, navigation hover underlines, active focus rings on dark grounds, and circular icon strokes.
- **Metallic Gold (`gold-metallic`)**: Structural subtle border tone (at low opacity) framing drawer seams and architectural card hairlines.
- **Antique Plaque Brass (`gold-plaque`)**: Precision 2px corner bracket tone anchoring the 16x16px `L`-shaped plaque geometry in the venue story.
- **Botanical Forest (`forest-label`)**: Secondary archival label tone used strictly beneath crimson metrics on limestone for grounded tonal separation.

### Neutral
- **Obsidian Void (`obsidian` / `obsidian-contact` / `obsidian-footer`)**: Stepped nocturnal canvas sequence guiding visual pacing from full-bleed masonry gallery (`obsidian`), into grain-textured concierge contact (`obsidian-contact`), down into the one-line colophon bar (`obsidian-footer`).
- **Espresso & Contact Panel (`espresso` / `contact-panel` / `surface-elevated`)**: Progressive elevation surfaces for the slide-out inquiry drawer, category pill track, circular icon wells, and form card planes.
- **Ivory & Warm Stone (`ivory` / `stone` / `cream`)**: High-legibility text hierarchy on dark canvases (always maintaining >= 4.5:1 WCAG contrast; `stone` reserved for secondary descriptions, metadata, and copyright colophons).
- **Warm Limestone & Charcoal Ink (`limestone-ground` / `limestone-plaque` / `ink-charcoal` / `ink-body`)**: Daylight heritage interlude exclusive to the About architectural spread and overlapping quote block.

### Semantic & Validation
- **Rose Alert (`danger-light`)**: Accessible high-contrast validation text and input border error highlight on dark espresso and contact panels.

### Named Rules
**The Ground-Preserved Photography Rule.** Full-bleed masonry photographs remain unobstructed and vibrant; gradients are reserved strictly for the Hero entrance scrim (`hero-backdrop`) so photography never sits under muddy grey washes.

**The Flat Accent Bar Rule.** Card-level structural highlights use crisp flat solid burgundy (`burgundy-accent`) bands or pure gold hairlines rather than multi-stop decorative gradients.

## Typography

**Display Font:** `Bodoni Moda` (`--font-bodoni`, fallback `Georgia, serif`, weights `400`, `500`, `600`, `700`, normal & italic)
**Body & UI Font:** `Figtree` (`--font-figtree`, fallback `system-ui, -apple-system, sans-serif`, weights `400`, `500`, `600`, `700`)

**Character:** Editorial high-contrast Didone serif headings lend ceremonial stature and architectural grace, while `Figtree` keeps forms, gallery filters, navigation links, and phone digits warm, open, and readable down to `320px` viewports.

### Hierarchy
- **Display** (`400`–`500`, `clamp(2.25rem, 4.6vw, 3.75rem)` hero & `36px`–`72px` display headings, line-height `0.95`–`1.04`, tracking `-0.02em`): Hero centerpiece (`Sodepur’s Luxurious Banquet Hall`), `#faq` (`Frequently Asked Questions`), and `#contact` opening statement (`Plan your celebration.`) set in upright `Bodoni Moda` roman type.
- **Headline** (`500`, `30px`–`48px`, line-height `1.1`, tracking `-0.015em`): Section titles across About (`Built for unhurried celebrations`), Gallery (`Venue gallery`), and elevated inquiry panel titles.
- **Title** (`500`–`600`, `20px`–`24px`, line-height `1.15`): Brand lockups, modal titles, and card subheadings.
- **Body** (`400`, `16px`–`18px`, line-height `1.6`–`1.7`, measure `max-w-md` to `max-w-xl`): Editorial storytelling paragraphs and helper explanations.
- **Label** (`600`–`700`, `12px`, uppercase, tracking `0.18em`–`0.22em`): Form kickers and metric qualifiers (`tabular-nums` forced on all telephone strings, counters, and hour windows). Functional labels never drop below `12px` (`text-xs`).
- **Caption** (`400`, `13px`–`14px`, line-height `1.5`): Concierge helper notes and footer copyright colophon.

### Named Rules
**The Mobile 16px Input Rule.** Every `<input>`, `<select>`, and `<textarea>` renders at a minimum `16px` (`1rem`) font size so iOS Safari never auto-zooms when guests tap form fields.

**The Focus-Signal Tinting Rule.** Form kickers stay neutral warm grey (`stone`) at rest and tint immediately to luminous gold (`gold-light`) via `:focus-within` on their field group, giving quiet single-focus directional feedback.

## Layout

Content lives inside centered architectural containers (`max-w-[1440px]` on Hero, About, and Gallery; `max-w-[1180px]` on sticky FAQ; `max-w-7xl` on `#contact` and the closing colophon footer) with responsive horizontal gutters (`16px`–`20px` small mobile -> `32px` tablet -> `40px`–`56px` desktop).

- **Section Cadence:** Full-bleed `100svh` Hero facade -> Limestone two-column (`1:1`) About Plaque spread (`#about`) -> Espresso staggered Events & Occasions showcase (`#events`) -> Obsidian responsive Masonry Gallery (`#gallery`) -> Limestone sticky two-column FAQ (`#faq`) -> Grain-textured asymmetric `5:7` Concierge Contact Grid (`#contact`) -> Minimal single-row editorial footer (`<footer>`).
- **Masonry Mapping:** Automatically adapts column density by breakpoint (`1` column < `400px`, `2` columns >= `400px`, `3` columns >= `600px`, `4` columns >= `1000px`, `5` columns >= `1500px`) with `16px` desktop / `12px` mobile gutter rhythm.
- **Safe Mobile Overflows:** Both `html` and `body` lock horizontal overflow (`overflow-x: hidden; max-width: 100%`) alongside `minimum-scale=1.0, shrink-to-fit=no` in the root viewport meta tag to eliminate iOS Safari zoom-on-refresh defects.

## Elevation & Depth

Surfaces rely primarily on stepped obsidian and warm stone tonal contrast rather than stacked drop shadows. Depth is reserved strictly for overlays (`SiteHeader` scrolled frosted obsidian header bar, `Lightbox` full-viewport dialog, slide-over `InquiryDrawer`) and the signature contact form card (`box-shadow: 0 24px 56px -24px rgba(0, 0, 0, 0.85)` — crisp neutral obsidian elevation without colored halos).

### Motion Choreography
- **Hero Entrance:** Subtle upward stagger (`10px`, `0.4s`, `power3.out`) paired with continuous `20s` slow CSS scale Ken Burns drift on the illuminated exterior facade.
- **About Scroll-Scrubbed Reveal:** Limestone plaque and editorial copy emerge softly across scroll (`opacity: 0.08 -> 1`, `y: 40 -> 0`, `scrub: 1`) for unhurried pacing.
- **Masonry Gallery Emergence:** Row-batched `ScrollTrigger.batch` animates tiles on viewport intersection (`1.15s`, `power2.out`, `0.08s` stagger) with a smooth `10px -> 0px` blur-to-focus settle, gated behind `prefers-reduced-motion: no-preference`.

## Shapes

The system contrasts disciplined sharp architectural geometry against gentle organic touch targets:
- **Zero-Radius Heritage Architecture (`0px`):** Floating header CTA (`btn-square`), Hero CTA button, `16x16px` corner plaque brackets, grayscale venue frame, obsidian quote box, and underline-only inline form fields use razor-sharp `0px` corners.
- **Editorial Containers & Media (`12px` / `26px`):** Masonry photography tiles sit inside `12px` softened frames (`rounded-xl`) while the `#contact` inquiry panel uses a `26px` tailored bevel (`rounded-[26px]`).
- **Circular Concierge & Filter Controls (`9999px`):** Gallery category pills, contact-detail icon wells (`44px`), social links (`40px`), trust chips, and the `#contact` burgundy CTA button use crisp circular or full-pill geometry.

## Components

### Buttons
- Crisp pure white ground with charcoal ink (`button-hero-square`), rectangular architecture with zero radius, bold weight, trailing diagonal arrow icon, shifting smoothly to champagne gold (`gold-light`) with obsidian ink on hover (`180ms ease`).
- **Concierge Pill Submit (`button-pill-burgundy`):** Full-pill `burgundy-accent` surface (`16px 32px` padding), `ivory` label (`16px`) with trailing filled paper-plane icon, lifting `2px` upward on hover while darkening to `burgundy-deep`.
- **Utility Outline Pill (`Copy text`):** Hairline `1px` `rgba(255,255,255,0.2)` ring transitioning to `gold-light` border and ink on hover.

### Chips
- **Gallery Filter Pills:** Contained inside an `espresso` bar on desktop; inactive state stays `stone` (`hover:bg-white/10`), switching to crisp pure white pill with charcoal ink (`shadow-md`) when active (`aria-pressed="true"`).
- **Shield Verification Chip:** Compact `burgundy-royal` pill framed by `gold-light` hairline border with filled shield icon next to `"No spam, ever"`.

### Cards / Containers
- **Architectural Inquiry Panel (`card-inquiry`):** `contact-panel` at 90% opacity with subtle frosted blur, hairline `gold-light` border at 20% opacity, pinned `6px` flat solid `burgundy-accent` top accent strip, and generous `24px`–`48px` internal padding.
- **Plaque Corners Feature Card (`AboutSection`):** `500x500px` `limestone-plaque` mat displaying a grayscale venue hall frame anchored by four `16x16px` `2px` `gold-plaque` `L`-corners and a bottom-right overlapping `obsidian` serif quote box.

### Inputs / Fields
- **Editorial Underline Fields (`input-underline`):** Transparent background with zero side/top borders and only a `1px` bottom border (`rgba(255,255,255,0.2)` at rest), turning solid `gold-light` on focus or `danger-light` on validation error, with dark native date picker chrome.
- **Slide-Out Drawer Boxed Inputs (`input-drawer`):** Raised `surface-elevated` rectangular boxes (`10px 14px` padding) reserved strictly for the compact modal drawer context.

### Navigation
- **Fixed Floating Header (`SiteHeader`):** Transparent over initial Hero top scroll zone, seamlessly frosting into deep obsidian (`92%` opacity with `backdrop-blur-md`) past `48px` scroll. Desktop navigation links (`Home`, `About`, `Events`, `Gallery`, `FAQ`, `Contact`) trigger a left-to-right `1px` `gold-light` `::after` underline (`240ms cubic-bezier(0.22, 1, 0.36, 1)`). Mobile collapses to a `44px` menu toggle plus fixed `Request a quote` CTA without clipping down to `320px`.

## Do's and Don'ts

### Do:
- **Do** alternate dark obsidian nocturnal bands with warm limestone editorial sections (`#about` and `#faq`) so every scroll chapter remains visually distinct.
- **Do** enforce `tabular-nums` and omit redundant `+91 ` prefixes in editorial contact lists (`93310 27787 · 62903 38181`) while retaining E.164 `tel:+91...` href attributes.
- **Do** keep every interactive link, filter pill, and icon well at >= `40px`–`44px` minimum hit height with visible `2px` focus rings (`focus-dark` on dark surfaces, `focus-light` on limestone).
- **Do** preserve factual venue bounds verbatim (`400–450 comfortable`, `~500 max`, `7:00 AM – 2:00 AM` event window, `Daily, 10:00 AM – 8:00 PM` walk-throughs, custom pricing on inquiry).
- **Do** ensure every form field renders at `>= 16px` (`text-base`) and all `public/` photography comes strictly from authentic The Raj Mahaal captures.

### Don't:
- **Don't** place multi-stop gradients behind form cards, ambient section top highlights, or over gallery photographs.
- **Don't** repeat social links or Google Maps CTAs across multiple stacked footer lists when circular social/action icons already represent them.
- **Don't** introduce unneeded em dashes or hyphen fragments into UI prose where plain natural phrasing works cleanly.
- **Don't** fabricate banquet packages, per-plate rates, capacity numbers (`450+ Guests`), or placeholder SaaS terms (`tickets`, `Check Date`, `AI`) anywhere in source components.
