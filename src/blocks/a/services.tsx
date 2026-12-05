import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ServicesBlock } from "@/types/blocks";
import { RevealLi } from "@/components/shared/motion";

export function ServicesA({ eyebrow, heading, intro, services }: ServicesBlock) {
  return (
    <section aria-labelledby="services-a-title">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-32">
        <div className="max-w-3xl">
          <p className="font-mono text-[13px] uppercase tracking-[0.14em] text-signal">{eyebrow}</p>
          <h2 id="services-a-title" className="mt-4 text-3xl font-medium leading-tight tracking-[-0.02em] sm:text-5xl">
            {heading}
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">{intro}</p>
        </div>

        <ol className="mt-16 border-t border-line">
          {services.map((s, i) => (
            <RevealLi key={s.slug} delay={i * 0.04} className="group relative border-b border-line">
                {/* signal underline grows on hover/focus */}
                <span
                  aria-hidden
                  className="absolute bottom-[-1px] left-0 h-px w-0 bg-signal transition-[width] duration-500 ease-[var(--ease-out-expo)] group-focus-within:w-full group-hover:w-full"
                />
                <Link
                  href={s.href}
                  className="grid gap-4 py-8 md:grid-cols-12 md:items-baseline md:gap-8 lg:py-10"
                >
                  <span className="font-mono text-sm text-muted-foreground md:col-span-1">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="flex items-center justify-between gap-4 md:col-span-4">
                    <span className="text-2xl font-medium tracking-[-0.02em] transition-colors group-hover:text-signal sm:text-3xl">
                      {s.title}
                    </span>
                    <ArrowUpRight
                      aria-hidden
                      className="size-5 shrink-0 text-muted-foreground transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-signal md:hidden"
                    />
                  </span>
                  <span className="md:col-span-6">
                    <span className="block leading-relaxed text-muted-foreground">{s.summary}</span>
                    <span className="mt-4 flex flex-wrap gap-2">
                      {s.capabilities.slice(0, 4).map((c) => (
                        <span
                          key={c}
                          className="rounded-sm border border-line px-2 py-1 font-mono text-[12px] text-muted-foreground"
                        >
                          {c}
                        </span>
                      ))}
                    </span>
                  </span>
                  <ArrowUpRight
                    aria-hidden
                    className="hidden size-6 justify-self-end text-muted-foreground transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-signal md:col-span-1 md:block"
                  />
                </Link>
            </RevealLi>
          ))}
        </ol>
      </div>
    </section>
  );
}
