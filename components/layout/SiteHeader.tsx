"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { List, Phone, X } from "@phosphor-icons/react";
import { VENUE_INFO } from "@/lib/venue-data";
import { TrackedLink } from "@/components/ui/TrackedLink";

const NAV_LINKS = [
  { href: "#top", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#events", label: "Events" },
  { href: "#gallery", label: "Gallery" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Contact" },
] as const;

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled || menuOpen
          ? "bg-[#0a0a0a]/92 backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <div
        className={`mx-auto flex max-w-[1440px] items-center justify-between gap-1.5 transition-all duration-300 min-[370px]:gap-2 sm:gap-4 ${
          scrolled || menuOpen
            ? "px-3 py-2.5 min-[370px]:px-4 sm:px-8 sm:py-3 lg:px-14"
            : "px-3 pt-4 pb-3 min-[370px]:px-4 min-[370px]:pt-5 sm:px-8 lg:px-14 lg:pt-[38px]"
        }`}
      >
        <a
          href="#top"
          className="focus-dark flex shrink-0 items-center gap-1.5 pr-1 transition-opacity hover:opacity-90 active:opacity-75 min-[370px]:gap-2 sm:gap-3"
        >
          <Image
            src="/brand/logo-crest.png"
            alt="The Raj Mahaal geometric emblem"
            width={36}
            height={36}
            className="h-6 w-6 shrink-0 rounded-full object-contain min-[370px]:h-7 min-[370px]:w-7 sm:h-9 sm:w-9"
            loading="eager"
          />
          <span className="font-display whitespace-nowrap text-xs font-medium tracking-tight text-white min-[390px]:text-sm sm:text-xl">
            {VENUE_INFO.officialName}
          </span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 lg:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="focus-dark nav-underline inline-flex min-h-11 items-center px-1 text-base font-normal text-white/95 transition-colors hover:text-interactive-dark-ink active:opacity-80"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-1 min-[370px]:gap-1.5 sm:gap-3">
          <button
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-panel"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="focus-dark inline-flex h-10 w-8 cursor-pointer items-center justify-center text-white transition-[color,transform] duration-150 hover:text-interactive-dark-ink active:scale-95 min-[370px]:h-11 min-[370px]:w-10 lg:hidden"
          >
            {menuOpen ? (
              <X className="h-5 w-5" weight="bold" aria-hidden="true" />
            ) : (
              <List className="h-5 w-5 min-[370px]:h-6 min-[370px]:w-6" weight="bold" aria-hidden="true" />
            )}
          </button>

          <TrackedLink
            href={VENUE_INFO.contact.primaryPhoneHref}
            eventName="tel_click"
            eventMeta={{
              source: "header",
              number: VENUE_INFO.contact.primaryPhoneDisplay,
            }}
            aria-label={`Call booking desk at ${VENUE_INFO.contact.primaryPhoneDisplay}`}
            className="focus-dark btn-square min-h-11 min-w-11 cursor-pointer px-3.5 py-2 text-xs min-[360px]:px-4 sm:px-4 sm:text-sm"
          >
            <Phone className="h-3.5 w-3.5 shrink-0" weight="bold" aria-hidden="true" />
            <span className="hidden sm:inline tabular-nums">9331027787</span>
            <span className="sm:hidden">Call</span>
          </TrackedLink>
        </div>
      </div>

      {menuOpen ? (
        <nav
          id="mobile-nav-panel"
          aria-label="Mobile navigation"
          className="bg-[#0a0a0a] px-4 py-4 lg:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="focus-dark flex min-h-11 items-center px-2 text-base font-medium text-white transition-colors hover:bg-espresso hover:text-interactive-dark-ink active:opacity-80"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-3 px-2 pt-2">
            <TrackedLink
              href={VENUE_INFO.contact.primaryPhoneHref}
              eventName="tel_click"
              eventMeta={{
                source: "mobile-nav",
                number: VENUE_INFO.contact.primaryPhoneDisplay,
              }}
              onClick={() => setMenuOpen(false)}
              className="focus-dark flex min-h-11 items-center gap-2 text-sm font-semibold text-interactive-dark-ink transition-colors hover:text-ivory active:opacity-80"
            >
              <Phone className="h-4 w-4 shrink-0" weight="bold" aria-hidden="true" />
              <span className="tabular-nums">
                {VENUE_INFO.contact.primaryPhoneDisplay}
              </span>
            </TrackedLink>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
