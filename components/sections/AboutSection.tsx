"use client";

import React, { useRef } from "react";
import Image from "next/image";
import {
  AlponaDivider,
  AlponaMandala,
  KalkaCorner,
} from "@/components/ui/BengaliMotifs";
import { ensureGsapPlugins, gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

const ABOUT_STATS = [
  {
    value: "400–450",
    label: "COMFORTABLE GUESTS",
  },
  {
    value: "~500",
    label: "MAX CAPACITY",
  },
  {
    value: "19 HRS",
    label: "7 AM – 2 AM BOOKING WINDOW",
  },
] as const;

export function AboutSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      ensureGsapPlugins();
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const targets = gsap.utils.toArray<HTMLElement>(
          "[data-about-reveal]",
          sectionRef.current
        );
        if (targets.length === 0) return;

        const colorPhoto = sectionRef.current?.querySelector<HTMLElement>(
          "[data-about-color-photo]"
        );

        gsap.fromTo(
          targets,
          { opacity: 0.08, y: 40 },
          {
            opacity: 1,
            y: 0,
            stagger: 0.14,
            ease: "power2.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 88%",
              end: "top 34%",
              scrub: 1,
              invalidateOnRefresh: true,
            },
          }
        );

        if (colorPhoto) {
          gsap.fromTo(
            colorPhoto,
            { filter: "grayscale(100%) contrast(1.06)" },
            {
              filter: "grayscale(0%) contrast(1.02)",
              ease: "power1.inOut",
              scrollTrigger: {
                trigger: colorPhoto,
                start: "top 75%",
                end: "center 42%",
                scrub: 1.2,
                invalidateOnRefresh: true,
              },
            }
          );
        }
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        const colorPhoto = sectionRef.current?.querySelector<HTMLElement>(
          "[data-about-color-photo]"
        );
        if (colorPhoto) {
          gsap.set(colorPhoto, { filter: "grayscale(0%)" });
        }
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
      id="about"
      aria-labelledby="about-heading"
      className="relative scroll-mt-24 overflow-hidden bg-[#fbf8f1] pt-24 pb-16 text-[#1a1214] sm:py-24"
    >
      {/* Subtle Bengali Alpona Courtyard Mandala Watermark */}
      <AlponaMandala className="pointer-events-none absolute top-1/2 -right-24 h-[380px] w-[380px] -translate-y-1/2 text-[#1a1214] opacity-[0.055] sm:-right-16 sm:h-[460px] sm:w-[460px]" />
      <div className="relative z-10 mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-14 px-4 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-14">
        {/* Left Column: Kora Silk Exhibition Plate with Kalka Filigree Corners */}
        <div
          data-about-reveal
          data-gsap-animate
          className="flex justify-center lg:justify-start"
        >
          <div className="relative flex w-full max-w-[500px] flex-col border border-[#1a1214]/15 bg-[#f3ecdd] p-5 pb-9 shadow-[0_24px_60px_-28px_rgba(18,12,14,0.28)] sm:p-7 sm:pb-10 lg:w-[500px]">
            {/* Kalka Paisley Filigree Corners */}
            <div className="absolute top-2 left-2 sm:top-2.5 sm:left-2.5">
              <KalkaCorner position="tl" className="text-[#1a1214]/45" />
            </div>
            <div className="absolute top-2 right-2 sm:top-2.5 sm:right-2.5">
              <KalkaCorner position="tr" className="text-[#1a1214]/45" />
            </div>
            <div className="absolute bottom-2 left-2 sm:bottom-2.5 sm:left-2.5">
              <KalkaCorner position="bl" className="text-[#1a1214]/45" />
            </div>
            <div className="absolute right-2 bottom-2 sm:right-2.5 sm:bottom-2.5">
              <KalkaCorner position="br" className="text-[#1a1214]/45" />
            </div>

            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#e5dfd0]">
              <Image
                src="/images/events/bengali-wedding-mandap-square.webp"
                alt="Bengali wedding rituals performed inside the red floral mandap canopy at The Raj Mahaal Banquet"
                fill
                loading="lazy"
                quality={85}
                sizes="(max-width: 1024px) 92vw, 444px"
                data-about-color-photo
                style={{
                  filter: "grayscale(100%) contrast(1.06)",
                  willChange: "filter",
                }}
                className="object-cover object-center"
              />
            </div>

            {/* Printed Two-Level Exhibition Legend inside Matte Margin */}
            <dl className="mt-5 grid grid-cols-1 gap-3.5 sm:mt-6 sm:grid-cols-2 sm:gap-6">
              <div>
                <dt className="font-display text-sm font-semibold tracking-tight text-[#1a1214]">
                  First Floor
                </dt>
                <dd className="mt-1 text-xs leading-relaxed text-[#3b2d30]">
                  Illuminated stage, 4-pillar mandap, mocktail bar &amp; AC prep room
                </dd>
              </div>
              <div>
                <dt className="font-display text-sm font-semibold tracking-tight text-[#1a1214]">
                  Ground Floor
                </dt>
                <dd className="mt-1 text-xs leading-relaxed text-[#3b2d30]">
                  Marble buffet, roundtables &amp; clay-tandoor rear kitchen
                </dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Right Column: Sholapith Kora Silk Typography + Neutral Stats + Alpona Border */}
        <div
          data-about-reveal
          data-gsap-animate
          className="max-w-xl"
        >
          <h2
            id="about-heading"
            className="font-display text-balance text-3xl leading-[1.1] font-medium tracking-tight text-[#1a1214] sm:text-5xl"
          >
            Built for unhurried celebrations across two separated floors
          </h2>

          <p className="mt-5 text-base leading-relaxed text-pretty text-[#3b2d30] sm:mt-6 sm:text-lg">
            Located minutes from Sodepur Station on Sulekhar More, Natagarh, The
            Raj Mahaal separates upstairs rituals and VIP lounge hospitality from
            street-level dining and a rear culinary wing. With silent generator
            backup, included roundtables, and full-day bookings from 7:00 AM to
            2:00 AM, families host major gatherings without cross-traffic.
          </p>

          <dl className="mt-8 grid grid-cols-1 gap-5 min-[360px]:grid-cols-3 min-[360px]:gap-3 sm:mt-10 sm:gap-6">
            {ABOUT_STATS.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col items-center gap-1.5 text-center"
              >
                <dt className="order-2 max-w-[16ch] text-xs font-semibold tracking-[0.04em] text-[#5c484c] uppercase sm:tracking-[0.08em]">
                  {stat.label}
                </dt>
                <dd className="order-1 font-display whitespace-nowrap text-2xl leading-none font-medium text-[#1a1214] tabular-nums min-[430px]:text-3xl sm:text-4xl">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>

          <AlponaDivider
            className="mt-8 sm:mt-10"
            accentClassName="text-[#1a1214]/45"
            lineClassName="bg-[#1a1214]/15"
          />
        </div>
      </div>
    </section>
  );
}
