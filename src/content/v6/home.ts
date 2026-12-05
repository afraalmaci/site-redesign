/**
 * Round 6 homepage: round 5 (approved) with an Apple-style liquid-glass layer.
 * Same blocks and copy; every block gets `glass: true`.
 */
import type { Block, DirectionMeta } from "@/types/blocks";
import { blocksV5, metaV5 } from "@/content/v5/home";

export const metaV6: DirectionMeta = {
  ...metaV5,
  id: "v6",
  name: "Round 6 — round 5 + liquid glass",
  concept:
    "Round 5 was approved; this round adds Apple's liquid-glass language on top without changing structure or copy. The header becomes a floating glass capsule that switches between dark and light glass depending on what is underneath. In the hero, each lifecycle stop, the progress indicator, the closing over the location map and the secondary button sit on glass panels that bend the 3D board behind them at their rims. Below the hero, photos get large rounded corners, the services photo carries a glass label, and case photos reveal a glass 'View case' pill on hover.",
  pros: [
    "Feels current and premium (iOS 26 / macOS language) while keeping round 5's story",
    "Glass panels keep the hero texts readable over the busy board without hiding it",
    "Every glass effect is a block option (glass on/off), so it can be toggled per block in the CMS",
  ],
  cons: [
    "Real refraction only in Chrome/Edge; Safari and Firefox show frosted glass (still looks good, less 'liquid')",
    "Extra GPU work over the WebGL hero; needs a check on low-end phones",
    "Rounded photos soften the sharp editorial look of round 5; easy to revert per block",
  ],
  motion:
    "Unchanged from round 5. Glass panels fade with the stage texts; the case pill slides up on hover. Users with 'reduce transparency' or 'increase contrast' get solid panels instead of glass.",
};

export const blocksV6: Block[] = blocksV5.map((b) =>
  b.blockType === "heroBuild" || b.blockType === "statement" || b.blockType === "servicesShowcase" || b.blockType === "caseFeature"
    ? { ...b, glass: true }
    : b,
);
