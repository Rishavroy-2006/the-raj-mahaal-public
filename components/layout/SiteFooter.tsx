import React from "react";
import Image from "next/image";
import { VENUE_INFO } from "@/lib/venue-data";
import { TrackedLink } from "@/components/ui/TrackedLink";
import { GaradPaarTrim } from "@/components/ui/BengaliMotifs";

const FOOTER_LINKS = [
  { href: "#top", label: "Home" },
  { href: "#about", label: "The Palace" },
  { href: "#gallery", label: "Gallery" },
  { href: "#faq", label: "Questions" },
  { href: "#contact", label: "Contact" },
] as const;

export function SiteFooter() {
  return (
    <footer className="bg-[#0a0607] text-stone">
      <GaradPaarTrim />
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 md:px-10 md:py-14">
        {/* Upper row: Brand crest lockup + italic serif tagline & clean anchor links */}
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div className="space-y-3">
            <a
              href="#top"
              className="focus-dark inline-flex items-center gap-3 transition-opacity hover:opacity-90"
            >
              <Image
                src="/brand/logo-crest.png"
                alt="The Raj Mahaal crest"
                width={36}
                height={36}
                className="h-9 w-9 shrink-0 rounded-full border border-gold-light/35 object-contain"
              />
              <span className="font-display text-lg font-medium tracking-[0.04em] text-ivory">
                {VENUE_INFO.officialName}
              </span>
            </a>

            <p className="max-w-md font-display text-base leading-relaxed text-stone italic">
              {VENUE_INFO.tagline}, across two air-conditioned floors in
              Sodepur.
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm"
          >
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="focus-dark inline-flex min-h-11 items-center px-1.5 text-stone transition-colors hover:text-gold-light"
              >
                {link.label}
              </a>
            ))}
            <TrackedLink
              href={VENUE_INFO.address.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              eventName="maps_click"
              eventMeta={{ source: "footer" }}
              className="focus-dark inline-flex min-h-11 items-center px-1.5 text-stone transition-colors hover:text-gold-light"
            >
              Directions
            </TrackedLink>
          </nav>
        </div>

        {/* Lower bar: subtle top hairline with copyright & tracked uppercase location micro-tagline */}
        <div className="mt-8 flex flex-col justify-between gap-3 border-t border-ivory/12 pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-stone/85">
            © {new Date().getFullYear()} {VENUE_INFO.officialName}. All rights
            reserved.
          </p>
          <p className="text-xs font-bold tracking-[0.22em] text-gold-light/85 uppercase">
            SULEKHAR MORE · NATAGARH · SODEPUR · KOLKATA
          </p>
        </div>
      </div>
    </footer>
  );
}
