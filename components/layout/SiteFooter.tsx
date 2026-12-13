import React from "react";
import Image from "next/image";
import { ArrowUpRight, Phone } from "@phosphor-icons/react/dist/ssr";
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
      <GaradPaarTrim className="text-ivory" />
      <div className="mx-auto max-w-7xl px-5 py-9 sm:px-8 md:px-10 md:py-14">
        {/* Main Footer Grid: Brand + Summary | Navigation | Booking Desk */}
        <div className="grid grid-cols-1 gap-7 md:grid-cols-12 md:items-start md:gap-10">
          {/* Brand crest & architectural summary */}
          <div className="space-y-3 md:col-span-5">
            <a
              href="#top"
              className="focus-dark inline-flex min-h-11 items-center gap-3 transition-opacity hover:opacity-90 active:opacity-75"
            >
              <Image
                src="/brand/logo-crest.png"
                alt="The Raj Mahaal crest"
                width={36}
                height={36}
                loading="lazy"
                className="h-9 w-9 shrink-0 rounded-full border border-white/20 object-contain"
              />
              <span className="font-display text-lg font-medium tracking-[0.04em] text-ivory">
                {VENUE_INFO.officialName}
              </span>
            </a>

            <p className="max-w-[38ch] text-sm leading-relaxed text-stone">
              {VENUE_INFO.tagline}
            </p>
          </div>

          {/* Explore navigation: symmetric 2x3 grid on mobile, balanced list on desktop */}
          <nav
            aria-label="Footer navigation"
            className="md:col-span-4"
          >
            <p className="mb-2 text-xs font-semibold text-ivory/90">
              Navigate
            </p>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-0.5 text-sm sm:grid-cols-3 md:grid-cols-2">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="focus-dark inline-flex min-h-11 w-full items-center text-interactive-dark-ink transition-colors hover:text-ivory active:opacity-80"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <TrackedLink
                  href={VENUE_INFO.address.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  eventName="maps_click"
                  eventMeta={{ source: "footer" }}
                  className="focus-dark inline-flex min-h-11 w-full items-center gap-1.5 text-interactive-dark-ink transition-colors hover:text-ivory active:opacity-80"
                >
                  <span>Directions</span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0" weight="bold" aria-hidden="true" />
                </TrackedLink>
              </li>
            </ul>
          </nav>

          {/* Direct Booking Desk & Tour Window */}
          <div className="md:col-span-3">
            <p className="mb-1.5 text-xs font-semibold text-ivory/90">
              Booking desk
            </p>
            <div className="flex flex-col items-start gap-1">
              <TrackedLink
                href={VENUE_INFO.contact.primaryPhoneHref}
                eventName="tel_click"
                eventMeta={{
                  source: "footer",
                  number: VENUE_INFO.contact.primaryPhoneDisplay,
                }}
                className="focus-dark inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-interactive-dark-ink tabular-nums transition-colors hover:text-ivory active:opacity-80"
              >
                <Phone className="h-4 w-4 shrink-0" weight="bold" aria-hidden="true" />
                <span>{VENUE_INFO.contact.primaryPhoneDisplay}</span>
              </TrackedLink>
              <p className="text-xs leading-relaxed text-stone/85">
                Walk-in tours daily, 10:00 AM – 8:00 PM
              </p>
            </div>
          </div>
        </div>

        {/* Lower bar: subtle hairline on desktop only, clean spacing on mobile */}
        <div
          aria-hidden="true"
          className="mt-9 hidden h-px w-full bg-gradient-to-r from-white/18 via-white/10 to-transparent md:block"
        />
        <div className="flex flex-col justify-between gap-2 pt-8 text-xs text-stone/80 sm:flex-row sm:items-center md:pt-6">
          <p>
            © {new Date().getFullYear()} {VENUE_INFO.officialName}. All rights
            reserved.
          </p>
          <p>{VENUE_INFO.address.full}</p>
        </div>
      </div>
    </footer>
  );
}
