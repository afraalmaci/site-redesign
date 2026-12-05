"use client";

import Link from "next/link";
import { useMemo } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { LiquidGlass } from "@/components/glass/liquid-glass";
import type { CareersText } from "@/lib/careers";
import type { JobSummary } from "@/lib/cms/queries";
import { fmt } from "@/lib/labels";
import { cn } from "@/lib/utils";

/** Vacancy list with area and location filters; the filters live in the URL (?track=&city=). */
export function JobBoard({
  jobs,
  tracks,
  text,
  locale,
}: {
  jobs: JobSummary[];
  tracks: { track: string; title: string }[];
  text: CareersText;
  locale: string;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const track = params.get("track") ?? "";
  const city = params.get("city") ?? "";

  const set = (key: "track" | "city", value: string) => {
    // Read the live URL: two quick changes must not overwrite each other.
    const next = new URLSearchParams(window.location.search);
    if (value) next.set(key, value);
    else next.delete(key);
    const qs = next.toString();
    router.replace(`${pathname}${qs ? `?${qs}` : ""}#jobs`, { scroll: false });
  };

  const cities = useMemo(
    () => Array.from(new Set(jobs.map((j) => j.city).filter(Boolean))).sort((a, b) => a.localeCompare(b, locale)),
    [jobs, locale],
  );
  const shown = jobs.filter((j) => (!track || j.track === track) && (!city || j.city === city));
  const trackTitle = Object.fromEntries(tracks.map((t) => [t.track, t.title]));
  const date = new Intl.DateTimeFormat(locale, { month: "short", year: "numeric" });
  const options = [{ track: "", title: text.allTracks }, ...tracks];

  return (
    <div>
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <LiquidGlass tone="light" role="group" aria-label={text.filterTrack} className="inline-flex flex-wrap gap-1 p-1.5 self-start">
          {options.map((o) => {
            const active = track === o.track;
            return (
              <button
                key={o.track || "all"}
                type="button"
                aria-pressed={active}
                onClick={() => set("track", o.track)}
                className={cn(
                  "rounded-full px-4 py-2 text-[15px] transition-colors",
                  active ? "bg-[var(--ink)] text-white" : "text-[#0b1620]/80 hover:bg-[#0b1620]/5",
                )}
              >
                {o.title}
              </button>
            );
          })}
        </LiquidGlass>
        <label className="flex items-center gap-3 text-[15px]">
          <span className="text-muted-foreground">{text.filterLocation}</span>
          <select
            value={city}
            onChange={(e) => set("city", e.target.value)}
            className="h-11 rounded-full border border-[#0b1620]/15 bg-white px-4 text-[15px] outline-none focus-visible:ring-2 focus-visible:ring-[#00a3cc]"
          >
            <option value="">{text.allLocations}</option>
            {cities.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </label>
      </div>

      <p aria-live="polite" className="mt-8 text-[15px] text-muted-foreground">
        {fmt(text.positionsCount, { n: shown.length })}
      </p>

      {shown.length ? (
        <ul className="mt-3 border-b border-[#0b1620]/15">
          {shown.map((j) => (
            <li key={j.id} className="border-t border-[#0b1620]/15">
              <Link
                href={`/${locale}/careers/${j.slug}`}
                className="group -mx-4 grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-1 rounded-2xl px-4 py-6 transition-colors hover:bg-white sm:grid-cols-[1fr_12rem_auto]"
              >
                <span>
                  <span className="block font-display text-[clamp(1.25rem,2vw,1.625rem)] font-medium leading-tight decoration-1 underline-offset-[5px] group-hover:underline">
                    {j.title}
                  </span>
                  <span className="mt-1.5 block text-[15px] text-muted-foreground">
                    {j.city} · {trackTitle[j.track] ?? j.track}
                    {j.language !== locale && (
                      <span lang="en" className="ml-2 rounded-full border border-[#0b1620]/15 px-2 py-0.5 text-[12px] font-medium uppercase tracking-wide">
                        {j.language}
                      </span>
                    )}
                  </span>
                </span>
                <span className="hidden text-[15px] text-muted-foreground sm:block">{date.format(new Date(j.publishedAt))}</span>
                <ArrowRight aria-hidden className="size-5 transition-transform group-hover:translate-x-1" />
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-6 rounded-3xl bg-white px-6 py-8 text-[17px]">
          {text.noResults}{" "}
          <a href="#open-application" className="text-[var(--link)] underline underline-offset-4">
            {text.openHeading}
          </a>
        </p>
      )}
    </div>
  );
}
