"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { LiquidGlass } from "@/components/glass/liquid-glass";
import { ChipRow } from "@/components/ui/chip-row";
import { CaseVisual } from "@/components/cases/case-visual";
import type { CasesPageText } from "@/lib/cases-page";
import type { CaseStudy } from "@/types/blocks";
import { fmt } from "@/lib/labels";
import { cn } from "@/lib/utils";
import { useQueryParams } from "@/lib/use-query-param";

export type BoardCase = { case: CaseStudy; services: string[] };

function Meta({ c }: { c: CaseStudy }) {
  return (
    <p className="text-[15px] text-muted-foreground">
      <span className="font-medium text-foreground">{c.client}</span> · {c.sector}
    </p>
  );
}

/** Featured case + grid, filtered by service; the filter lives in the URL (?service=). */
export function CaseBoard({
  items,
  services,
  text,
}: {
  items: BoardCase[];
  services: { slug: string; title: string }[];
  text: CasesPageText;
}) {
  const query = useQueryParams();
  const service = query.get("service");
  const set = (value: string) => query.set({ service: value });

  // Only offer services that have cases.
  const used = services.filter((s) => items.some((i) => i.services.includes(s.slug)));
  const shown = items.filter((i) => !service || i.services.includes(service));
  const [lead, ...rest] = shown;
  const options = [{ slug: "", title: text.filterAll }, ...used];

  return (
    <div>
      <ChipRow>
        <LiquidGlass tone="light" role="group" aria-label={text.filterLabel} className="inline-flex gap-1 p-1.5 sm:flex-wrap">
          {options.map((o) => {
            const active = service === o.slug;
            return (
              <button
                key={o.slug || "all"}
                type="button"
                aria-pressed={active}
                onClick={() => set(o.slug)}
                className={cn(
                  "shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-[15px] transition-colors",
                  active ? "bg-[var(--ink)] text-white" : "text-[#0b1620]/80 hover:bg-[#0b1620]/5",
                )}
              >
                {o.title}
              </button>
            );
          })}
        </LiquidGlass>
      </ChipRow>
      <p aria-live="polite" className="mt-6 text-[15px] text-muted-foreground">
        {fmt(text.count, { n: shown.length })}
      </p>

      {lead && (
        <Link href={lead.case.href} className="group mt-8 grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="relative aspect-[16/9] overflow-hidden rounded-[32px] bg-white lg:col-span-8">
            <CaseVisual c={lead.case} sizes="(min-width: 1024px) 60vw, 100vw" priority />
          </div>
          <div className="lg:col-span-4">
            <Meta c={lead.case} />
            <h2 className="mt-3 font-display text-[clamp(1.875rem,3vw,2.75rem)] font-medium leading-[1.03] decoration-2 underline-offset-[8px] group-hover:underline">
              {lead.case.title}
            </h2>
            <p className="mt-4 text-[17px] leading-relaxed text-[#2a333b]">{lead.case.summary}</p>
            <span className="mt-6 inline-flex items-center gap-2 text-[16px] font-medium text-[var(--link)]">
              {text.readCase}
              <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
            </span>
          </div>
        </Link>
      )}

      {rest.length > 0 && (
        <ul className="mt-20 grid gap-x-8 gap-y-14 md:grid-cols-2 xl:grid-cols-3">
          {rest.map(({ case: c }) => (
            <li key={c.slug}>
              <Link href={c.href} className="group block">
                <div className="relative aspect-[16/10] overflow-hidden rounded-[28px] bg-white">
                  <CaseVisual c={c} sizes="(min-width: 1280px) 30vw, (min-width: 768px) 50vw, 100vw" />
                </div>
                <div className="mt-5">
                  <Meta c={c} />
                  <h3 className="mt-2 font-display text-[1.625rem] font-medium leading-[1.1] decoration-1 underline-offset-[6px] group-hover:underline">
                    {c.title}
                  </h3>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {c.highlights.map((h) => (
                      <li key={h} className="rounded-full border border-[#0b1620]/15 px-3 py-1 text-[13px] text-[#2a333b]">
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
