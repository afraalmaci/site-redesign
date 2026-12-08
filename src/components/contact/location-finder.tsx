"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import { N, land, toX, toY } from "@/components/about/map-grid";
import { LiquidGlass } from "@/components/glass/liquid-glass";
import { ChipRow } from "@/components/ui/chip-row";
import type { ContactPageText } from "@/lib/contact-page";
import { fmt } from "@/lib/labels";
import { cn } from "@/lib/utils";
import { useQueryParams } from "@/lib/use-query-param";

export type UnitType = "development" | "consultancy" | "lab" | "partner";
export type FinderUnit = {
  id: string;
  name: string;
  type: UnitType;
  address: string | null;
  phone: string | null;
  person: { name: string; email: string } | null;
};
/** `slug` is the city's key (used in ?city=); `href` its page in this language. */
export type FinderCity = { slug: string; href: string; city: string; country: string; lat: number; lon: number; units: FinderUnit[] };

const dot: Record<UnitType, string> = {
  development: "bg-[#5fd8ff]",
  consultancy: "bg-white",
  lab: "bg-[#7a8a96]",
  partner: "bg-[#e0b93a]",
};
const tel = (p: string) => `tel:${p.replace(/\(0\)/g, "").replace(/[^\d+]/g, "")}`;
const EASE = [0.22, 1, 0.36, 1] as const;

/** Square view box around the given cities (the whole map when none or all). */
function frame(cities: FinderCity[], all: boolean) {
  if (all || !cities.length) return { x: 0, y: 0, s: N };
  const xs = cities.map((c) => toX(c.lon));
  const ys = cities.map((c) => toY(c.lat));
  const s = Math.min(N, Math.max(22, Math.max(...xs) - Math.min(...xs) + 14, Math.max(...ys) - Math.min(...ys) + 14));
  const clamp = (v: number) => Math.min(Math.max(v, 0), N - s);
  return { x: clamp((Math.min(...xs) + Math.max(...xs)) / 2 - s / 2), y: clamp((Math.min(...ys) + Math.max(...ys)) / 2 - s / 2), s };
}

/**
 * Map + city list + detail panel. City (?city=) and country (?country=) live in
 * the URL; picking a country zooms the map to it. Every city's details are in
 * the server HTML; only the active one shows.
 */
export function LocationFinder({
  cities,
  countries,
  defaultCity,
  text,
}: {
  cities: FinderCity[];
  countries: string[];
  defaultCity: string;
  text: ContactPageText;
}) {
  const query = useQueryParams();
  const reduce = useReducedMotion();
  const [hover, setHover] = useState("");
  const country = countries.includes(query.get("country")) ? query.get("country") : "";
  const visible = cities.filter((c) => !country || c.country === country);
  const pick = (slug: string) => visible.find((c) => c.slug === slug)?.slug;
  const active = pick(query.get("city")) ?? pick(defaultCity) ?? visible[0]?.slug;
  const select = (slug: string) => query.set({ city: slug });
  const typeLabel = { development: text.unitDevelopment, consultancy: text.unitConsultancy, lab: text.unitLab, partner: text.unitPartner };

  const view = frame(visible, !country);
  const k = view.s / N; // keeps markers the same size on screen while zoomed
  const viewBox = `${view.x} ${view.y} ${view.s} ${view.s}`;
  const zoom = { duration: reduce ? 0 : 0.9, ease: EASE };

  return (
    <div>
      <ChipRow>
        <LiquidGlass tone="light" role="group" aria-label={text.locationsHeading} className="inline-flex gap-1 p-1.5 sm:flex-wrap">
          {["", ...countries].map((c) => {
            const on = country === c;
            return (
              <button
                key={c || "all"}
                type="button"
                aria-pressed={on}
                onClick={() => query.set({ country: c, city: "" })}
                className={cn("relative shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-[15px] transition-colors duration-300", on ? "text-white" : "text-[#0b1620]/80 hover:text-[#0b1620]")}
              >
                {on && (
                  <motion.span
                    layoutId="country-pill"
                    aria-hidden
                    className="absolute inset-0 rounded-full bg-[var(--ink)]"
                    transition={{ type: "spring", stiffness: 420, damping: 36 }}
                  />
                )}
                <span className="relative">{c || text.filterAll}</span>
              </button>
            );
          })}
        </LiquidGlass>
      </ChipRow>

      <div className="mt-8 grid overflow-hidden rounded-[32px] bg-[var(--ink)] text-white lg:h-[760px] lg:grid-cols-2">
        {/* Map: a mouse shortcut; the city list is the accessible control. */}
        <div className="relative isolate aspect-square lg:aspect-auto lg:h-full" onMouseLeave={() => setHover("")}>
          <motion.svg viewBox={`0 0 ${N} ${N}`} initial={false} animate={{ viewBox }} transition={zoom} className="absolute inset-0 size-full" aria-hidden>
            {land.map(([x, y]) => (
              <circle key={`${x}-${y}`} cx={x + 0.5} cy={y + 0.5} r={0.3} fill="#ffffff" fillOpacity={0.16} />
            ))}
          </motion.svg>
          {/* Soft edge, independent of the zoom. */}
          <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(closest-side,transparent_62%,var(--ink))]" />
          <motion.svg
            viewBox={`0 0 ${N} ${N}`}
            initial={false}
            animate={{ viewBox }}
            transition={zoom}
            className="absolute inset-0 size-full"
            aria-hidden
          >
            <defs>
              <radialGradient id="find-glow">
                <stop offset="0" stopColor="#5fd8ff" stopOpacity="0.6" />
                <stop offset="1" stopColor="#5fd8ff" stopOpacity="0" />
              </radialGradient>
            </defs>
            {cities.map((c) => {
              const on = c.slug === active;
              const lit = on || c.slug === hover;
              const labelled = c.slug === (hover || active);
              const shown = visible.some((v) => v.slug === c.slug);
              return (
                <g key={c.slug} transform={`translate(${toX(c.lon)} ${toY(c.lat)})`}>
                  <g
                    onClick={shown ? () => select(c.slug) : undefined}
                    onMouseEnter={shown ? () => setHover(c.slug) : undefined}
                    style={{ transform: `scale(${k})`, transition: reduce ? undefined : "transform 0.9s cubic-bezier(0.22,1,0.36,1), opacity 0.4s" }}
                    className={cn(shown ? "cursor-pointer" : "pointer-events-none opacity-15")}
                  >
                    <circle r={lit ? 2.8 : 1.9} fill="url(#find-glow)" className="transition-all duration-300" />
                    {on && !reduce && (
                      <circle
                        r={1}
                        fill="none"
                        stroke="#5fd8ff"
                        strokeWidth={0.16}
                        className="animate-ping"
                        style={{ transformBox: "fill-box", transformOrigin: "center", animationDuration: "1.8s" }}
                      />
                    )}
                    {on && <circle r={1.05} fill="none" stroke="#ffffff" strokeWidth={0.14} />}
                    <circle r={lit ? 0.62 : 0.48} fill={on ? "#ffffff" : "#5fd8ff"} className="transition-all duration-300" />
                    <circle r={0.85} fill="transparent" />
                    <text
                      y={-1.7}
                      textAnchor="middle"
                      fontSize={1.6}
                      fill="#ffffff"
                      className={cn("select-none transition-opacity duration-200", labelled ? "opacity-100" : "opacity-0")}
                      style={{ paintOrder: "stroke", stroke: "#0b1620", strokeWidth: 0.5 }}
                    >
                      {c.city}
                    </text>
                  </g>
                </g>
              );
            })}
          </motion.svg>
        </div>

        <div className="flex min-h-0 flex-col border-t border-white/10 lg:border-l lg:border-t-0">
          <ul className="grid shrink-0 grid-cols-2 gap-x-1.5 p-4 sm:grid-cols-3" onMouseLeave={() => setHover("")}>
            {visible.map((c) => {
              const on = c.slug === active;
              return (
                <li key={c.slug}>
                  <button
                    type="button"
                    aria-pressed={on}
                    aria-controls="city-detail"
                    onClick={() => select(c.slug)}
                    onMouseEnter={() => setHover(c.slug)}
                    onFocus={() => setHover(c.slug)}
                    onBlur={() => setHover("")}
                    className={cn(
                      "relative flex w-full items-center justify-between gap-2 rounded-full px-3.5 py-1.5 text-left text-[15px] transition-colors duration-300",
                      on ? "text-[var(--ink)]" : hover === c.slug ? "bg-white/10 text-white" : "text-white/80",
                    )}
                  >
                    {on && (
                      <motion.span
                        layoutId="city-pill"
                        aria-hidden
                        className="absolute inset-0 rounded-full bg-white"
                        transition={{ type: "spring", stiffness: 420, damping: 36 }}
                      />
                    )}
                    <span className="relative truncate">{c.city}</span>
                    {c.units.length > 1 && (
                      <span className={cn("relative font-mono text-[12px]", on ? "text-[var(--ink)]/60" : "text-white/45")}>{c.units.length}</span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>

          <div id="city-detail" aria-live="polite" className="min-h-0 flex-1 overflow-y-auto border-t border-white/10 p-6 [scrollbar-width:thin] sm:px-8 sm:py-7">
            {cities.map((c) => (
              <div key={c.slug} hidden={c.slug !== active}>
                <p className="font-mono text-[13px] uppercase tracking-wider text-[#5fd8ff] animate-in fade-in duration-500 motion-reduce:animate-none">{c.country}</p>
                <div className="mt-1 flex flex-wrap items-end justify-between gap-x-4 gap-y-2">
                  <h3 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] font-medium leading-tight animate-in fade-in slide-in-from-bottom-2 duration-500 motion-reduce:animate-none">
                    {c.city}
                  </h3>
                  <Link
                    href={c.href}
                    className="group mb-1.5 inline-flex items-center gap-1.5 text-[15px] text-[#5fd8ff] underline decoration-[#5fd8ff]/30 underline-offset-4 hover:decoration-[#5fd8ff]"
                  >
                    {fmt(text.cityPage, { city: c.city })}
                    <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
                <ul className="mt-4 divide-y divide-white/10">
                  {c.units.map((u, i) => (
                    <li
                      key={u.id}
                      style={{ animationDelay: `${80 + i * 80}ms` }}
                      className="py-4 animate-in fade-in slide-in-from-bottom-3 fill-mode-both duration-500 first:pt-0 last:pb-0 motion-reduce:animate-none"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                        <p className="text-[17px] font-medium">{u.name}</p>
                        <p className="flex items-center gap-2 text-[13px] text-white/55">
                          <span aria-hidden className={cn("size-2 rounded-full", dot[u.type])} />
                          {typeLabel[u.type]}
                        </p>
                      </div>
                      {u.address ? (
                        <p className="mt-1 text-[15px] leading-snug text-white/65">{u.address.replace(/\n/g, ", ")}</p>
                      ) : (
                        <p className="mt-1 text-[15px] italic text-white/50">{text.addressSoon}</p>
                      )}
                      <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-[15px]">
                        {u.phone && (
                          <a href={tel(u.phone)} className="inline-flex items-center gap-2 hover:text-[#5fd8ff]">
                            <Phone aria-hidden className="size-4 text-white/50" />
                            <span className="sr-only">{text.phone} </span>
                            {u.phone}
                          </a>
                        )}
                        {u.person && (
                          <a href={`mailto:${u.person.email}`} className="inline-flex items-center gap-2 hover:text-[#5fd8ff]">
                            <Mail aria-hidden className="size-4 text-white/50" />
                            <span className="sr-only">{text.email} </span>
                            {u.person.name}
                          </a>
                        )}
                        {u.address && (
                          <a
                            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${u.name}, ${u.address.replace(/\n/g, ", ")}`)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 text-[#5fd8ff] underline decoration-[#5fd8ff]/30 underline-offset-4 hover:decoration-[#5fd8ff]"
                          >
                            <MapPin aria-hidden className="size-4" />
                            {text.directions}
                          </a>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
