import type { Metadata, Viewport } from "next";
import { Bodoni_Moda, Figtree, Tiro_Bangla } from "next/font/google";
import { getSiteUrl } from "@/lib/venue-data";
import "./globals.css";

const bodoniModa = Bodoni_Moda({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-bodoni",
  display: "swap",
});

const figtree = Figtree({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-figtree",
  display: "swap",
});

const tiroBangla = Tiro_Bangla({
  subsets: ["bengali"],
  weight: ["400"],
  variable: "--font-bangla",
  display: "swap",
});

const SITE_URL = getSiteUrl();

export const viewport: Viewport = {
  width: undefined,
  initialScale: undefined,
  themeColor: "#120c0e",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title:
    "THE RAJ MAHAAL | Dual-Floor AC Banquet Hall in Sodepur, Kolkata",
  description:
    "Luxury dual-floor fully air-conditioned banquet palace at Sulekhar More, Natagarh, Sodepur (~5 mins from Sodepur Station & BT Road). Comfortable for 400–450 guests (up to ~500 max) with 7:00 AM – 2:00 AM full-day booking access.",
  keywords: [
    "The Raj Mahaal",
    "The Rajmahaal Banquet",
    "Banquet Hall in Sodepur",
    "AC Banquet Hall Sodepur Kolkata",
    "Marriage Hall in Sodepur",
    "Natagarh Banquet Hall",
    "Wedding Venue Sodepur BT Road",
    "Reception Hall Sodepur",
    "Annaprasan Hall Sodepur",
  ],
  category: "Wedding & Event Venue",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon/favicon.ico", sizes: "any" },
      { url: "/favicon/favicon-96x96.png", sizes: "96x96", type: "image/png" },
      { url: "/favicon/favicon.svg", type: "image/svg+xml" },
    ],
    apple: "/favicon/apple-touch-icon.png",
  },
  manifest: "/favicon/site.webmanifest",
  openGraph: {
    title: "THE RAJ MAHAAL | Dual-Floor AC Banquet Palace, Sodepur",
    description:
      "Upstairs ceremony stage, 4-pillar mirrored mandap, VIP sofa lounge & mocktail counter; downstairs buffet dining & rear kitchen. Daily inspections 10:00 AM – 8:00 PM.",
    url: "/",
    siteName: "THE RAJ MAHAAL",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/images/og-cover.webp",
        width: 1200,
        height: 630,
        alt: "Illuminated stage and floral styling inside The Raj Mahaal, Sodepur",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "THE RAJ MAHAAL | Dual-Floor AC Banquet Palace, Sodepur",
    description:
      "Premium dual-floor air-conditioned banquet palace at Sulekhar More, Natagarh, Sodepur.",
    images: ["/images/og-cover.webp"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bodoniModa.variable} ${figtree.variable} ${tiroBangla.variable}`}
    >
      <head>
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1.0, minimum-scale=1.0, shrink-to-fit=no"
        />
      </head>
      <body className="min-h-dvh bg-obsidian text-ivory antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-sm focus:bg-burgundy focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-gold-light"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
