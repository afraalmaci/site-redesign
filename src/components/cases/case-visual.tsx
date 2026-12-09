import Image from "next/image";
import type { CaseStudy } from "@/types/blocks";
import { cn } from "@/lib/utils";

/**
 * A case's picture: the product photo on white, or (without one) the client
 * logo on a deep-ink panel. Fills its parent, which sets size and rounding.
 */
export function CaseVisual({ c, sizes, priority, className }: { c: CaseStudy; sizes: string; priority?: boolean; className?: string }) {
  if (c.media.src) {
    return (
      <Image
        src={c.media.src}
        alt={c.media.alt}
        fill
        // Above the fold (first card, case header): load at once, ahead of other images.
        loading={priority ? "eager" : undefined}
        fetchPriority={priority ? "high" : undefined}
        sizes={sizes}
        className={cn("object-contain transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-[1.02]", className)}
      />
    );
  }
  return (
    <div className="absolute inset-0 flex items-center justify-center overflow-hidden bg-[var(--ink)]">
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(60%_80%_at_50%_45%,rgb(0_204_255/0.22),transparent)]" />
      {c.logo?.src ? (
        <Image
          src={c.logo.src}
          alt={c.client}
          width={300}
          height={300}
          loading={priority ? "eager" : undefined}
          fetchPriority={priority ? "high" : undefined}
          className="relative h-[62%] w-auto rounded-full drop-shadow-[0_24px_48px_rgb(0_0_0/0.45)] transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-[1.04]"
        />
      ) : (
        <span className="relative font-display text-[clamp(2rem,4vw,3.5rem)] font-medium text-white">{c.client}</span>
      )}
    </div>
  );
}
