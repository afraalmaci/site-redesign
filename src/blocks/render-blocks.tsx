import type { ComponentType } from "react";
import type { Block } from "@/types/blocks";

/**
 * Maps `blockType` → component, like Payload's RenderBlocks pattern.
 * Each direction passes its own registry, so the same content can be
 * rendered in different visual languages.
 */
export type BlockRegistry = {
  [K in Block["blockType"]]?: ComponentType<Extract<Block, { blockType: K }>>;
};

export function RenderBlocks({ blocks, registry }: { blocks: Block[]; registry: BlockRegistry }) {
  return (
    <>
      {blocks.map((block, i) => {
        const Component = registry[block.blockType] as ComponentType<Block> | undefined;
        if (!Component) {
          if (process.env.NODE_ENV !== "production") console.warn(`No component for block "${block.blockType}"`);
          return null;
        }
        return <Component key={`${block.blockType}-${i}`} {...block} />;
      })}
    </>
  );
}
