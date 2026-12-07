"use client";

import Image from "next/image";
import { useDeferredValue, useId, useMemo, useState } from "react";
import { Search } from "lucide-react";
import { fmt } from "@/lib/labels";

export type ReferenceLogo = { id: number; name: string; src: string };

/** Accent- and case-insensitive, so "drager" finds Dräger. */
const fold = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase();

/**
 * All client logos in a grid, with a search box. The logos are shown in grey
 * so the mix of colour and grey logos reads as one wall; hover shows the colour.
 */
export function ReferenceGrid({
  items,
  labels,
}: {
  items: ReferenceLogo[];
  labels: { search: string; count: string; countOne: string; none: string };
}) {
  const [query, setQuery] = useState("");
  const deferred = useDeferredValue(query);
  const inputId = useId();
  const shown = useMemo(() => {
    const q = fold(deferred.trim());
    if (!q) return items;
    // Names (or one of their words) starting with the query come first, then other matches.
    const rank = (name: string) => {
      const n = fold(name);
      if (n.startsWith(q) || n.split(/[\s&+./-]+/).some((w) => w.startsWith(q))) return 0;
      return n.includes(q) ? 1 : -1;
    };
    const hits = items.map((r) => ({ r, k: rank(r.name) })).filter((x) => x.k >= 0);
    return [...hits.filter((x) => x.k === 0), ...hits.filter((x) => x.k === 1)].map((x) => x.r);
  }, [items, deferred]);

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="w-full sm:max-w-md">
          <label htmlFor={inputId} className="text-[15px] text-muted-foreground">
            {labels.search}
          </label>
          <div className="relative mt-2">
            <Search aria-hidden className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" />
            <input
              id={inputId}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              autoComplete="off"
              className="h-14 w-full rounded-full border border-[#0b1620]/20 bg-white pl-12 pr-5 text-[17px] text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-[var(--link)] focus-visible:ring-2 focus-visible:ring-[var(--link)]/30"
            />
          </div>
        </div>
        <p aria-live="polite" className="font-mono text-[14px] text-muted-foreground">
          {shown.length === 0
            ? fmt(labels.none, { query: deferred.trim() })
            : shown.length === 1
              ? labels.countOne
              : fmt(labels.count, { count: shown.length })}
        </p>
      </div>

      <ul className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-6">
        {shown.map((r) => (
          <li key={r.id} className="group relative aspect-[2/1] overflow-hidden rounded-2xl border border-[#0b1620]/10 bg-white">
            <Image
              src={r.src}
              alt={r.name}
              title={r.name}
              fill
              unoptimized
              sizes="(min-width: 1280px) 16vw, (min-width: 768px) 25vw, 50vw"
              className="object-contain p-3 opacity-75 grayscale transition duration-300 group-hover:opacity-100 group-hover:grayscale-0"
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
