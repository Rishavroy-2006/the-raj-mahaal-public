"use client";

import React, { useRef } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  FacebookLogo,
  InstagramLogo,
  WhatsappLogo,
} from "@phosphor-icons/react";
import { VENUE_INFO } from "@/lib/venue-data";
import { buildWhatsAppUrl } from "@/lib/inquiry";
import { QuoteTriggerButton } from "@/components/inquiry/QuoteTriggerButton";
import { TrackedLink } from "@/components/ui/TrackedLink";
import {
  ensureGsapPlugins,
  gsap,
  refreshScrollTriggersAfterFonts,
  useGSAP,
} from "@/lib/gsap";

const HERO_WA_URL = buildWhatsAppUrl(
  `Hello ${VENUE_INFO.officialName} Booking Desk, I would like to request a quote for an upcoming celebration.`
);

const HERO_SOCIAL_BTN =
  "focus-dark inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-ivory transition-all duration-200 hover:-translate-y-0.5 hover:border-gold-light/65 hover:bg-gold-light/20 hover:text-gold-light";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      ensureGsapPlugins();
      const cleanupFonts = refreshScrollTriggersAfterFonts();
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const root = sectionRef.current;
        if (!root) return;

        const revealItems = gsap.utils.toArray<HTMLElement>(
          "[data-hero-reveal]",
          root
        );
        const socialDock = root.querySelector<HTMLElement>(
          "[data-hero-social-dock]"
        );
        const bgPhoto = root.querySelector<HTMLElement>("[data-hero-bg]");

        if (revealItems.length > 0) {
          gsap.fromTo(
            revealItems,
            { y: 26, opacity: 0.28 },
            {
              y: 0,
              opacity: 1,
              duration: 0.85,
              stagger: 0.14,
              ease: "power3.out",
              clearProps: "transform",
            }
          );
        }

        if (socialDock) {
          gsap.fromTo(
            socialDock,
            { y: 18, opacity: 0.3 },
            {
              y: 0,
              opacity: 1,
              duration: 0.8,
              delay: 0.32,
              ease: "power3.out",
              clearProps: "transform",
            }
          );
        }

        if (bgPhoto) {
          gsap.fromTo(
            bgPhoto,
            { scale: 1.04, yPercent: 0 },
            {
              scale: 1,
              yPercent: 8,
              ease: "none",
              scrollTrigger: {
                trigger: root,
                start: "top top",
                end: "bottom top",
                scrub: 1,
              },
            }
          );
        }
      });

      return () => {
        cleanupFonts();
        mm.revert();
      };
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative flex min-h-[100svh] items-end overflow-hidden bg-[#1a1210] pt-28 pb-12 sm:pt-32 sm:pb-16 lg:px-6"
    >
      <div
        data-hero-bg
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <Image
          src="/images/exterior/hero-facade-illuminated.webp"
          alt="Illuminated evening facade of The Rajmahaal Banquet dressed with red-and-gold entrance arches, floral garlands, and warm glass upper level"
          fill
          priority
          unoptimized
          fetchPriority="high"
          sizes="100vw"
          className="object-cover object-[52%_38%] sm:object-center [animation:kenBurns_20s_ease-in-out_infinite_alternate] motion-reduce:animate-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#1a1210]/90 via-[#1a1210]/40 to-[#1a1210]/95"
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-[752px]">
            <h1
              data-hero-reveal
              data-gsap-animate
              className="headline-fluid font-display pr-4 text-balance font-medium text-white [text-shadow:0_2px_18px_rgba(0,0,0,0.8)] sm:pr-0"
            >
              Sodepur’s Luxurious Banquet Hall
            </h1>

            <p
              data-hero-reveal
              data-gsap-animate
              className="mt-3.5 flex flex-wrap items-center gap-x-2.5 text-base leading-relaxed text-[#e7e7e7]"
            >
              <span>{VENUE_INFO.address.street}</span>
              <span aria-hidden="true" className="text-[#edd38c]/70">
                &middot;
              </span>
              <span className="font-bangla text-[#edd38c]">
                শুভ অনুষ্ঠান
              </span>
            </p>

            <div
              data-hero-reveal
              data-gsap-animate
              className="mt-6 flex flex-wrap items-center gap-3.5"
            >
              <QuoteTriggerButton
                source="hero"
                className="focus-dark btn-square min-h-11 cursor-pointer px-4 py-2.5 text-sm sm:px-5 sm:py-3 sm:text-base"
              >
                <span>Request a quote</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 shrink-0"
                  weight="bold"
                  aria-hidden="true"
                />
              </QuoteTriggerButton>
            </div>
          </div>

          {/* Glassmorphic Social Dock anchored bottom-right */}
          <div
            data-hero-social-dock
            className="inline-flex w-fit items-center gap-2 self-start rounded-full border border-white/25 bg-[#120c0e]/45 p-1.5 shadow-[0_14px_34px_-10px_rgba(0,0,0,0.75)] backdrop-blur-md sm:self-end"
          >
            <TrackedLink
              href={VENUE_INFO.contact.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              eventName="maps_click"
              eventMeta={{ source: "hero-instagram" }}
              aria-label={`Follow ${VENUE_INFO.officialName} on Instagram`}
              title={`Instagram (${VENUE_INFO.contact.instagramHandle})`}
              className={HERO_SOCIAL_BTN}
            >
              <InstagramLogo className="h-[18px] w-[18px]" weight="regular" aria-hidden="true" />
            </TrackedLink>

            <TrackedLink
              href={VENUE_INFO.contact.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              eventName="maps_click"
              eventMeta={{ source: "hero-facebook" }}
              aria-label={`Follow ${VENUE_INFO.officialName} on Facebook`}
              title="Facebook Page"
              className={HERO_SOCIAL_BTN}
            >
              <FacebookLogo className="h-[18px] w-[18px]" weight="regular" aria-hidden="true" />
            </TrackedLink>

            <TrackedLink
              href={HERO_WA_URL}
              target="_blank"
              rel="noopener noreferrer"
              eventName="whatsapp_click"
              eventMeta={{ source: "hero-social" }}
              aria-label="Message on WhatsApp"
              title="WhatsApp Booking Desk"
              className={HERO_SOCIAL_BTN}
            >
              <WhatsappLogo className="h-[18px] w-[18px]" weight="regular" aria-hidden="true" />
            </TrackedLink>
          </div>
        </div>
      </div>
    </section>
  );
}
