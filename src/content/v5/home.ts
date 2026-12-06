/**
 * Round 5 homepage: the board builds itself through Dekimo's lifecycle,
 * the camera dives into the chip and the die becomes a map of Dekimo's locations.
 * Sections below the hero come from round 2.
 */
import type { Block, DirectionMeta } from "@/types/blocks";
import { blocksV2, metaV2 } from "@/content/v2/home";

export const metaV5: DirectionMeta = {
  ...metaV2,
  id: "v5",
  name: "Round 5 — the board builds itself, the chip becomes the map",
  concept:
    "Scrolling is Dekimo's lifecycle. A blueprint of the board sits under the headline (Product design); the solder mask fades in and copper routes grow out of the chip (Development); components drop into place like a pick-and-place machine (PCB Assembly); signals start to flow and EMC field rings sweep the board (Test & Certification). Then the camera dives into the chip, the package dissolves, and the silicon re-lights as a pixel map of Belgium, the Netherlands, Germany, France and the UK with Dekimo's 19 location cities glowing: inside the chip, there are people.",
  pros: [
    "The hero is also the services overview: each stop names a service and links to it",
    "Shows what Dekimo does instead of telling it; memorable closing moment",
    "Fluid and sharp at any size; everything is generated in code",
  ],
  cons: [
    "Long scroll (about 7 screens) before the rest of the page; needs a 'skip' or anchor in the nav",
    "Heavier than a still hero; needs a poster image and a performance check on low-end phones",
  ],
  motion:
    "One scroll timeline drives everything (spring-smoothed like Mercury): blueprint → copper growth → pick-and-place drops with a small settle → pulses and EMC rings → package dissolve → map morph that spreads out from the cities. Reduced motion or no WebGL: a still of the finished board with the headline; all stage texts remain available to screen readers.",
};

export const blocksV5: Block[] = [
  {
    blockType: "heroBuild",
    heading: "From idea to series production.",
    intro: "Dekimo develops, tests, produces and maintains electronics and software for smart systems.",
    primaryCta: { label: "Discuss your project", href: "/contact" },
    secondaryCta: { label: "See our work", href: "/cases" },
    scrollHint: "Scroll to build the board",
    sceneDescription:
      "Animated 3D illustration: as you scroll, a circuit board is designed, routed, assembled and tested. The camera then moves into the main chip, which turns into a map of Dekimo's locations.",
    stages: [
      {
        title: "Product design",
        body: "Industrial product design and innovation, together with our partner Pars Pro Toto.",
        href: "/services/product-design",
        details: [
          { label: "Analysis", body: "A thorough analysis defines a detailed package of requirements that makes a real difference." },
          { label: "Concept to production", body: "Sketches, early prototypes and pricing shape the concept; CAD, 3D prototypes or VR turn it into a manufacturable product." },
        ],
      },
      {
        title: "Development",
        body: "Embedded software, FPGA in VHDL, analog and digital electronic design and advanced PCB routing.",
        href: "/services/development",
        details: [
          { label: "Embedded & FPGA", body: "Embedded Linux, real-time MCU and DSP applications, and VHDL design on Xilinx, Intel (Altera) and Lattice FPGAs." },
          { label: "PCB design", body: "30+ years of PCB design, from single-sided boards to complex multilayer designs, also on site at the customer." },
        ],
      },
      {
        title: "PCB Assembly",
        body: "Prototypes and series from 100 up to 100.000 units, produced locally for quality and flexibility.",
        href: "/services/pcb-assembly",
        details: [
          { label: "In-house, end to end", body: "From component procurement and SMD pick and place to testing, assembly, packaging and logistics." },
          { label: "Prototypes in 5 days", body: "Prototype assembly within 5 working days, with DFM feedback during the pilot run." },
        ],
      },
      {
        title: "Test & Certification",
        body: "EMC, LVD, climate and mechanical tests in our accredited BGEMC Lab (BELAC 082-TEST).",
        href: "/services/test-certification",
        details: [
          { label: "Pre-compliant measurements", body: "Quick scans or engineering measurements during development, or to check the influence of optimizations." },
          { label: "Debug corner", body: "If products suffer from problems, our specialists can help you find and solve them." },
        ],
      },
    ],
    closing: {
      heading: "480+ professionals.\n25 locations.",
      body: "In our own offices, or on-site in your team. Across Belgium, the Netherlands, Germany, France and the United Kingdom.",
      cta: { label: "Find your nearest team", href: "/contact" },
    },
  },
  ...blocksV2.filter((b) => b.blockType !== "heroScrub"),
];
