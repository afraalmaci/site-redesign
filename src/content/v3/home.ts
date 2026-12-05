/**
 * Round 3 homepage: same content and sections as round 2, new hero
 * (scroll-driven camera dive, modelled on mercury.com).
 */
import type { Block, DirectionMeta, Media } from "@/types/blocks";
import { blocksV2, metaV2 } from "@/content/v2/home";

const img = (src: string, alt: string): Media => ({ src: `/images/dekimo/${src}`, alt, placeholder: alt, credit: "dekimo.com" });

export const metaV3: DirectionMeta = {
  ...metaV2,
  id: "v3",
  name: "Round 3 — the camera dives into the electronics",
  concept:
    "Same calm, editorial page as round 2, with a new opening modelled directly on mercury.com. The hero sticks to the screen and scrolling moves a camera: from a Dekimo technician at a rack, into the boards in that rack, into an assembled board on the production line, down to a single chip. Each shot dissolves into the next at a matching point, the copy steps aside as soon as you start, and at the end the frame closes into a window and hands over to the page.",
  motion:
    "Scroll-driven, spring-smoothed (same stiffness/damping as Mercury's scrub): push-in per shot, blur-dissolve between shots, documentary captions, closing frame. A few pixels of pointer drift for life. Reduced motion: a single still with the headline, no sticky scroll.",
};

export const blocksV3: Block[] = [
  {
    blockType: "heroDive",
    heading: "From idea to series production.",
    intro: "Dekimo develops, tests, produces and maintains electronics and software for smart systems.",
    primaryCta: { label: "Discuss your project", href: "/contact" },
    secondaryCta: { label: "See our work", href: "/cases" },
    scrollHint: "Scroll to look inside",
    shots: [
      {
        media: img("technician-rack.jpg", "A Dekimo technician wiring a 19-inch rack system"),
        focus: { x: 80, y: 22 },
        caption: "Development teams in 16 locations across Belgium, the Netherlands, Germany and France.",
      },
      {
        media: img("boards-rack.jpg", "Assembled circuit boards lined up after production"),
        focus: { x: 14, y: 48 },
        caption: "Prototypes and series from 100 up to 100.000 units, produced locally.",
      },
      {
        media: img("hero-board.jpg", "Close-up of a printed circuit board with a heat sink"),
        focus: { x: 30, y: 36 },
        caption: "Embedded software, FPGA, analog and digital electronics, advanced PCB routing.",
      },
    ],
  },
  ...blocksV2.filter((b) => b.blockType !== "heroScrub"),
];
