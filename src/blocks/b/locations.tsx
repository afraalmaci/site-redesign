import Link from "next/link";
import type { LocationsBlock } from "@/types/blocks";
import { Reveal } from "@/components/shared/motion";

export function LocationsB({ eyebrow, heading, intro, groups, cta }: LocationsBlock) {
  return (
    <section aria-labelledby="locations-b-title" className="bg-foreground text-background">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-28">
        <div className="grid gap-8 lg:grid-cols-12">
          <p className="font-mono text-[12px] uppercase tracking-[0.1em] text-[#b9b6ad] lg:col-span-3">{eyebrow}</p>
          <div className="lg:col-span-9">
            <h2 id="locations-b-title" className="text-3xl font-semibold leading-[1.05] tracking-[-0.03em] sm:text-5xl">
              {heading}
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#cfccc3]">{intro}</p>
          </div>
        </div>

        <div className="mt-16 grid gap-10 md:grid-cols-3 md:gap-6">
          {groups.map((g, gi) => (
            <Reveal key={g.label} delay={gi * 0.08}>
              <h3 className="border-b border-[#f5f4f0]/40 pb-3 font-mono text-[12px] uppercase tracking-[0.1em]">
                {g.label} <span className="text-[#b9b6ad]">({g.cities.length})</span>
              </h3>
              <ul className="mt-2">
                {g.cities.map((c) => (
                  <li
                    key={c.name}
                    className="flex items-baseline justify-between border-b border-[#f5f4f0]/15 py-2.5 text-lg"
                  >
                    {c.name}
                    <span className="font-mono text-[12px] text-[#b9b6ad]">{c.country}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
        {cta && (
          <Link
            href={cta.href}
            className="mt-12 inline-flex h-12 items-center bg-background px-5 font-mono text-[13px] uppercase tracking-[0.08em] text-foreground transition-colors hover:bg-signal-strong"
          >
            {cta.label}
          </Link>
        )}
      </div>
    </section>
  );
}
