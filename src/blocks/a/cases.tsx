import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { CasesBlock } from "@/types/blocks";
import { RevealLi } from "@/components/shared/motion";
import { PlaceholderImage } from "@/components/shared/placeholder-image";

export function CasesA({ eyebrow, heading, intro, cases, cta }: CasesBlock) {
  return (
    <section aria-labelledby="cases-a-title" className="border-t border-line bg-surface">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-32">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-[13px] uppercase tracking-[0.14em] text-signal">{eyebrow}</p>
            <h2 id="cases-a-title" className="mt-4 text-3xl font-medium leading-tight tracking-[-0.02em] sm:text-5xl">
              {heading}
            </h2>
            {intro && <p className="mt-6 text-lg leading-relaxed text-muted-foreground">{intro}</p>}
          </div>
          <Link href={cta.href} className="group inline-flex items-center gap-2 font-medium text-signal">
            {cta.label}
            <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <ul className="mt-14 grid gap-6 md:grid-cols-3">
          {cases.slice(0, 3).map((c, i) => (
            <RevealLi key={c.slug} delay={i * 0.08} className="h-full">
                <Link
                  href={c.href}
                  className="group flex h-full flex-col overflow-hidden rounded-md border border-line bg-background transition-colors hover:border-signal/50"
                >
                  <div className="overflow-hidden">
                    <PlaceholderImage
                      media={c.media}
                      tone="dark"
                      className="aspect-[4/3] transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <p className="font-mono text-[12px] uppercase tracking-[0.12em] text-muted-foreground">
                      {c.client} · {c.sector}
                    </p>
                    <h3 className="mt-3 text-xl font-medium leading-snug tracking-[-0.01em]">{c.title}</h3>
                    <ul className="mt-auto flex flex-wrap gap-2 pt-6">
                      {c.highlights.map((h) => (
                        <li key={h} className="rounded-sm bg-secondary px-2 py-1 font-mono text-[12px] text-signal">
                          {h}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Link>
            </RevealLi>
          ))}
        </ul>
      </div>
    </section>
  );
}
