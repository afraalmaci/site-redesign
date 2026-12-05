import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { CaseFeatureBlock, CaseStudy } from "@/types/blocks";
import { Reveal } from "@/components/shared/motion";
import { LiquidGlass } from "@/components/glass/liquid-glass";
import { cn } from "@/lib/utils";
import { defaultLabels } from "@/lib/labels";

function CaseMeta({ c }: { c: CaseStudy }) {
  return (
    <p className="text-[15px] text-muted-foreground">
      <span className="font-medium text-foreground">{c.client}</span> · {c.sector} · {c.services.join(", ")}
    </p>
  );
}

/** Glass pill that slides in over the photo on hover/focus (decorative; the whole card is the link). */
function CaseChip({ label }: { label: string }) {
  return (
    <LiquidGlass
      tone="light"
      aria-hidden
      className="absolute bottom-4 right-4 flex items-center gap-2 px-4 py-2.5 text-[15px] font-medium opacity-0 transition-all duration-500 ease-[var(--ease-out-expo)] translate-y-2 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
    >
      {label}
      <ArrowRight className="size-4" />
    </LiquidGlass>
  );
}

/** Product photography on white, like a catalogue; one lead case, two following. */
export function CaseFeature({ heading, cases, cta, glass = false, labels = defaultLabels }: CaseFeatureBlock) {
  const [lead, ...rest] = cases;
  return (
    <section aria-labelledby="cases-title" className="bg-[var(--paper)]">
      <div className="mx-auto max-w-[90rem] px-5 pb-28 sm:px-8 lg:pb-40">
        <div className="flex items-end justify-between gap-6 border-t border-foreground pt-6">
          <h2 id="cases-title" className="font-display text-[clamp(2.5rem,5vw,4.5rem)] font-medium leading-[0.95] tracking-[-0.015em]">
            {heading}
          </h2>
          <Link
            href={cta.href}
            className="group mb-2 hidden items-center gap-2 text-[16px] text-[var(--link)] underline decoration-[var(--link)]/30 underline-offset-[6px] hover:decoration-[var(--link)] sm:inline-flex"
          >
            {cta.label}
            <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Lead case */}
        <Reveal>
          <Link href={lead.href} className="group mt-12 block">
            <div className={cn("relative aspect-[16/9] overflow-hidden bg-white sm:aspect-[20/9]", glass && "rounded-[32px]")}>
              <Image
                src={lead.media.src!}
                alt={lead.media.alt}
                fill
                sizes="100vw"
                className="object-contain transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-[1.02]"
              />
              {glass && <CaseChip label={labels.viewCase} />}
            </div>
            <div className="mt-6 grid gap-4 lg:grid-cols-12 lg:gap-8">
              <div className="lg:col-span-4">
                <CaseMeta c={lead} />
              </div>
              <div className="lg:col-span-7 lg:col-start-6">
                <h3 className="font-display text-[clamp(1.75rem,2.8vw,2.5rem)] font-medium leading-[1.05] decoration-1 underline-offset-[6px] group-hover:underline">
                  {lead.title}
                </h3>
                <p className="mt-4 max-w-[60ch] text-[17px] leading-relaxed text-[#2a333b]">{lead.summary}</p>
              </div>
            </div>
          </Link>
        </Reveal>

        {/* Following cases */}
        <ul className="mt-20 grid gap-14 md:grid-cols-2 md:gap-8">
          {rest.map((c, i) => (
            <li key={c.slug}>
              <Reveal delay={i * 0.1}>
                <Link href={c.href} className="group block">
                  <div className={cn("relative aspect-[16/9] overflow-hidden bg-white", glass && "rounded-[28px]")}>
                    <Image
                      src={c.media.src!}
                      alt={c.media.alt}
                      fill
                      sizes="(min-width: 768px) 50vw, 100vw"
                      className="object-contain transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-[1.02]"
                    />
                    {glass && <CaseChip label={labels.viewCase} />}
                  </div>
                  <div className="mt-5">
                    <CaseMeta c={c} />
                    <h3 className="mt-2 font-display text-[1.75rem] font-medium leading-[1.08] decoration-1 underline-offset-[6px] group-hover:underline">
                      {c.title}
                    </h3>
                  </div>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
        <Link
          href={cta.href}
          className="mt-12 inline-flex items-center gap-2 text-[16px] text-[var(--link)] underline underline-offset-[6px] sm:hidden"
        >
          {cta.label}
          <ArrowRight aria-hidden className="size-4" />
        </Link>
      </div>
    </section>
  );
}
