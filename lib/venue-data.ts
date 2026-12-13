export function getSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return explicit.replace(/\/+$/, "");

  const vercelProd = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercelProd) {
    return `https://${vercelProd.replace(/^https?:\/\//, "").replace(/\/+$/, "")}`;
  }

  return "https://therajmahaal.vercel.app";
}

export const SEO_IMAGE_PATHS = [
  "/images/og-cover.webp",
  "/images/exterior/hero-facade-illuminated.webp",
  "/images/exterior/floral-entrance-facade.webp",
  "/images/first-floor/floral-stage-sofa.webp",
  "/images/first-floor/mandap-hall-wide.webp",
  "/images/ground-floor/buffet-counters.webp",
] as const;

export const FAQ_SCHEMA_ITEMS = [
  {
    question: "How do the two air-conditioned floors work during a celebration?",
    answer:
      "The First Floor serves as the Ceremony Hall with an illuminated fixed stage, mirrored four-pillar mandap, cream leather VIP lounge, gold mosaic mocktail bar, snacks counter, and an attached AC family prep suite. The Ground Floor serves as the Dining Hall with built-in marble buffet counters, dressed banquet roundtables and chairs, full central air conditioning, and a rear kitchen with direct side catering access.",
  },
  {
    question:
      "Can we reserve just one floor, or do we need to book the whole palace?",
    answer:
      "Families can reserve the Ground Floor, the First Floor, or both floors together depending on the date and expected gathering size. During peak wedding seasons, reserving both floors may be required.",
  },
  {
    question: "What guest capacity and full-day booking hours are included?",
    answer:
      "The Raj Mahaal comfortably accommodates 400 to 450 guests and expands up to roughly 500 guests across both floors. Full-day bookings run continuously for 19 hours from 7:00 AM to 2:00 AM, with dressed dining roundtables, covered chairs, crystal chandeliers, and stage backlighting included.",
  },
  {
    question:
      "May families bring external caterers or custom floral decorators?",
    answer:
      "Yes. External caterers are welcome and operate from the rear kitchen with a dedicated service entrance, gas ovens, and live clay tandoor facilities. Families may choose optional in-house floral styling or bring their own decorator.",
  },
  {
    question:
      "What backup power, sound, and guest parking arrangements exist?",
    answer:
      "The venue offers 100% central air conditioning backed by a silent on-site generator, security-assisted arranged parking at Sulekhar More (~5 minutes from Sodepur Railway Station), and a built-in venue music system.",
  },
  {
    question:
      "How is venue pricing quoted, and when can we tour both floors?",
    answer:
      "Rental rates are custom-quoted at our booking desk based on season, event date, and floor selection. Families are welcome to tour both floors daily from 10:00 AM to 8:00 PM.",
  },
] as const;

export const VENUE_INFO = {
  officialName: "THE RAJ MAHAAL",
  exteriorSignageName: "The Rajmahaal Banquet",
  tagline:
    "Dual-floor central AC banquet hall — 7:00 AM to 2:00 AM full-day bookings at Sulekhar More, Sodepur.",
  category: "Dual-Floor Fully AC Banquet Palace",
  address: {
    street: "Sulekhar More, Natagarh",
    locality: "Sodepur",
    city: "Kolkata",
    region: "West Bengal",
    country: "India",
    full: "Sulekhar More, Natagarh, Sodepur, Kolkata, West Bengal",
    transitHint: "~5 mins from Sodepur Station · Easy BT Road access",
    mapsUrl: "https://maps.app.goo.gl/CUMoYw1RFE1NZrDm7",
  },
  contact: {
    primaryPhoneDisplay: "+91 9331027787",
    primaryPhoneHref: "tel:+919331027787",
    primaryWhatsappDigits: "919331027787",
    secondaryPhoneDisplay: "+91 6290338181",
    secondaryPhoneHref: "tel:+916290338181",
    instagramHandle: "@therajmahaal",
    instagramUrl: "https://www.instagram.com/therajmahaal/",
    facebookUrl: "https://www.facebook.com/therajmahaal",
  },
  hours: {
    bookingWindow: "7:00 AM – 2:00 AM",
    bookingDuration: "19-hour full-day window",
    inspectionWindow: "Daily, 10:00 AM – 8:00 PM",
  },
  capacity: {
    comfortable: "400–450 comfortable",
    maximum: "~500 max across both floors",
    capacityNote: "Varies with seating layout, stage setup & decor.",
  },
  floorBookingPolicy:
    "Ground Floor, First Floor, or Both Floors available (both may be required in peak season).",
  pricingPolicy:
    "Custom-quoted by season, date, and floor selection at our booking desk.",
} as const;

export interface HighlightChapter {
  id: string;
  indexLabel: string;
  floorTag: string;
  title: string;
  specLine: string;
  photoSrc: string;
  photoAlt: string;
}

export const HIGHLIGHT_CHAPTERS: HighlightChapter[] = [
  {
    id: "mandap-canopy",
    indexLabel: "01 / 05",
    floorTag: "First floor",
    title: "4-Pillar Mirrored Mandap",
    specLine: "Mirrored dome canopy facing crystal-lit VIP sofa seating.",
    photoSrc: "/images/first-floor/mandap-hall-wide.webp",
    photoAlt:
      "Wide view of the first-floor ceremony hall showing the 4-pillar mirrored mandap canopy and VIP lounge",
  },
  {
    id: "mocktail-bar",
    indexLabel: "02 / 05",
    floorTag: "First floor",
    title: "Gold-Mosaic Mocktail Bar",
    specLine: "Built-in scalloped bar paired with upstairs snacks counter.",
    photoSrc: "/images/first-floor/mocktail-counter.webp",
    photoAlt:
      "Built-in gold-mosaic mocktail counter framed by white and gold scalloped arches",
  },
  {
    id: "ground-dining",
    indexLabel: "03 / 05",
    floorTag: "Ground floor",
    title: "Separated Banquet Dining",
    specLine: "Marble buffet line, dressed roundtables & rear clay-tandoor kitchen.",
    photoSrc: "/images/ground-floor/buffet-counters.webp",
    photoAlt:
      "Ground-floor dining hall featuring marble-and-gold buffet counters, mirrored arches, and staircase",
  },
  {
    id: "vip-lounge",
    indexLabel: "04 / 05",
    floorTag: "First floor",
    title: "VIP Lounge & Chandeliers",
    specLine: "Cream leather seating under crystal chandeliers with private AC prep room.",
    photoSrc: "/images/first-floor/lounge-corridor.webp",
    photoAlt:
      "Cream leather VIP sofa seating corridor aligned opposite the mocktail counter beneath crystal chandeliers",
  },
  {
    id: "selfie-lounge",
    indexLabel: "05 / 05",
    floorTag: "First floor",
    title: "“Beautiful Moments” Booth",
    specLine: "Signature heart floral photo wall inside the central AC ceremony hall.",
    photoSrc: "/images/first-floor/selfie-booth.webp",
    photoAlt:
      "Heart-shaped floral Beautiful Moments photo booth mounted on a gold mosaic wall",
  },
];

export type FloorId = "first-floor" | "ground-floor";

export interface FloorPhoto {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

export interface FloorSpec {
  id: FloorId;
  tabLabel: string;
  shortTag: string;
  title: string;
  summary: string;
  highlights: string[];
  operationalNote: string;
  photos: [FloorPhoto, FloorPhoto, FloorPhoto];
}

export const FLOORS: Record<FloorId, FloorSpec> = {
  "first-floor": {
    id: "first-floor",
    tabLabel: "First floor: Ceremony",
    shortTag: "Upper level",
    title: "Ceremony Stage, Mandap & VIP Lounge",
    summary: "Dedicated upstairs rituals and hospitality away from buffet traffic.",
    highlights: [
      "Fixed illuminated stage (floral backdrop customized per event)",
      "4-pillar mirrored mandap dome",
      "Cream leather VIP sofa lounge & crystal chandeliers",
      "Built-in gold-mosaic mocktail bar & snacks counter",
      "Private AC guest / bridal prep room with attached washroom",
      "“Beautiful Moments” floral heart photo booth",
    ],
    operationalNote:
      "Accessed via wide glass-balustrade staircase; snacks counter connects to the ground-floor kitchen.",
    photos: [
      {
        src: "/images/first-floor/floral-stage-sofa.webp",
        alt: "Illuminated fixed glass stage on the first floor dressed with golden arches and floral drapes",
        caption: "Fixed stage (custom floral styling)",
        width: 1920,
        height: 1081,
      },
      {
        src: "/images/first-floor/mandap-canopy.webp",
        alt: "Four-pillar mirrored mandap canopy on the first floor",
        caption: "4-pillar mirrored mandap",
        width: 1600,
        height: 1200,
      },
      {
        src: "/images/first-floor/vip-sofa-seating.webp",
        alt: "Cream leather VIP sofas with marble tables beneath crystal lighting",
        caption: "VIP sofa lounge",
        width: 1600,
        height: 1200,
      },
    ],
  },
  "ground-floor": {
    id: "ground-floor",
    tabLabel: "Ground floor: Dining",
    shortTag: "Entry level",
    title: "Seated Dining, Buffet Line & Rear Kitchen",
    summary: "Air-conditioned dining and catering operations on the street level.",
    highlights: [
      "Dressed banquet roundtables & chairs included in full bookings",
      "Built-in marble & gold buffet counters",
      "Mirrored wall arches under full central AC",
      "Rear kitchen with gas ovens, live clay tandoor & ventilation",
      "Private rear / side passage access for catering teams",
      "External caterers welcome",
    ],
    operationalNote:
      "Kitchen links operationally with the upstairs snacks counter for smooth multi-floor service.",
    photos: [
      {
        src: "/images/ground-floor/buffet-counters.webp",
        alt: "Ground-floor dining hall featuring marble-and-gold buffet counters and mirrored arches",
        caption: "Built-in buffet & dining hall",
        width: 1800,
        height: 1350,
      },
      {
        src: "/images/ground-floor/dining-tables-detail.webp",
        alt: "Dressed round banquet tables and covered chairs on the ground floor",
        caption: "Dressed roundtables included",
        width: 1600,
        height: 901,
      },
      {
        src: "/images/ground-floor/glass-staircase.webp",
        alt: "Glass-balustrade black granite staircase linking ground and first floors",
        caption: "Wide glass staircase link",
        width: 1200,
        height: 1600,
      },
    ],
  },
};

export interface CelebrationItem {
  id: string;
  name: string;
  spec: string;
  photoSrc: string;
  photoAlt: string;
  photoCaption: string;
}

export const CELEBRATIONS: CelebrationItem[] = [
  {
    id: "wedding",
    name: "Royal Weddings",
    spec: "7:00 AM – 2:00 AM window · 4-pillar mirrored mandap · AC prep room",
    photoSrc: "/images/first-floor/mandap-canopy.webp",
    photoAlt: "Four-pillar mirrored mandap canopy on the first floor",
    photoCaption: "Upstairs ceremony hall & 4-pillar mirrored mandap",
  },
  {
    id: "reception",
    name: "Grand Receptions",
    spec: "400–450 comfortable (~500 max) · Fixed lit stage · Downstairs buffet",
    photoSrc: "/images/first-floor/floral-stage-sofa.webp",
    photoAlt: "Illuminated stage with circular gold arches, floral drapes, and royal sofa",
    photoCaption: "Illuminated stage with custom floral styling",
  },
  {
    id: "engagement",
    name: "Engagements & Roka",
    spec: "VIP sofa lounge · Gold-mosaic mocktail bar · “Beautiful Moments” booth",
    photoSrc: "/images/first-floor/vip-sofa-seating.webp",
    photoAlt: "Cream leather VIP sofas with marble tables and circular mirrors",
    photoCaption: "Cream leather VIP sofa seating",
  },
  {
    id: "annaprasan",
    name: "Rice Ceremony (Annaprasan)",
    spec: "100% Central AC daytime comfort · Private family prep room · Full dining",
    photoSrc: "/images/ground-floor/dining-tables-detail.webp",
    photoAlt: "Dressed round banquet tables and chairs in the ground-floor AC dining hall",
    photoCaption: "Ground-floor dressed banquet tables",
  },
  {
    id: "birthday",
    name: "Birthdays & Anniversaries",
    spec: "Built-in mocktail & snacks counters · Optional floral decor & music system",
    photoSrc: "/images/first-floor/mocktail-counter.webp",
    photoAlt: "Gold-mosaic scalloped-arch mocktail bar on the first floor",
    photoCaption: "Built-in mocktail service bar",
  },
  {
    id: "upanayan",
    name: "Upanayan & Sacred Rituals",
    spec: "Dedicated rear kitchen passage · External caterers welcome",
    photoSrc: "/images/first-floor/ganesha-alcove.webp",
    photoAlt: "Glass-encased Lord Ganesha centerpiece at the upper-floor landing",
    photoCaption: "Ganesha welcome alcove upstairs",
  },
  {
    id: "corporate",
    name: "Corporate Events & Seminars",
    spec: "Silent generator backup · Lit presentation stage · Separate dining floor",
    photoSrc: "/images/ground-floor/buffet-counters.webp",
    photoAlt: "Ground-floor buffet counters and dining hall",
    photoCaption: "Ground-floor dining & refreshment expanse",
  },
];

export const INFRASTRUCTURE_PILLARS = [
  "100% Central AC",
  "Silent Generator Backup",
  "Arranged Parking with Security",
  "Optional In-House Floral Decor",
  "Venue Music System Included",
  "External Caterers Welcome",
] as const;

export type GalleryCategory =
  | "Best captures"
  | "Live events"
  | "Exterior"
  | "First floor"
  | "Ground floor & dining"
  | "Decor details";

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  "Best captures",
  "Live events",
  "Exterior",
  "First floor",
  "Ground floor & dining",
  "Decor details",
];

export interface GalleryPhoto {
  id: string;
  category: Exclude<GalleryCategory, "Best captures">;
  src: string;
  width: number;
  height: number;
  title: string;
  caption: string;
  alt: string;
  featured?: boolean;
}

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: "ext-wide",
    category: "Exterior",
    src: "/images/exterior/floral-entrance-facade.webp",
    width: 1800,
    height: 1350,
    title: "Floral Entrance & Glass Facade",
    caption: "Reception entrance arches & glass upper floor",
    alt: "Evening exterior of The Rajmahaal Banquet dressed with floral arch pillars, red marquee signage, and illuminated upper glass hall",
    featured: true,
  },
  {
    id: "evt-wedding-mandap",
    category: "Live events",
    src: "/images/events/bengali-wedding-mandap-ritual.webp",
    width: 2160,
    height: 3840,
    title: "Shubha Drishti & Mala Badal",
    caption: "Evening wedding rituals beneath marigold hangings",
    alt: "Bride and groom performing Bengali wedding rituals inside the floral mandap at The Rajmahaal Banquet",
    featured: true,
  },
  {
    id: "ff-stage",
    category: "First floor",
    src: "/images/first-floor/floral-stage-sofa.webp",
    width: 1920,
    height: 1081,
    title: "Fixed Illuminated Stage",
    caption: "Permanent stage with customizable floral styling",
    alt: "First-floor illuminated stage framed by concentric circular gold arches, floral arrangements, and carved royal sofa",
    featured: true,
  },
  {
    id: "evt-stage-group",
    category: "Live events",
    src: "/images/events/stage-celebration-group.webp",
    width: 1600,
    height: 1200,
    title: "Stage Celebrations & Gatherings",
    caption: "Warm family moments framed on our main stage",
    alt: "Guests gathered joyfully on the decorated floral stage during a family milestone celebration",
    featured: true,
  },
  {
    id: "ff-upper-panorama",
    category: "First floor",
    src: "/images/first-floor/upper-hall-panorama.webp",
    width: 1800,
    height: 1012,
    title: "Ceremonial Hall Panorama",
    caption: "Wide view across the chandelier-lit upper floor",
    alt: "Wide panorama of the centrally air-conditioned first-floor ceremony hall with chandelier ceiling and mirrored pillars",
    featured: true,
  },
  {
    id: "evt-mocktail",
    category: "Live events",
    src: "/images/events/live-mocktail-service.webp",
    width: 1800,
    height: 1012,
    title: "Live Mocktail Bar Service",
    caption: "Guests greeted at the mosaic bar during reception hours",
    alt: "Hospitality team serving welcome drinks from the gold mosaic mocktail counter during an evening event",
    featured: true,
  },
  {
    id: "ff-mandap",
    category: "First floor",
    src: "/images/first-floor/mandap-hall-wide.webp",
    width: 1800,
    height: 1350,
    title: "4-Pillar Mirrored Mandap",
    caption: "Mirrored canopy facing VIP sofa lounge",
    alt: "Wide view of the first-floor ceremony hall featuring the 4-pillar mirrored mandap canopy and VIP sofa lounge",
    featured: true,
  },
  {
    id: "ff-lounge",
    category: "First floor",
    src: "/images/first-floor/lounge-corridor.webp",
    width: 1200,
    height: 1600,
    title: "VIP Lounge & Chandeliers",
    caption: "Cream leather sofa rows beside mocktail bar",
    alt: "Cream leather VIP sofa seating corridor aligned opposite the mocktail counter beneath crystal chandeliers",
    featured: true,
  },
  {
    id: "ff-prep-suite",
    category: "First floor",
    src: "/images/first-floor/guest-prep-suite.webp",
    width: 1200,
    height: 1600,
    title: "Bridal & Family Dressing Suite",
    caption: "Private air-conditioned preparation room upstairs",
    alt: "Private air-conditioned bridal and family dressing room with vanity mirror and seating",
    featured: true,
  },
  {
    id: "ff-ganesha",
    category: "Decor details",
    src: "/images/first-floor/ganesha-alcove.webp",
    width: 901,
    height: 1600,
    title: "Ganesha Welcome Alcove",
    caption: "Glass-encased idol at upper landing",
    alt: "Lord Ganesha sculpture encased in clear glass beside the upper-floor staircase landing",
    featured: true,
  },
  {
    id: "ff-mocktail",
    category: "Decor details",
    src: "/images/first-floor/mocktail-counter.webp",
    width: 1600,
    height: 1200,
    title: "Gold-Mosaic Mocktail Bar",
    caption: "Scalloped arches & glass shelving upstairs",
    alt: "First-floor built-in mocktail counter clad in gold mosaic tiles with white and gold scalloped arch framing",
    featured: true,
  },
  {
    id: "evt-dining-live",
    category: "Live events",
    src: "/images/events/live-banquet-dining.webp",
    width: 1800,
    height: 1350,
    title: "Full-House Banquet Dining",
    caption: "Sit-down dining & buffet flow in motion downstairs",
    alt: "Guests seated together across dressed banquet tables in the ground-floor dining hall during an active feast",
    featured: true,
  },
  {
    id: "gf-staircase",
    category: "Ground floor & dining",
    src: "/images/ground-floor/glass-staircase.webp",
    width: 1200,
    height: 1600,
    title: "Glass-Balustrade Staircase",
    caption: "Granite stairs connecting both AC floors",
    alt: "Black granite staircase enclosed by full-height glass panels connecting the ground and first floors",
    featured: true,
  },
  {
    id: "gf-buffet",
    category: "Ground floor & dining",
    src: "/images/ground-floor/buffet-counters.webp",
    width: 1800,
    height: 1350,
    title: "Built-In Buffet Counters",
    caption: "Marble & gold serving expanse downstairs",
    alt: "Built-in gold and marble buffet counters on the ground floor beneath crystal chandeliers and mirrored wall arches",
    featured: true,
  },
  {
    id: "gf-lotus",
    category: "Decor details",
    src: "/images/ground-floor/lotus-arches-wall.webp",
    width: 1600,
    height: 1200,
    title: "Sculpted Lotus Relief",
    caption: "Concentric gold-mirror arches downstairs",
    alt: "Sculpted lotus relief panel framed between twin concentric gold-mirror wall arches",
    featured: true,
  },
  {
    id: "ext-sign",
    category: "Exterior",
    src: "/images/exterior/hero-facade-illuminated.webp",
    width: 1024,
    height: 641,
    title: "Illuminated Shola & Lighting Facade",
    caption: "Festive lighting & wedding entrance marquee",
    alt: "Illuminated evening facade of The Rajmahaal Banquet featuring shola entrance arches, red and gold marquee, and lit upper hall",
    featured: true,
  },
  {
    id: "gf-tables",
    category: "Ground floor & dining",
    src: "/images/ground-floor/dining-tables-detail.webp",
    width: 1600,
    height: 901,
    title: "Table Seating Arrangement",
    caption: "Flexible roundtables beneath AC vents",
    alt: "Close-up of dressed round banquet tables and white covered chairs on the ground floor",
    featured: true,
  },
  {
    id: "gf-dining-portrait",
    category: "Ground floor & dining",
    src: "/images/ground-floor/dining-roundtables.webp",
    width: 901,
    height: 1600,
    title: "Dressed Banquet Dining",
    caption: "Roundtables & chairs included in bookings",
    alt: "Dressed banquet roundtables and covered chairs arranged on the ground floor with buffet service visible behind",
  },
  {
    id: "ff-selfie",
    category: "Decor details",
    src: "/images/first-floor/selfie-booth.webp",
    width: 1200,
    height: 1600,
    title: "“Beautiful Moments” Booth",
    caption: "Floral heart selfie wall upstairs",
    alt: "Heart-shaped crimson and floral Beautiful Moments photo booth mounted on a shimmering gold mosaic wall",
  },
  {
    id: "ff-snacks",
    category: "First floor",
    src: "/images/first-floor/snacks-counter.webp",
    width: 1600,
    height: 1200,
    title: "Snacks Service Counter",
    caption: "Direct pass-through to ground-floor kitchen",
    alt: "First-floor snacks service counter window with gold-striped mirrored surround and adjacent vanity",
  },
  {
    id: "ff-vanity",
    category: "Decor details",
    src: "/images/first-floor/marble-vanity.webp",
    width: 1200,
    height: 1600,
    title: "Guest Washroom Vanity",
    caption: "Gold-framed mirrors & dual basins",
    alt: "Dual ceramic washbasins with ornate gold-framed mirrors in the air-conditioned first-floor washroom",
  },
];
