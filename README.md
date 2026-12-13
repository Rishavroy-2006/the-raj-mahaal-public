# THE RAJ MAHAAL

Official web application for **THE RAJ MAHAAL** (*The Rajmahaal Banquet*) — a dual-floor fully air-conditioned banquet palace at Sulekhar More, Natagarh, Sodepur, Kolkata.

## Stack

- **Framework:** Next.js 16 (App Router) & React 19
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS v4
- **Motion:** GSAP + ScrollTrigger (`@gsap/react`)
- **Icons:** `@phosphor-icons/react`
- **Inquiry Delivery:** Web3Forms (`https://api.web3forms.com/submit`) with WhatsApp & copy-to-clipboard handoff

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Optional environment configuration (copy `.env.example` to `.env.local`):
   ```bash
   cp .env.example .env.local
   ```
   - `NEXT_PUBLIC_SITE_URL`: Canonical site URL for `robots.txt`, `sitemap.xml`, and OpenGraph metadata.
   - `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY`: Web3Forms public access key for inquiry email delivery.

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Verify tests, linting, and production build:
   ```bash
   npm test
   npm run lint
   npm run build
   ```

## Project Structure

```text
app/                    # Next.js App Router pages, layout, metadata, robots, sitemap
components/
  inquiry/              # Quote drawer context, lazy modal drawer, trigger button
  layout/               # Sticky header and site footer
  sections/             # Hero, About, Events Showcase, Gallery, FAQ, Contact sections
  ui/                   # Bengali decorative motifs and tracked outbound links
docs/                   # Design system tokens, design notes, and phase-2 backend plan
lib/                    # Venue data, inquiry validation & Web3Forms client, GSAP helpers
public/
  brand/                # Venue crest and Google Maps QR graphic
  favicon/              # Multi-platform favicon & web manifest assets
  images/               # High-quality WebP venue & live event photography
tests/                  # Node unit & guardrail checks
```

## Security Notes

- HTTP security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `Strict-Transport-Security`) and `poweredByHeader: false` are configured in `next.config.ts`.
- Form inputs sanitize control characters/newlines, enforce length caps, validate Indian mobile formats, and include an invisible `companyWebsite` / `botcheck` honeypot.
- In production, configure **Allowed Domains** in your Web3Forms dashboard so inquiries are only accepted from your live domain(s).
