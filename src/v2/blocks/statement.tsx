import Image from "next/image";
import type { StatementBlock } from "@/types/blocks";
import { Reveal } from "@/components/shared/motion";
import { linkCertificates } from "@/lib/certificates";

/**
 * One editorial paragraph instead of counter boxes: the numbers live inside
 * the sentence, set in full ink; the connecting words are quieter.
 */
export function Statement({ segments, media, caption, footnote, linkPrefix, glass = false }: StatementBlock) {
  return (
    <section aria-label="About Dekimo" className="bg-[var(--paper)]">
      <div className="mx-auto grid max-w-[90rem] gap-12 px-5 py-24 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:py-40">
        <Reveal className="lg:col-span-8">
          <p className="font-display text-[clamp(1.85rem,3.6vw,3.25rem)] font-medium leading-[1.12] tracking-[-0.01em] text-[#6e747a]">
            {segments.map((s, i) =>
              s.strong ? (
                <span key={i} className="text-foreground">
                  {s.text}
                </span>
              ) : (
                <span key={i}>{s.text}</span>
              ),
            )}
          </p>
          <p className="mt-10 max-w-xl text-[15px] leading-relaxed text-muted-foreground">
            {linkPrefix ? linkCertificates(footnote, linkPrefix, "underline decoration-current/30 underline-offset-4 hover:text-foreground hover:decoration-current") : footnote}
          </p>
        </Reveal>
        <Reveal delay={0.15} className="lg:col-span-4 lg:pt-3">
          <figure>
            <div className={`relative aspect-[4/5] overflow-hidden bg-[var(--paper-2)]${glass ? " rounded-[32px]" : ""}`}>
              <Image src={media.src!} alt={media.alt} fill sizes="(min-width: 1024px) 30vw, 100vw" className="object-cover" />
            </div>
            <figcaption className="mt-3 text-sm leading-snug text-muted-foreground">{caption}</figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
