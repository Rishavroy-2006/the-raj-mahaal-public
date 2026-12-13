import React from "react";
import dynamic from "next/dynamic";
import { VENUE_INFO } from "@/lib/venue-data";
import { InquiryProvider } from "@/components/inquiry/InquiryContext";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { HeroSection } from "@/components/sections/HeroSection";
import { RealPhotoGallery } from "@/components/sections/RealPhotoGallery";
import { EventsShowcaseSection } from "@/components/sections/EventsShowcaseSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { LazyInquiryDrawer } from "@/components/inquiry/LazyInquiryDrawer";

const AboutSection = dynamic(
  () => import("@/components/sections/AboutSection").then((mod) => mod.AboutSection),
  { ssr: true }
);

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://therajmahaal.com";

export default function HomePage() {
  const eventVenueJsonLd = {
    "@context": "https://schema.org",
    "@type": "EventVenue",
    name: VENUE_INFO.officialName,
    alternateName: VENUE_INFO.exteriorSignageName,
    description:
      "Dual-floor fully air-conditioned banquet palace at Sulekhar More, Natagarh, Sodepur, Kolkata. Comfortable capacity for 400–450 guests (up to ~500 across both floors).",
    url: SITE_URL,
    telephone: ["+91-9331027787", "+91-6290338181"],
    maximumAttendeeCapacity: 500,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Sulekhar More, Natagarh",
      addressLocality: "Sodepur",
      addressRegion: "West Bengal",
      addressCountry: "IN",
    },
    hasMap: VENUE_INFO.address.mapsUrl,
    sameAs: [
      VENUE_INFO.contact.instagramUrl,
      VENUE_INFO.contact.facebookUrl,
    ],
    image: [
      `${SITE_URL}/images/og-cover.webp`,
      `${SITE_URL}/images/exterior/floral-entrance-facade.webp`,
      `${SITE_URL}/images/exterior/hero-facade-illuminated.webp`,
    ],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "10:00",
        closes: "20:00",
      },
    ],
  };

  return (
    <InquiryProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(eventVenueJsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <div id="page-shell">
        <SiteHeader />
        <main id="main-content">
          <HeroSection />
          <AboutSection />
          <EventsShowcaseSection />
          <RealPhotoGallery />
          <FaqSection />
          <ContactSection />
        </main>
        <SiteFooter />
      </div>

      <LazyInquiryDrawer />
    </InquiryProvider>
  );
}
