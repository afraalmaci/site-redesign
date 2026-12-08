"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { LiquidGlass } from "@/components/glass/liquid-glass";
import { ChipRow } from "@/components/ui/chip-row";
import { NewsVisual } from "@/components/news/news-visual";
import type { NewsPageText } from "@/lib/news-page";
import { fmt } from "@/lib/labels";
import { cn } from "@/lib/utils";
import { useQueryParams } from "@/lib/use-query-param";
import type { Media } from "@/types/blocks";

export type NewsCard = { slug: string; href: string; title: string; excerpt: string; date: string; dateLabel: string; year: string; group: string; media: Media | null };

/** Article grid, filtered by year (?year=); every card is in the server HTML. */
export function NewsBoard({ items, groups, text }: { items: NewsCard[]; groups: { key: string; label: string }[]; text: NewsPageText }) {
  const query = useQueryParams();
  const year = groups.some((g) => g.key === query.get("year")) ? query.get("year") : "";
  const shown = items.filter((i) => !year || i.group === year);

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <ChipRow>
          <LiquidGlass tone="light" role="group" aria-label={text.eyebrow} className="inline-flex gap-1 p-1.5 sm:flex-wrap">
            {[{ key: "", label: text.filterAll }, ...groups].map((g) => {
              const on = year === g.key;
              return (
                <button
                  key={g.key || "all"}
                  type="button"
                  aria-pressed={on}
                  onClick={() => query.set({ year: g.key })}
                  className={cn("relative shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-[15px] transition-colors duration-300", on ? "text-white" : "text-[#0b1620]/80 hover:text-[#0b1620]")}
                >
                  {on && (
                    <motion.span
                      layoutId="news-year-pill"
                      aria-hidden
                      className="absolute inset-0 rounded-full bg-[var(--ink)]"
                      transition={{ type: "spring", stiffness: 420, damping: 36 }}
                    />
                  )}
                  <span className="relative">{g.label}</span>
                </button>
              );
            })}
          </LiquidGlass>
        </ChipRow>
        <p aria-live="polite" className="text-[15px] text-muted-foreground">
          {fmt(text.count, { count: shown.length })}
        </p>
      </div>

      <ul className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-2 xl:grid-cols-3">
        {items.map((n) => (
          <li key={n.slug} hidden={!!year && n.group !== year} className="animate-in fade-in duration-500 motion-reduce:animate-none">
            <Link href={n.href} className="group flex h-full flex-col">
              <div className="relative aspect-[16/10] overflow-hidden rounded-[28px] bg-white ring-1 ring-[#0b1620]/8">
                <NewsVisual media={n.media} year={n.year} sizes="(min-width: 1280px) 30vw, (min-width: 768px) 50vw, 100vw" />
              </div>
              <time dateTime={n.date} className="mt-5 font-mono text-[13px] uppercase tracking-wider text-[var(--link)]">
                {n.dateLabel}
              </time>
              <h3 className="mt-2 font-display text-[1.5rem] font-medium leading-[1.12] decoration-1 underline-offset-[6px] group-hover:underline">
                {n.title}
              </h3>
              {n.excerpt && <p className="mt-3 line-clamp-3 text-[16px] leading-relaxed text-[#2a333b]">{n.excerpt}</p>}
              <span className="mt-4 inline-flex items-center gap-2 text-[15px] font-medium text-[var(--link)]">
                {text.readMore}
                <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
