import { BadgeCheck } from "lucide-react";
import type { StatsBlock } from "@/types/blocks";
import { CountUp, Reveal } from "@/components/shared/motion";

export function StatsA({ eyebrow, heading, stats, certifications }: StatsBlock) {
  return (
    <section aria-labelledby="stats-a-title" className="border-y border-line bg-surface">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            {eyebrow && (
              <p className="font-mono text-[13px] uppercase tracking-[0.14em] text-signal">{eyebrow}</p>
            )}
            <h2 id="stats-a-title" className="mt-4 text-3xl font-medium leading-tight tracking-[-0.02em] sm:text-4xl">
              {heading}
            </h2>
            <ul className="mt-8 space-y-3">
              {certifications.map((c) => (
                <li key={c.label} className="flex items-start gap-3">
                  <BadgeCheck aria-hidden className="mt-0.5 size-5 shrink-0 text-signal" />
                  <span>
                    <span className="font-medium">{c.label}</span>
                    <span className="block text-sm text-muted-foreground">{c.detail}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <dl className="grid grid-cols-2 gap-px self-start overflow-hidden rounded-md border border-line bg-line lg:col-span-8">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.06} className="bg-surface p-6 sm:p-10">
                <dt className="font-mono text-[12px] uppercase tracking-[0.14em] text-muted-foreground">{s.label}</dt>
                <dd className="mt-3 text-5xl font-medium tracking-[-0.04em] sm:text-7xl">
                  <CountUp value={s.value} suffix={s.suffix} />
                </dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
