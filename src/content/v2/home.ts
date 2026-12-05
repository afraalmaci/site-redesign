/**
 * Round 2 homepage layout. Real photography from dekimo.com
 * (public/images/dekimo). The "scan" frame is generated from the PCB photo.
 */
import type { Block, CaseStudy, DirectionMeta, Media } from "@/types/blocks";
import { cases, services } from "@/content/site";

const img = (src: string, alt: string, width: number, height: number): Media => ({
  src: `/images/dekimo/${src}`,
  alt,
  placeholder: alt,
  width,
  height,
  credit: "dekimo.com",
});

const photos = {
  board: img("hero-board.jpg", "Close-up of a printed circuit board with a heat sink", 1600, 1200),
  boardScan: img("hero-board-scan.jpg", "", 1600, 1200),
  plant: img("plant-floor.jpg", "Racks of assembled electronics on Dekimo's production floor", 700, 900),
  rack: img("boards-rack.jpg", "Assembled circuit boards lined up after production", 915, 780),
  emc: img("emc-chamber.jpg", "Antenna inside the anechoic chamber of the EMC test lab", 900, 900),
  technician: img("technician-rack.jpg", "A Dekimo technician wiring a 19-inch rack system", 1040, 900),
  enovates: img("case-enovates.jpg", "The eNovates V2G charger, designed by Dekimo, with and without its door", 1600, 720),
  lambdaX: img("case-lambda-x.jpg", "Lambda-X NIMOevo lens inspection instruments", 1600, 720),
  dalemans: img("case-dalemans.jpg", "Dalemans gas detection control unit and sensor", 1600, 720),
};

const bySlug = (slug: string) => services.find((s) => s.slug === slug)!;
const caseBySlug = (slug: string, media: Media): CaseStudy => ({ ...cases.find((c) => c.slug === slug)!, media });

export const metaV2: DirectionMeta = {
  id: "v2",
  name: "Round 2 — one direction, real photography",
  concept:
    "Fewer, stronger decisions. The hero takes the mercury.com idea of a scene that reacts to your pointer and gives it a meaning for Dekimo: moving the cursor drags the signal line from the logo across a real circuit board, turning a design scan into the finished product, from idea to series production. Below it the site is calm and editorial: paper and ink, Dekimo's own Barlow typeface, numbers inside sentences instead of counters, and real photos of the plant, the lab and products.",
  appealsTo:
    "Technical decision-makers who want substance (what you do, proof, real work) and engineering talent. The hero gives a memorable first moment; everything after it is easy to read and to trust.",
  pros: [
    "No template patterns: no eyebrow labels, no icon cards, no counter boxes, no logo marquee",
    "Real Dekimo photography and products instead of placeholders",
    "Interaction tells the company story (design → production) instead of decorating",
    "Keeps brand continuity: Barlow and cyan from the current site, used with more restraint",
  ],
  cons: [
    "The current photo library is limited and dated; a short shoot (plant, lab, people) would lift it a lot",
    "The hero interaction needs a high-quality source photo; the scan frame is generated and a bit noisy",
    "On touch devices the effect is driven by scrolling, so it is less playful than on desktop",
  ],
  palette: [
    { name: "Ink", value: "#08131D" },
    { name: "Paper", value: "#F2F0EB" },
    { name: "Text", value: "#0B1620" },
    { name: "Muted", value: "#565F68" },
    { name: "Link", value: "#00648F" },
    { name: "Signal (line only)", value: "#00CCFF" },
  ],
  typography:
    "Barlow Semi Condensed (500) for display, Barlow for text: Dekimo's current typeface, set larger and tighter.",
  motion:
    "Pointer-driven scrub in the hero (spring-smoothed), slow drift for depth, photo crossfade synced to reading position in Services, simple fades elsewhere. Reduced motion: static split, no drift, instant changes.",
};

export const blocksV2: Block[] = [
  {
    blockType: "heroScrub",
    heading: "From idea to series production.",
    intro: "Dekimo develops, tests, produces and maintains electronics and software for smart systems.",
    primaryCta: { label: "Discuss your project", href: "/contact" },
    secondaryCta: { label: "See our work", href: "/cases" },
    startFrame: photos.boardScan,
    endFrame: photos.board,
    stages: ["Design", "Develop", "Test & certify", "Produce"],
    hint: "Move your cursor to build the board →",
  },
  {
    blockType: "statement",
    segments: [
      { text: "Dekimo is a leading independent electronic services supplier. ", strong: true },
      { text: "Our " },
      { text: "480+ professionals", strong: true },
      { text: " develop, test, build and maintain electronics and software from " },
      { text: "25 locations", strong: true },
      { text: " in Belgium, the Netherlands, Germany, France and the United Kingdom, close to " },
      { text: "550+ customers", strong: true },
      { text: " in the electronics industry, automotive, telecom, power electronics, pharma, medical and internet applications." },
    ],
    media: photos.plant,
    caption: "Production floor. Prototypes and series from 100 up to 100.000 units, produced locally.",
    footnote:
      "ISO 9001:2015 certified. Our EMC test lab is accredited under BELAC 082-TEST. Customer satisfaction is our most important achievement.",
  },
  {
    blockType: "servicesShowcase",
    heading: "What we do",
    intro:
      "From the first design to the maintenance contract, or just the one phase where you need us. Dekimo has experience and customers in electronics, industry, automotive, telecom, power electronics, pharma, medical and internet applications.",
    items: [
      { service: bySlug("product-design"), media: photos.enovates },
      { service: bySlug("development"), media: photos.technician },
      { service: bySlug("consultancy"), media: photos.lambdaX },
      { service: bySlug("test-certification"), media: photos.emc },
      { service: bySlug("pcb-assembly"), media: photos.rack },
      { service: bySlug("service-maintenance"), media: photos.board },
    ],
  },
  {
    blockType: "caseFeature",
    heading: "Recent work",
    cases: [
      caseBySlug("enovates", photos.enovates),
      caseBySlug("lambda-x", photos.lambdaX),
      caseBySlug("dalemans", photos.dalemans),
    ],
    cta: { label: "All cases", href: "/cases" },
  },
];
