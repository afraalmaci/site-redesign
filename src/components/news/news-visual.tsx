import Image from "next/image";
import type { Media } from "@/types/blocks";
import { cn } from "@/lib/utils";

/**
 * Cover of an article. Photos fill the frame; banners and logos (very wide or
 * tall) are shown whole on white. Articles without a cover get an ink panel with the year.
 */
export function NewsVisual({ media, year, sizes, priority }: { media: Media | null; year: string; sizes: string; priority?: boolean }) {
  if (!media?.src) {
    return (
      <div aria-hidden className="absolute inset-0 overflow-hidden bg-[var(--ink)]">
        <div className="absolute -right-1/4 -top-1/3 size-[120%] rounded-full bg-[radial-gradient(closest-side,rgb(0_204_255/0.28),transparent)]" />
        <span className="absolute bottom-[8%] left-[7%] font-display text-[clamp(3rem,9vw,7rem)] font-medium leading-none tracking-[-0.03em] text-white/90">
          {year}
        </span>
        <span className="absolute right-[7%] top-[9%] font-mono text-[13px] uppercase tracking-wider text-[#5fd8ff]">dekimo</span>
      </div>
    );
  }
  const ratio = media.width && media.height ? media.width / media.height : 1.5;
  const contain = ratio > 2.2 || ratio < 0.9;
  return (
    <Image
      src={media.src}
      alt={media.alt}
      fill
      sizes={sizes}
      loading={priority ? "eager" : undefined}
      fetchPriority={priority ? "high" : undefined}
      className={cn(
        "transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:transition-none",
        contain ? "bg-white object-contain p-[6%]" : "object-cover",
      )}
    />
  );
}
