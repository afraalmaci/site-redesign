import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { CasesBlock } from "@/types/blocks";
import { RevealLi } from "@/components/shared/motion";

export function CasesB({ eyebrow, heading, intro, cases, cta }: CasesBlock) {
  return (
    <section aria-labelledby="cases-b-title" className="border-t border-foreground">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-28">
        <div className="grid gap-8 lg:grid-cols-12">
          <p className="font-mono text-[12px] uppercase tracking-[0.1em] text-muted-foreground lg:col-span-3">
            {eyebrow}
          </p>
          <div className="lg:col-span-9">
            <h2 id="cases-b-title" className="text-3xl font-semibold leading-[1.05] tracking-[-0.03em] sm:text-5xl">
              {heading}
            </h2>
            {intro && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">{intro}</p>}
          </div>
        </div>

        {/* Column headers (desktop) */}
        <div
          aria-hidden
          className="mt-16 hidden grid-cols-12 gap-6 border-b border-foreground pb-3 font-mono text-[12px] uppercase tracking-[0.08em] text-muted-foreground md:grid"
        >
          <span className="col-span-3">Client</span>
          <span className="col-span-2">Sector</span>
          <span className="col-span-6">Project</span>
          <span className="col-span-1" />
        </div>
        <ul className="mt-8 border-t border-foreground md:mt-0 md:border-t-0">
          {cases.map((c, i) => (
            <RevealLi key={c.slug} delay={i * 0.05} y={8} className="border-b border-line">
              <Link
                href={c.href}
                className="group grid gap-2 py-6 transition-colors hover:bg-surface md:grid-cols-12 md:items-baseline md:gap-6 md:px-2"
              >
                <span className="text-2xl font-semibold tracking-[-0.02em] md:col-span-3">{c.client}</span>
                <span className="font-mono text-[13px] uppercase tracking-[0.06em] text-muted-foreground md:col-span-2">
                  {c.sector}
                </span>
                <span className="md:col-span-6">
                  <span className="block text-lg leading-snug">{c.title}</span>
                  <span className="mt-2 block font-mono text-[12px] text-muted-foreground">
                    {c.services.join(" + ")} — {c.highlights.join(" · ")}
                  </span>
                </span>
                <ArrowRight
                  aria-hidden
                  className="hidden size-5 justify-self-end text-muted-foreground transition-all group-hover:translate-x-1 group-hover:text-signal md:col-span-1 md:block"
                />
              </Link>
            </RevealLi>
          ))}
        </ul>
        <Link
          href={cta.href}
          className="group mt-10 inline-flex items-center gap-3 font-mono text-[13px] uppercase tracking-[0.08em] text-signal underline-offset-4 hover:underline"
        >
          {cta.label}
          <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </section>
  );
}
