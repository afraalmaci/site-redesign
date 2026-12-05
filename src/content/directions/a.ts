import type { Block, DirectionMeta } from "@/types/blocks";
import { cases, certifications, services, stats } from "@/content/site";

export const metaA: DirectionMeta = {
  id: "a",
  name: "Signal — precision on dark",
  concept:
    "Dekimo as a deep-tech engineering house. A dark ink canvas with the brand cyan used only as a signal, the way it appears in the logo's pulse line. A live waveform runs through the hero; numbers count up; services are a precise numbered index. Confident, technical, calm.",
  appealsTo:
    "CTOs, R&D leads and senior engineers at OEMs who compare Dekimo with Cambridge Consultants–type firms. Also strong for engineering recruitment: it looks like where serious engineers work.",
  pros: [
    "Strongest brand recall: cyan finally looks premium (9.8:1 on ink)",
    "Clearly 'high-tech'; distances Dekimo from generic staffing agencies",
    "The pulse motif is ownable, straight from the logo",
    "Works without much photography",
  ],
  cons: [
    "Dark sites are harder to keep readable for long text pages (Services detail, Cases)",
    "Can feel cold; the 'Together' and people story gets less room",
    "Less suited to PCBA/maintenance buyers who want a practical, approachable tone",
  ],
  palette: [
    { name: "Ink", value: "#071420" },
    { name: "Surface", value: "#0C1E2E" },
    { name: "Signal cyan", value: "#00CCFF" },
    { name: "Text", value: "#EAF2F8" },
    { name: "Muted", value: "#9FB3C4" },
  ],
  typography: "Geist (display + body), Geist Mono for labels and data. Tight tracking on large headings.",
  motion:
    "Line-draw waveform with a travelling pulse, line-mask heading reveal, count-up stats, signal underline on hover. Expo-out easing, 0.6–0.9s. Pulse and counters are off under reduced motion.",
};

export const blocksA: Block[] = [
  {
    blockType: "hero",
    eyebrow: "Independent electronics partner · BE · NL · DE · FR",
    heading: "From first idea",
    headingAccent: "to series production.",
    intro:
      "Dekimo develops, tests, produces and maintains electronics and software for smart systems, with 480+ professionals working close to you in 16 locations.",
    primaryCta: { label: "Discuss your project", href: "/contact" },
    secondaryCta: { label: "Explore services", href: "/services" },
    facts: [
      { label: "Production runs", value: "100 – 100.000 units" },
      { label: "Accredited test lab", value: "BELAC 082-TEST" },
      { label: "Quality", value: "ISO 9001:2015" },
    ],
  },
  {
    blockType: "stats",
    eyebrow: "Dekimo in numbers",
    heading: "A leading independent electronic services supplier.",
    stats,
    certifications,
  },
  {
    blockType: "services",
    eyebrow: "Services",
    heading: "Six disciplines. One accountable partner.",
    intro:
      "From product design to maintenance contracts: one team that understands the whole lifecycle of your electronics.",
    services,
  },
  {
    blockType: "cases",
    eyebrow: "Selected cases",
    heading: "Engineering that ships.",
    cases,
    cta: { label: "All cases", href: "/cases" },
  },
];
