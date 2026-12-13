"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight } from "@phosphor-icons/react";
import { QuoteTriggerButton } from "@/components/inquiry/QuoteTriggerButton";
import { ensureGsapPlugins, gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { CELEBRATION_OPTIONS } from "@/lib/inquiry";

interface AttractionItem {
  id: string;
  title: string;
  src: string;
  width: number;
  height: number;
  alt: string;
}

const ATTRACTIONS: Record<string, AttractionItem> = {
  stage: {
    id: "stage",
    title: "Illuminated Stage",
    src: "/images/first-floor/floral-stage-sofa.webp",
    width: 1920,
    height: 1081,
    alt: "Illuminated ceremony stage dressed with circular golden arches and floral drapes",
  },
  mandap: {
    id: "mandap",
    title: "Mirrored Mandap",
    src: "/images/first-floor/mandap-hall-wide.webp",
    width: 1800,
    height: 1350,
    alt: "Four-pillar mirrored mandap canopy on the air-conditioned first floor",
  },
  lounge: {
    id: "lounge",
    title: "VIP Sofa Lounge",
    src: "/images/first-floor/lounge-corridor.webp",
    width: 1200,
    height: 1600,
    alt: "Cream leather VIP sofa corridor beneath crystal chandeliers",
  },
  buffet: {
    id: "buffet",
    title: "Marble Buffet",
    src: "/images/ground-floor/buffet-counters.webp",
    width: 1800,
    height: 1350,
    alt: "Built-in marble and gold buffet serving expanse on the ground floor",
  },
  mocktail: {
    id: "mocktail",
    title: "Mocktail Bar",
    src: "/images/first-floor/mocktail-counter.webp",
    width: 1600,
    height: 1200,
    alt: "Gold-mosaic scalloped mocktail bar counter upstairs",
  },
  dining: {
    id: "dining",
    title: "Banquet Dining",
    src: "/images/ground-floor/dining-roundtables.webp",
    width: 901,
    height: 1600,
    alt: "Dressed banquet roundtables and chairs in the ground-floor AC dining hall",
  },
};

const DESKTOP_EVENT_COLUMNS: AttractionItem[][] = [
  [ATTRACTIONS.stage, ATTRACTIONS.buffet, ATTRACTIONS.mocktail],
  [ATTRACTIONS.mandap, ATTRACTIONS.lounge],
  [ATTRACTIONS.dining],
];

const MOBILE_EVENT_COLUMNS: AttractionItem[][] = [
  [ATTRACTIONS.stage, ATTRACTIONS.dining, ATTRACTIONS.buffet],
  [ATTRACTIONS.mandap, ATTRACTIONS.lounge, ATTRACTIONS.mocktail],
];

interface ServedEvent {
  id: string;
  name: string;
  inquiryValue: (typeof CELEBRATION_OPTIONS)[number];
  tag: string;
}

const SERVED_EVENTS: ServedEvent[] = [
  {
    id: "weddings",
    name: "Royal Weddings",
    inquiryValue: "Wedding",
    tag: "Up to 500 guests",
  },
  {
    id: "receptions",
    name: "Grand Receptions",
    inquiryValue: "Reception",
    tag: "400 to 450 comfortable",
  },
  {
    id: "engagements",
    name: "Engagements & Roka",
    inquiryValue: "Engagement / Roka",
    tag: "Lounge & Mocktails",
  },
  {
    id: "annaprasan",
    name: "Rice Ceremonies (Annaprasan)",
    inquiryValue: "Rice Ceremony (Annaprasan)",
    tag: "100% Central AC",
  },
  {
    id: "milestones",
    name: "Birthdays & Anniversaries",
    inquiryValue: "Birthday Celebration",
    tag: "Flexible layouts",
  },
  {
    id: "upanayan",
    name: "Upanayan & Sacred Rituals",
    inquiryValue: "Upanayan",
    tag: "Private kitchen access",
  },
  {
    id: "corporate",
    name: "Corporate Gatherings",
    inquiryValue: "Corporate Event / Seminar",
    tag: "Silent backup power",
  },
];

const HEADING_TEXT = "Gatherings we serve, attractions tailored for each";
const HEADING_WORDS = HEADING_TEXT.split(" ");

export function EventsShowcaseSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [selectedEventId, setSelectedEventId] = useState<string>(
    SERVED_EVENTS[0].id
  );

  const activeEvent =
    SERVED_EVENTS.find((ev) => ev.id === selectedEventId) ?? SERVED_EVENTS[0];

  useGSAP(
    () => {
      ensureGsapPlugins();
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const root = sectionRef.current;
        if (!root) return;

        const chars = gsap.utils.toArray<HTMLElement>("[data-type-char]", root);
        const cursor = root.querySelector<HTMLElement>("[data-type-cursor]");
        const intro = root.querySelector<HTMLElement>("[data-events-intro]");
        const rows = gsap.utils.toArray<HTMLElement>("[data-ledger-row]", root);
        const cards = gsap.utils.toArray<HTMLElement>("[data-event-card]", root);
        const scrollWrapper = root.querySelector<HTMLElement>(
          "[data-scroll-wrapper]"
        );
        const scrollSheet = root.querySelector<HTMLElement>("[data-scroll-sheet]");
        const scrollLeftRoller = root.querySelector<HTMLElement>(
          "[data-scroll-left-roller]"
        );
        const scrollContent = root.querySelector<HTMLElement>(
          "[data-scroll-content]"
        );

        // Deliberate, clearly visible typewriter & staggered ledger sequence
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: root,
            start: "top 72%",
            once: true,
          },
        });

        if (chars.length > 0) {
          tl.fromTo(
            chars,
            { color: "#998d86" },
            {
              color: "#f4efe8",
              duration: 0.025,
              stagger: 0.022,
              ease: "none",
              clearProps: "color",
              onComplete: () => {
                if (cursor) {
                  gsap.to(cursor, {
                    opacity: 0,
                    duration: 0.3,
                    onComplete: () => {
                      cursor.style.display = "none";
                    },
                  });
                }
              },
            },
            0
          );
        }

        if (cursor) {
          gsap.fromTo(
            cursor,
            { opacity: 1 },
            {
              opacity: 0.2,
              duration: 0.28,
              repeat: 6,
              yoyo: true,
              ease: "steps(1)",
              scrollTrigger: {
                trigger: root,
                start: "top 72%",
                once: true,
              },
            }
          );
        }

        if (intro) {
          tl.fromTo(
            intro,
            { y: 18, opacity: 0.65 },
            {
              y: 0,
              opacity: 1,
              duration: 0.75,
              ease: "power2.out",
              clearProps: "transform",
            },
            0.35
          );
        }

        if (rows.length > 0) {
          tl.fromTo(
            rows,
            { x: -18, opacity: 0.7 },
            {
              x: 0,
              opacity: 1,
              duration: 0.6,
              stagger: 0.085,
              ease: "power2.out",
              clearProps: "transform",
            },
            0.45
          );
        }

        if (cards.length > 0) {
          tl.fromTo(
            cards,
            { y: 30, opacity: 0.76, scale: 0.975 },
            {
              y: 0,
              opacity: 1,
              scale: 1,
              duration: 0.85,
              stagger: 0.09,
              ease: "power2.out",
              clearProps: "transform",
            },
            0.2
          );
        }

        // Scroll unfurl triggered cleanly when the scroll itself enters view (desktop + mobile)
        if (scrollWrapper && scrollSheet && scrollLeftRoller) {
          const travelDistance = Math.max(140, scrollSheet.offsetWidth - 10);
          const scrollTl = gsap.timeline({
            scrollTrigger: {
              trigger: scrollWrapper,
              start: "top 96%",
              once: true,
              invalidateOnRefresh: true,
            },
          });

          scrollTl
            .fromTo(
              scrollLeftRoller,
              { x: travelDistance },
              {
                x: 0,
                duration: 1.45,
                ease: "power3.out",
                clearProps: "transform",
              },
              0
            )
            .fromTo(
              scrollSheet,
              { scaleX: 0.04, opacity: 0.9 },
              {
                scaleX: 1,
                opacity: 1,
                duration: 1.45,
                ease: "power3.out",
                clearProps: "transform",
              },
              0
            );

          if (scrollContent) {
            scrollTl.fromTo(
              scrollContent,
              { opacity: 0.72, x: 24 },
              {
                opacity: 1,
                x: 0,
                duration: 0.65,
                ease: "power2.out",
                clearProps: "transform",
              },
              0.72
            );
          }
        }

        const parallaxCols = gsap.utils.toArray<HTMLElement>(
          "[data-parallax-col]",
          root
        );
        parallaxCols.forEach((col, index) => {
          const shift = index === 1 ? -16 : index === 2 ? 14 : -10;
          gsap.fromTo(
            col,
            { y: -shift },
            {
              y: shift,
              ease: "none",
              scrollTrigger: {
                trigger: root,
                start: "top bottom",
                end: "bottom top",
                scrub: 1,
              },
            }
          );
        });
      });

      const rafId = requestAnimationFrame(() => ScrollTrigger.refresh());
      return () => {
        cancelAnimationFrame(rafId);
        mm.revert();
      };
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="events"
      aria-labelledby="events-heading"
      className="scroll-mt-20 bg-[#160f11] pt-16 pb-14 text-ivory sm:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-14">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left: Typewriter Occasions Ledger */}
          <div className="lg:col-span-5">
            <h2
              id="events-heading"
              aria-label={HEADING_TEXT}
              className="font-display text-3xl leading-[1.02] font-normal tracking-[-0.02em] text-ivory min-[390px]:text-4xl sm:text-6xl"
            >
              <span aria-hidden="true">
                {HEADING_WORDS.map((word, wordIdx) => (
                  <React.Fragment key={wordIdx}>
                    <span className="inline-block whitespace-nowrap">
                      {Array.from(word).map((char, charIdx) => (
                        <span
                          key={charIdx}
                          data-type-char
                          className="inline"
                        >
                          {char}
                        </span>
                      ))}
                    </span>
                    {wordIdx < HEADING_WORDS.length - 1 ? " " : ""}
                  </React.Fragment>
                ))}
                <span
                  data-type-cursor
                  className="ml-1.5 inline-block h-[0.76em] w-[2px] translate-y-[0.06em] bg-ivory/75"
                />
              </span>
            </h2>

            <p
              data-events-intro
              className="mt-4 max-w-lg text-base leading-[1.7] text-stone sm:mt-5 sm:text-lg"
            >
              From multi-day family weddings to quiet daytime rituals, every
              celebration takes shape across our illuminated ceremony hall, VIP
              lounge, and central dining room.
            </p>

            <div className="mt-7 border-t border-white/15 sm:mt-8">
              {SERVED_EVENTS.map((ev) => {
                const isSelected = ev.id === activeEvent.id;
                return (
                  <button
                    key={ev.id}
                    type="button"
                    data-ledger-row
                    aria-pressed={isSelected}
                    onClick={() => setSelectedEventId(ev.id)}
                    className={`focus-dark group flex w-full cursor-pointer items-baseline justify-between gap-3 border-b py-3 text-left transition-[border-color,transform] duration-150 active:scale-[0.99] sm:py-3.5 ${isSelected
                      ? "border-interactive-dark-ink"
                      : "border-white/15 hover:border-interactive-dark-ink/60"
                      }`}
                  >
                    <span
                      className={`font-display text-base font-medium transition-colors min-[390px]:text-lg sm:text-xl ${isSelected
                        ? "text-interactive-dark-ink"
                        : "text-ivory group-hover:text-interactive-dark-ink"
                        }`}
                    >
                      {ev.name}
                    </span>
                    <span className="shrink-0 text-xs font-medium text-stone tabular-nums">
                      {ev.tag}
                    </span>
                  </button>
                );
              })}
            </div>

            <p className="mt-5 text-sm text-stone sm:mt-6">
              Custom timings and floor arrangements tailored for each booking.
            </p>
          </div>

          {/* Right: Balanced true-ratio staggered attractions + Royal Scroll Banner */}
          <div className="lg:col-span-7">
            {/* Mobile (<640px): 2 balanced columns */}
            <div className="flex items-start gap-3 sm:hidden">
              {MOBILE_EVENT_COLUMNS.map((column, colIdx) => (
                <div
                  key={colIdx}
                  className={`flex min-w-0 flex-1 flex-col gap-3 ${colIdx === 1 ? "mt-5" : ""
                    }`}
                >
                  {column.map((item) => (
                    <figure
                      key={item.id}
                      data-event-card
                      style={{ aspectRatio: `${item.width} / ${item.height}` }}
                      className="group relative overflow-hidden rounded-xl border border-white/10 bg-espresso shadow-[0_18px_36px_-16px_rgba(0,0,0,0.8)]"
                    >
                      <Image
                        src={item.src}
                        alt={item.alt}
                        fill
                        quality={75}
                        loading="lazy"
                        sizes="45vw"
                        className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-obsidian/90 via-obsidian/35 to-transparent"
                      />
                      <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 px-2.5 pb-2 pt-5 font-display text-xs font-medium text-ivory drop-shadow-sm">
                        {item.title}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              ))}
            </div>

            {/* Tablet & Desktop (>=640px): 3 balanced true-ratio staggered columns */}
            <div className="hidden items-start gap-4 sm:flex lg:gap-5">
              {DESKTOP_EVENT_COLUMNS.map((column, colIdx) => (
                <div
                  key={colIdx}
                  data-parallax-col
                  className={`flex min-w-0 flex-1 flex-col gap-4 lg:gap-5 ${colIdx === 1 ? "mt-6" : colIdx === 2 ? "mt-10" : ""
                    }`}
                >
                  {column.map((item) => (
                    <figure
                      key={item.id}
                      data-event-card
                      style={{ aspectRatio: `${item.width} / ${item.height}` }}
                      className="group relative overflow-hidden rounded-xl border border-white/10 bg-espresso shadow-[0_20px_44px_-18px_rgba(0,0,0,0.85)]"
                    >
                      <Image
                        src={item.src}
                        alt={item.alt}
                        fill
                        quality={75}
                        loading="lazy"
                        sizes="(max-width: 1024px) 28vw, 240px"
                        className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-obsidian/90 via-obsidian/35 to-transparent"
                      />
                      <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 px-3 pb-2.5 pt-6 font-display text-sm font-medium text-ivory drop-shadow-sm">
                        {item.title}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              ))}
            </div>

            {/* Neutral Scroll Banner unrolling from the right */}
            <div
              data-scroll-wrapper
              className="mt-7 overflow-x-clip py-3 sm:mt-8"
            >
              <div className="relative flex items-stretch">
                {/* Left Rolled Spindle */}
                <div
                  data-scroll-left-roller
                  aria-hidden="true"
                  className="relative z-20 -my-2.5 flex w-4 shrink-0 flex-col items-center justify-between rounded-full bg-gradient-to-r from-[#27181c] via-[#5c484c] to-[#27181c] shadow-[4px_0_14px_-2px_rgba(26,18,20,0.55),0_12px_26px_-6px_rgba(0,0,0,0.9)]"
                >
                  <span className="h-3 w-5 rounded-full bg-gradient-to-b from-[#e5dfd0] to-[#6e5b5f] shadow-sm ring-1 ring-[#1a1214]/50" />
                  <span className="h-3 w-5 rounded-full bg-gradient-to-b from-[#e5dfd0] to-[#6e5b5f] shadow-sm ring-1 ring-[#1a1214]/50" />
                </div>

                {/* Clean Contrasting Parchment Scroll */}
                <div
                  data-scroll-sheet
                  style={{ transformOrigin: "right center" }}
                  className="relative z-10 -mx-1 flex-1 border-y border-[#1a1214]/25 bg-[linear-gradient(90deg,#ddd2bc_0%,#f5efe2_6%,#fbf8f1_16%,#ffffff_50%,#fbf8f1_84%,#f5efe2_94%,#dad0ba_100%)] px-2 py-2 text-[#1a1214] shadow-[inset_0_10px_18px_-12px_rgba(26,18,20,0.28),inset_0_-10px_18px_-12px_rgba(26,18,20,0.28),0_22px_48px_-16px_rgba(0,0,0,0.85)]"
                >
                  <div className="border border-[#1a1214]/15 px-4 py-4 sm:px-6 sm:py-5">
                    <div
                      data-scroll-content
                      className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center sm:gap-6"
                    >
                      <h3 className="font-display text-2xl leading-snug font-normal text-[#1a1214] sm:text-3xl">
                        Get a customised booking for your celebration
                      </h3>

                      <QuoteTriggerButton
                        celebrationType={activeEvent.inquiryValue}
                        source="events-scroll-banner"
                        className="focus-light inline-flex min-h-11 w-full shrink-0 cursor-pointer items-center justify-center gap-2 bg-interactive px-5 py-3 text-sm font-semibold tracking-[0.02em] text-obsidian shadow-sm transition-[background-color,transform] duration-150 hover:bg-interactive-hover active:scale-[0.985] active:bg-[#c8962c] sm:w-auto"
                      >
                        <span>Customise your booking</span>
                        <ArrowUpRight
                          className="h-4 w-4 shrink-0"
                          weight="bold"
                          aria-hidden="true"
                        />
                      </QuoteTriggerButton>
                    </div>
                  </div>
                </div>

                {/* Right Fixed Spindle */}
                <div
                  aria-hidden="true"
                  className="relative z-20 -my-2.5 flex w-4 shrink-0 flex-col items-center justify-between rounded-full bg-gradient-to-r from-[#5c484c] via-[#8d7b7e] to-[#27181c] shadow-[-4px_0_14px_-2px_rgba(26,18,20,0.55),0_12px_26px_-6px_rgba(0,0,0,0.9)]"
                >
                  <span className="h-3 w-5 rounded-full bg-gradient-to-b from-[#e5dfd0] to-[#6e5b5f] shadow-sm ring-1 ring-[#1a1214]/50" />
                  <span className="h-3 w-5 rounded-full bg-gradient-to-b from-[#e5dfd0] to-[#6e5b5f] shadow-sm ring-1 ring-[#1a1214]/50" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
