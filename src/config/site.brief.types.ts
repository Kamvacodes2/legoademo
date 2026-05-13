import type { SiteIconKey } from "./site-icons";

/** Keys into `landingImages.services` from `@/assets/landing` */
export type ServiceImageKey = "carpetCleaning" | "upholstery" | "rug" | "carpetFloor";

export interface SiteBrief {
  schemaVersion: 1;
  slug: string;
  contact: {
    whatsappUrl: string;
    phoneTel: string;
    phoneDisplay: string;
  };
  brand: {
    name: string;
    navTagline: string;
    loaderMonogram: string;
    footerTagline: string;
    footerBlurb: string;
  };
  navLinks: { label: string; href: string }[];
  seo: {
    title: string;
    description: string;
    author: string;
    ogTitle: string;
    ogDescription: string;
    twitterSite?: string;
  };
  hero: {
    kicker: string;
    headlineStart: string;
    headlineEmphasis: string;
    headlineEnd: string;
    subhead: string;
    primaryCtaLabel: string;
    secondaryCtaLabel: string;
    secondaryCtaHref: string;
    heroImageAlt: string;
    trustStrip: { showStars: boolean; icon: SiteIconKey; text: string }[];
  };
  trustSection: {
    stats: { icon: SiteIconKey; value: string; label: string }[];
  };
  beforeAfter: {
    eyebrow: string;
    titleBefore: string;
    titleEmphasis: string;
    titleAfter: string;
    subtitle: string;
    beforeLabel: string;
    afterLabel: string;
    beforeImageAlt: string;
    afterImageAlt: string;
  };
  services: {
    eyebrow: string;
    titleBefore: string;
    titleEmphasis: string;
    titleAfter: string;
    subtitle: string;
    items: {
      icon: SiteIconKey;
      title: string;
      desc: string;
      imageKey: ServiceImageKey;
      imgAlt: string;
    }[];
  };
  pricing: {
    eyebrow: string;
    titleBefore: string;
    titleEmphasis: string;
    titleAfter: string;
    subtitle: string;
    quoteCtaLabel: string;
    tiers: {
      name: string;
      price: string;
      from: string;
      desc: string;
      features: string[];
      featured: boolean;
      popularLabel?: string;
    }[];
  };
  reviews: {
    eyebrow: string;
    titleBefore: string;
    titleEmphasis: string;
    titleAfter: string;
    subtitle: string;
    items: { name: string; area: string; text: string }[];
  };
  whyUs: {
    eyebrow: string;
    titleBefore: string;
    titleEmphasis: string;
    titleAfter: string;
    items: { icon: SiteIconKey; title: string; desc: string }[];
  };
  finalCta: {
    eyebrow: string;
    titleLine1: string;
    titleEmphasis: string;
    body: string;
    whatsappLabel: string;
  };
  footer: {
    visitHeading: string;
    addressLines: string[];
    touchHeading: string;
    whatsappLinkLabel: string;
    copyrightName: string;
    areaStrip: string;
  };
  stickyWhatsappAria: string;
}
