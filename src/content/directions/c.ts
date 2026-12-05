import type { Block, DirectionMeta } from "@/types/blocks";
import { careerTracks, clients, services, values } from "@/content/site";

export const metaC: DirectionMeta = {
  id: "c",
  name: "Together — human engineering",
  concept:
    "Built on Dekimo's own tagline, \"Together we build the future\". A warm, light canvas with the brand navy, an elegant serif for headlines and generous rounded imagery of people and products. It puts proximity and partnership first: engineers near you, who join your team.",
  appealsTo:
    "Product owners and managers at SMEs and scale-ups looking for a long-term partner, and engineering talent (a big share of traffic). Feels approachable without losing seriousness.",
  pros: [
    "Strongest story for careers and for the 'local presence' promise",
    "Warm and trustworthy; uses the existing tagline and brand navy",
    "Easy to extend with photography, testimonials and people stories",
  ],
  cons: [
    "Relies heavily on good, real photography; with stock photos it falls flat",
    "Serif + rounded cards is a more common look in the B2B market; less 'deep-tech'",
    "Cyan has a small, decorative role",
  ],
  palette: [
    { name: "Warm white", value: "#FBFAF7" },
    { name: "Dekimo navy", value: "#092750" },
    { name: "Signal (text)", value: "#0077A8" },
    { name: "Cyan tint", value: "#E8F6FC" },
    { name: "Body", value: "#14202E" },
    { name: "Muted", value: "#4A5868" },
  ],
  typography: "Instrument Serif for display (with italic accents), Instrument Sans for body and UI.",
  motion:
    "Soft fade-and-rise entrances, gentle parallax on hero images, cards lift on hover, a slow client marquee that pauses on hover/focus. All parallax and marquee motion is disabled under reduced motion.",
};

export const blocksC: Block[] = [
  {
    blockType: "hero",
    eyebrow: "Electronics & software for smart systems",
    heading: "Together we build the",
    headingAccent: "future.",
    intro:
      "From product design and development to EMC testing, PCB assembly and maintenance. 480+ Dekimo professionals work alongside your team, in 16 locations across Belgium, the Netherlands, Germany and France.",
    primaryCta: { label: "Let's talk about your project", href: "/contact" },
    secondaryCta: { label: "See our work", href: "/cases" },
    media: {
      placeholder: "Two Dekimo engineers reviewing a prototype board at a Leuven workbench",
      alt: "Dekimo engineers reviewing a prototype board",
    },
    secondaryMedia: {
      placeholder: "Close-up of an assembled PCB",
      alt: "Close-up of an assembled printed circuit board",
    },
    facts: [{ label: "customers rely on Dekimo engineering", value: "518+" }],
  },
  {
    blockType: "logos",
    heading: "Trusted by engineering teams at",
    clients,
  },
  {
    blockType: "services",
    eyebrow: "What we do",
    heading: "Everything your electronics need, under one roof.",
    intro:
      "Dekimo has experience and customers in electronics, industry, automotive, telecom, power electronics, pharma, medical and internet applications.",
    services,
  },
  {
    blockType: "careers",
    eyebrow: "Careers",
    heading: "Join 480+ engineers who share what they know.",
    intro:
      "A challenging and varied job in a dynamic, pleasant and professional innovative environment. Work in our offices, or at our customers' offices, on electronics and software for smart systems.",
    values,
    tracks: careerTracks,
    media: {
      placeholder: "Team photo at the Dekimo Embedded Challenge",
      alt: "Dekimo engineers at the Embedded Challenge",
    },
    cta: { label: "View open positions", href: "/careers" },
  },
];
