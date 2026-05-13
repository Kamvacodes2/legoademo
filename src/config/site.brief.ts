import type { SiteBrief } from "./site.brief.types";

export type { ServiceImageKey, SiteBrief } from "./site.brief.types";

export const siteBrief: SiteBrief = {
  schemaVersion: 1,
  slug: "legoaba-cleaning",
  contact: {
    whatsappUrl:
      "https://wa.me/27847433396?text=Hi%20Legoaba%2C%20I%27d%20like%20to%20book%20a%20cleaning.",
    phoneTel: "tel:+27847433396",
    phoneDisplay: "084 743 3396",
  },
  brand: {
    name: "Legoaba",
    navTagline: "Cleaning Co.",
    loaderMonogram: "LEGOABA",
    footerTagline: "Cleaning Co.",
    footerBlurb: "Premium carpet, rug & upholstery cleaning serving Kempton Park and Greater Ekurhuleni.",
  },
  navLinks: [
    { label: "Services", href: "#services" },
    { label: "Before & After", href: "#before-after" },
    { label: "Pricing", href: "#pricing" },
    { label: "Reviews", href: "#reviews" },
  ],
  seo: {
    title: "Legoaba Carpet & Upholstery Cleaning | Kempton Park",
    description:
      "Premium carpet, rug & upholstery cleaning in Kempton Park. Trusted by 77+ customers, 5-star Google rated. Fast drying & collection available. Book on WhatsApp.",
    author: "Legoaba Cleaning",
    ogTitle: "Legoaba Carpet & Upholstery Cleaning | Kempton Park",
    ogDescription:
      "5-star rated professional carpet & upholstery cleaning in Kempton Park. Fast drying, affordable pricing, collection available.",
    twitterSite: "@Lovable",
  },
  hero: {
    kicker: "Kempton Park · Norkem Park · Gauteng",
    headlineStart: "Professional Carpet & ",
    headlineEmphasis: "Upholstery",
    headlineEnd: " Cleaning In Kempton Park",
    subhead:
      "Trusted by **77+ happy customers** with 5-star Google reviews. Fast drying times, affordable pricing, and collection available.",
    primaryCtaLabel: "Book On WhatsApp",
    secondaryCtaLabel: "View Services",
    secondaryCtaHref: "#services",
    heroImageAlt: "Legoaba professional carpet and upholstery cleaning in a home, Kempton Park",
    trustStrip: [
      { showStars: true, icon: "star", text: "5-star Google rated" },
      { showStars: false, icon: "shieldCheck", text: "Fully insured" },
      { showStars: false, icon: "clock", text: "Same-day quotes" },
    ],
  },
  trustSection: {
    stats: [
      { icon: "star", value: "77+", label: "Google Reviews" },
      { icon: "badgeCheck", value: "5★", label: "Star Rated" },
      { icon: "wind", value: "Fast", label: "Drying Times" },
      { icon: "truck", value: "Free", label: "Collection & Delivery" },
    ],
  },
  beforeAfter: {
    eyebrow: "The Transformation",
    titleBefore: "See the ",
    titleEmphasis: "difference",
    titleAfter: "",
    subtitle:
      "Drag the slider to reveal real before & after results from carpets we've cleaned in Kempton Park.",
    beforeLabel: "Before",
    afterLabel: "After",
    beforeImageAlt: "Same carpet before deep cleaning — before side of comparison",
    afterImageAlt: "Carpet after deep cleaning — after side of before and after comparison",
  },
  services: {
    eyebrow: "Our Services",
    titleBefore: "Everything we ",
    titleEmphasis: "clean",
    titleAfter: "",
    subtitle:
      "Premium-grade equipment, eco-safe solutions, and meticulous craftsmanship — for every fibre in your home.",
    items: [
      {
        icon: "layers",
        title: "Carpet Cleaning",
        desc: "Deep extraction cleaning that lifts dirt, allergens and stains from the fibers.",
        imageKey: "carpetCleaning",
        imgAlt: "Carpet after professional extraction cleaning",
      },
      {
        icon: "sofa",
        title: "Upholstery Cleaning",
        desc: "Restore lounge suites, dining chairs, headboards and ottomans to like-new.",
        imageKey: "upholstery",
        imgAlt: "Freshly cleaned upholstery and lounge suite",
      },
      {
        icon: "brush",
        title: "Rug Cleaning",
        desc: "Specialised care for Persian, wool and modern rugs — collection available.",
        imageKey: "rug",
        imgAlt: "Area rug after specialist cleaning",
      },
      {
        icon: "wind",
        title: "Carpet Floor Cleaning",
        desc: "Wall-to-wall carpets refreshed with fast drying times, room by room.",
        imageKey: "carpetFloor",
        imgAlt: "Wall-to-wall carpet cleaning in a home",
      },
    ],
  },
  pricing: {
    eyebrow: "Honest Pricing",
    titleBefore: "Affordable, ",
    titleEmphasis: "transparent",
    titleAfter: " rates",
    subtitle: "No surprises. Quotes confirmed on WhatsApp before we arrive.",
    quoteCtaLabel: "Get a quick quote",
    tiers: [
      {
        name: "Rugs",
        price: "R220",
        from: "from",
        desc: "Per rug, professionally deep-cleaned. Collection & delivery in Kempton Park included.",
        features: ["Stain & odour treatment", "Hand-finished detailing", "Fast drying"],
        featured: false,
      },
      {
        name: "Carpet Floors",
        price: "R350",
        from: "from / room",
        desc: "Wall-to-wall carpet extraction cleaning. Bedrooms, lounges and high-traffic areas.",
        features: ["Industrial-grade extraction", "Allergen & dust mite removal", "Quick-dry process"],
        featured: true,
        popularLabel: "Most popular",
      },
    ],
  },
  reviews: {
    eyebrow: "Loved Locally",
    titleBefore: "What our ",
    titleEmphasis: "customers",
    titleAfter: " say",
    subtitle: "77+ five-star Google reviews from homes and offices across Kempton Park.",
    items: [
      {
        name: "Thandiwe M.",
        area: "Norkem Park",
        text: "Absolutely incredible. My carpets look brand new and dried within hours. Booking on WhatsApp was effortless.",
      },
      {
        name: "Pieter J.",
        area: "Kempton Park",
        text: "Came on time, charged exactly what was quoted. The lounge suite looks 10 years younger. Highly recommend.",
      },
      {
        name: "Lerato S.",
        area: "Birch Acres",
        text: "Collected and returned my Persian rug in perfect condition. The fringes were detailed beautifully — true professionals.",
      },
      {
        name: "Sibusiso K.",
        area: "Glen Marais",
        text: "Best carpet cleaner I've used in years. Friendly, fast and the pricing is unbeatable. Will use them again.",
      },
      {
        name: "Anika R.",
        area: "Edleen",
        text: "They removed stains I thought were permanent. Truly impressed by the equipment and the care taken.",
      },
      {
        name: "Mandla D.",
        area: "Bonaero Park",
        text: "Five stars all the way. Quick response on WhatsApp, clear pricing, and a spotless result.",
      },
    ],
  },
  whyUs: {
    eyebrow: "Why Choose Us",
    titleBefore: "A standard you can ",
    titleEmphasis: "feel underfoot",
    titleAfter: "",
    items: [
      {
        icon: "wrench",
        title: "Professional Equipment",
        desc: "Industrial truck-mount and portable extraction units for a deeper, faster clean.",
      },
      {
        icon: "badgeCheck",
        title: "Affordable Pricing",
        desc: "Transparent rates from R220. No hidden fees, ever.",
      },
      {
        icon: "clock",
        title: "Fast Service",
        desc: "Same-day quotes, fast drying times, and respectful of your schedule.",
      },
      {
        icon: "truck",
        title: "Reliable Collection",
        desc: "Free collection and delivery on rugs across Kempton Park.",
      },
    ],
  },
  finalCta: {
    eyebrow: "Ready when you are",
    titleLine1: "Book your clean in",
    titleEmphasis: "under 60 seconds",
    body: "Send a quick WhatsApp with your address and what you'd like cleaned. We'll reply with a transparent quote and the soonest available slot.",
    whatsappLabel: "Book On WhatsApp",
  },
  footer: {
    visitHeading: "Visit / Post",
    addressLines: ["50 Bafadi St, Norkem Park,", "Kempton Park, 1619"],
    touchHeading: "Get in touch",
    whatsappLinkLabel: "WhatsApp us",
    copyrightName: "Legoaba Carpet & Upholstery Cleaning",
    areaStrip: "Kempton Park · Norkem Park · Birch Acres · Edleen",
  },
  stickyWhatsappAria: "Book on WhatsApp",
};
