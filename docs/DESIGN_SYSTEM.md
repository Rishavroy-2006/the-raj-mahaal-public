# Design System: The Raj Mahaal (Obsidian & Burgundy Night Luxury)

**Surface Mode:** Persuade (Landmark Dual-Floor AC Banquet Palace — Sodepur, Kolkata)
**Theme Direction:** Obsidian (`#120c0e`) & Royal Burgundy (`#3c0610`) Night Luxury with Luminous Ivory (`#f4efe8`) typography & Brushed Light Gold (`#edd38c`) highlights.

---

## Color Tokens & Contrast Discipline

| Token | Hex | Role | Contrast Notes (WCAG AA/AAA) |
|---|---|---|---|
| `--color-obsidian` | `#120c0e` | Primary nocturnal ground canvas | Paired with `#f4efe8` (16.9:1), `#c9bcb0` (9.7:1), `#edd38c` (12.4:1) |
| `--color-espresso` | `#1b1013` | Elevated drawer, cards, alternating surface | Paired with `#f4efe8` (15.5:1), `#c9bcb0` (8.9:1), `#edd38c` (11.4:1) |
| `--color-surface-elevated` | `#27181c` | Interactive form inputs & active controls on dark | Paired with `#f4efe8` (13.4:1) |
| `--color-burgundy` | `#3c0610` | Royal brand chapter planes & primary CTAs | Paired with `#f4efe8` (14.4:1), `#c9bcb0` (7.6:1), `#edd38c` (8.9:1) |
| `--color-burgundy-bright` | `#5c0c1b` | Interactive hover/active burgundy surface | Text uses `#f4efe8` |
| `--color-ivory` | `#f4efe8` | Primary typography, high-contrast active chips/CTAs | Paired on `#120c0e` / `#3c0610` or with `#3c0610` ink |
| `--color-stone` | `#c9bcb0` | Muted secondary copy & captions on dark | >= 7.6:1 on `#3c0610` and `#120c0e` |
| `--color-gold-light` | `#edd38c` | Luminous display accents, icons, focus rings on dark | >= 8.9:1 on `#3c0610` and `#120c0e` |
| `--color-gold` | `#d4af37` | Hairline architectural borders & subtle ornament | Hairlines only (`rgba(212, 175, 55, 0.28)`) |
| `--color-danger-light` | `#fda4af` | Error validation messages on `#1b1013` | ~8.7:1 on `#1b1013` |

---

## Motion Thesis (GSAP + ScrollTrigger)

- **Focal Moment:** Desktop (`>= 1024px` + `no-preference`) **Pinned Focus Highlight Stage** (`PinnedHighlightsStage`) scrubbing smoothly through 5 real venue highlights one frame at a time with 1-line captions and clickable jump markers.
- **Opening Arrival:** Single un-repeated Hero display reveal (`clip-path` + `y` via `useGSAP`, `expo.out`), plus subtle scroll parallax (`yPercent`) strictly on the backdrop photo layer—never on text.
- **Continuity:** Subtle header scroll progress rule + smooth ARIA tab cross-fade in `TwoFloorExplorer` + `ScrollTrigger.batch` gallery tile entrance.
- **Safety & Reduced Motion:** All pinning and spatial transforms wrapped in `gsap.matchMedia()`; content stays visible by default in CSS so SSR/reduced-motion/small screens render instantaneously with crisp state transitions.
