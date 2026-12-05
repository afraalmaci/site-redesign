import type { Media } from "@/types/blocks";
import { cn } from "@/lib/utils";

type Props = {
  media: Media;
  className?: string;
  /** Visual tone so the placeholder fits light or dark surfaces. */
  tone?: "light" | "dark";
};

/**
 * Clearly marked image placeholder. Shows what the final photo should be.
 * When `media.src` is set (later: Payload upload), render the real image instead.
 */
export function PlaceholderImage({ media, className, tone = "light" }: Props) {
  return (
    <div
      role="img"
      aria-label={`Placeholder image: ${media.alt}`}
      className={cn(
        "relative isolate flex overflow-hidden",
        tone === "light"
          ? "bg-[repeating-linear-gradient(135deg,#e7eaee_0_1px,#f3f5f7_1px_14px)] text-[#3c4652]"
          : "bg-[repeating-linear-gradient(135deg,#1b2a3a_0_1px,#0f1c2a_1px_14px)] text-[#a9b8c8]",
        className,
      )}
    >
      <div className="m-auto flex max-w-[80%] flex-col items-center gap-2 p-4 text-center">
        <span
          className={cn(
            "rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium uppercase tracking-[0.12em]",
            tone === "light" ? "border-[#3c4652]/30 bg-white/80" : "border-white/20 bg-black/30",
          )}
        >
          Placeholder image
        </span>
        <span className="text-sm leading-snug">{media.placeholder}</span>
      </div>
    </div>
  );
}
