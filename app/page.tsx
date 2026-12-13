import React from "react";
import dynamic from "next/dynamic";
import {
  FAQ_SCHEMA_ITEMS,
  getSiteUrl,
  SEO_IMAGE_PATHS,
  VENUE_INFO,
} from "@/lib/venue-data";
import { InquiryProvider } from "@/components/inquiry/InquiryContext";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { HeroSection } from "@/components/sections/HeroSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { LazyInquiryDrawer } from "@/components/inquiry/LazyInquiryDrawer";

const AboutSection = dynamic(
  () => import("@/components/sections/AboutSection").then((mod) => mod.AboutSection),
  { ssr: true }
);

const EventsShowcaseSection = dynamic(
  () =>
    import("@/components/sections/EventsShowcaseSection").then(
      (mod) => mod.EventsShowcaseSection
    ),
  { ssr: true }
);

const RealPhotoGallery = dynamic(
  () =>
    import("@/components/sections/RealPhotoGallery").then(
      (mod) => mod.RealPhotoGallery
    ),
  { ssr: true }
);

const ContactSection = dynamic(
  () =>
    import("@/components/sections/ContactSection").then(
      (mod) => mod.ContactSection
    ),
  { ssr: true }
);

const SITE_URL = getSiteUrl();

export default function HomePage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: VENUE_INFO.officialName,
        alternateName: VENUE_INFO.exteriorSignageName,
        url: SITE_URL,
        inLanguage: "en-IN",
      },
      {
        "@type": "EventVenue",
        "@id": `${SITE_URL}/#venue`,
        name: VENUE_INFO.officialName,
        alternateName: VENUE_INFO.exteriorSignageName,
        description:
          "Dual-floor fully air-conditioned banquet palace at Sulekhar More, Natagarh, Sodepur, Kolkata. Comfortable capacity for 400–450 guests (up to ~500 across both floors) with 7:00 AM – 2:00 AM full-day booking window.",
        url: SITE_URL,
        telephone: ["+91-9331027787", "+91-6290338181"],
        maximumAttendeeCapacity: 500,
        smokingAllowed: false,
        address: {
          "@type": "PostalAddress",
          streetAddress: "Sulekhar More, Natagarh",
          addressLocality: "Sodepur",
          addressRegion: "West Bengal",
          addressCountry: "IN",
        },
        areaServed: [
          "Sodepur",
          "Natagarh",
          "Panihati",
          "Agarpara",
          "Belghoria",
          "Barrackpore",
          "North Kolkata",
        ],
        contactPoint: {
          "@type": "ContactPoint",
          telephone: "+91-9331027787",
          contactType: "reservations",
          areaServed: "IN",
          availableLanguage: ["English", "Bengali", "Hindi"],
        },
        amenityFeature: [
          {
            "@type": "LocationFeatureSpecification",
            name: "100% Central Air Conditioning",
            value: true,
          },
          {
            "@type": "LocationFeatureSpecification",
            name: "Silent Generator Power Backup",
            value: true,
          },
          {
            "@type": "LocationFeatureSpecification",
            name: "4-Pillar Mirrored Mandap Dome",
            value: true,
          },
          {
            "@type": "LocationFeatureSpecification",
            name: "Gold-Mosaic Mocktail Bar & Snacks Counter",
            value: true,
          },
          {
            "@type": "LocationFeatureSpecification",
            name: "Rear Kitchen with Gas Ovens & Clay Tandoor",
            value: true,
          },
          {
            "@type": "LocationFeatureSpecification",
            name: "Private AC Bridal Prep Suite",
            value: true,
          },
          {
            "@type": "LocationFeatureSpecification",
            name: "Arranged Parking with Security",
            value: true,
          },
        ],
        hasMap: VENUE_INFO.address.mapsUrl,
        sameAs: [
          VENUE_INFO.contact.instagramUrl,
          VENUE_INFO.contact.facebookUrl,
        ],
        image: SEO_IMAGE_PATHS.map((p) => `${SITE_URL}${p}`),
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
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/#faq`,
        mainEntity: FAQ_SCHEMA_ITEMS.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
    ],
  };

  return (
    <InquiryProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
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
