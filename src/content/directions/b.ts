import type { Block, DirectionMeta } from "@/types/blocks";
import { cases, locationGroups } from "@/content/site";

export const metaB: DirectionMeta = {
  id: "b",
  name: "Datasheet — Swiss precision on paper",
  concept:
    "The website as a well-made technical document. Warm paper background, black ink, hairline rules and monospaced labels, like a datasheet or engineering drawing. Facts are set as a spec table. The lifecycle (design → service) is the organising idea. Cyan only appears as small graphic marks.",
  appealsTo:
    "Engineers and procurement/QA people who value facts over marketing: PCBA buyers, compliance managers, technical decision-makers in Germany and the Benelux. Very credible, very 'no-nonsense'.",
  pros: [
    "Most distinctive: nothing like a template, and nothing like competitors",
    "Excellent readability; scales well to long Services and Cases pages",
    "Spec-table language suits real data (volumes, accreditations, locations)",
    "Lightweight: depends least on photography",
  ],
  cons: [
    "Cyan brand colour is mostly sidelined; less brand continuity",
    "Can feel austere or 'cold' to some talent audiences",
    "Needs disciplined content; weak copy shows immediately",
  ],
  palette: [
    { name: "Paper", value: "#F5F4F0" },
    { name: "Ink", value: "#111417" },
    { name: "Muted", value: "#4D545C" },
    { name: "Hairline", value: "#D6D3CA" },
    { name: "Signal (text)", value: "#006A96" },
    { name: "Cyan (marks)", value: "#00CCFF" },
  ],
  typography: "Inter Tight semibold for display and body, IBM Plex Mono for labels, tables and numbers.",
  motion:
    "Hairlines draw from the left, headings rise from a line mask, a scroll-linked progress rail through the lifecycle. Minimal and mechanical; no hover lifts, only colour and arrow shifts.",
};

export const blocksB: Block[] = [
  {
    blockType: "hero",
    eyebrow: "Dekimo — Electronic services",
    heading: "Electronics,\ndeveloped, tested\nand built",
    headingAccent: "close to you.",
    intro:
      "Dekimo is a leading independent electronic services supplier. Development, consultancy, EMC testing, PCB assembly and maintenance, under one roof in Belgium, the Netherlands, Germany and France.",
    primaryCta: { label: "Start a project", href: "/contact" },
    secondaryCta: { label: "Services", href: "/services" },
    media: {
      placeholder: "Wide shot of the SMT assembly line at the Erpe-Mere plant",
      alt: "SMT assembly line in Dekimo's Erpe-Mere plant",
    },
    facts: [
      { label: "Professionals", value: "480+" },
      { label: "Customers", value: "518+" },
      { label: "Locations", value: "16" },
      { label: "Series", value: "100 – 100.000" },
      { label: "Test lab", value: "BELAC 082-TEST" },
      { label: "Quality", value: "ISO 9001:2015" },
    ],
  },
  {
    blockType: "process",
    eyebrow: "01 — Lifecycle",
    heading: "One partner across the full product lifecycle.",
    intro:
      "Most electronics projects pass through five hands. At Dekimo they stay in one: fewer hand-overs, shorter lead times, one team accountable.",
    steps: [
      {
        title: "Design",
        body: "Industrial product design and innovation with partner Pars Pro Toto.",
        serviceSlug: "product-design",
      },
      {
        title: "Develop",
        body: "Embedded software, FPGA in VHDL, analog and digital electronics, PCB routing and mechatronics.",
        serviceSlug: "development",
      },
      {
        title: "Test & certify",
        body: "EMC, LVD, climate and mechanical tests in our accredited BGEMC Lab.",
        serviceSlug: "test-certification",
      },
      {
        title: "Produce",
        body: "Prototypes and series from 100 up to 100.000 units, produced locally.",
        serviceSlug: "pcb-assembly",
      },
      {
        title: "Service",
        body: "Preventive and corrective maintenance, and repair of our own and third-party electronics.",
        serviceSlug: "service-maintenance",
      },
    ],
  },
  {
    blockType: "cases",
    eyebrow: "02 — Cases",
    heading: "Selected work.",
    intro: "From e-mobility to optics and industrial safety.",
    cases,
    cta: { label: "View all cases", href: "/cases" },
  },
  {
    blockType: "locations",
    eyebrow: "03 — Locations",
    heading: "16 locations. Close to your R&D team.",
    intro:
      "Dekimo values local presence. Our development teams and on-site experts work across Belgium, the Netherlands, Germany and France.",
    groups: locationGroups,
    cta: { label: "Find your nearest office", href: "/contact" },
  },
];
