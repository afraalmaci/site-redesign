/**
 * Round 4 homepage: real-time 3D hero (generated board, scroll-driven camera)
 * + the editorial sections from round 2.
 */
import type { Block, DirectionMeta } from "@/types/blocks";
import { blocksV2, metaV2 } from "@/content/v2/home";

export const metaV4: DirectionMeta = {
  ...metaV2,
  id: "v4",
  name: "Round 4 — a generated 3D board you fly into",
  concept:
    "The opening is no longer built from photos. It is a real-time 3D circuit board generated in code: copper traces, pads, vias, passives, a connector and a main chip marked 'dekimo'. Cyan signal pulses (the logo's colour) run along the copper. Scrolling moves the camera like mercury.com's hero: from a wide product shot, down between the components, into the main chip, whose package dissolves to show the die. Then the frame closes into a window and the calm editorial page takes over.",
  pros: [
    "Fluid at any screen size: nothing is upscaled or compressed",
    "Ownable: Dekimo's own board, chip marking and signal colour",
    "Tells the story without words: the camera literally goes inside the electronics",
    "Easy to art-direct later (camera path, colours, components are all code)",
  ],
  cons: [
    "Heavier than a still image (three.js); needs a performance budget and a poster image for slow devices",
    "Stylised, not photographic; real plant/people photos stay important below the hero",
  ],
  motion:
    "Scroll-driven camera on a spline, spring-smoothed like Mercury; package fades to reveal the die; pulses travel continuously; slight pointer drift on the wide shot. Reduced motion or no WebGL: a static frame with the headline.",
};

export const blocksV4: Block[] = [
  {
    blockType: "hero3d",
    heading: "From idea to series production.",
    intro: "Dekimo develops, tests, produces and maintains electronics and software for smart systems.",
    primaryCta: { label: "Discuss your project", href: "/contact" },
    secondaryCta: { label: "See our work", href: "/cases" },
    scrollHint: "Scroll to look inside",
    sceneDescription:
      "Animated 3D illustration: a circuit board with a main chip marked dekimo. As you scroll, the view moves down between the components and into the chip.",
    captions: [
      { text: "Electronic design, PCB layout and embedded software, from 16 locations.", from: 0.2, to: 0.36 },
      { text: "Prototypes and series from 100 up to 100.000 units, produced locally.", from: 0.44, to: 0.58 },
      { text: "Down to the silicon: FPGA, micro-controllers and firmware.", from: 0.68, to: 0.82 },
    ],
  },
  ...blocksV2.filter((b) => b.blockType !== "heroScrub"),
];
