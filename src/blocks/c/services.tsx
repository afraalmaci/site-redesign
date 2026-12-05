import Link from "next/link";
import { ArrowUpRight, CircuitBoard, Cpu, PenTool, ShieldCheck, Users, Wrench, type LucideIcon } from "lucide-react";
import type { ServicesBlock } from "@/types/blocks";
import { RevealLi } from "@/components/shared/motion";

/** Icon per service slug. Later: a Payload `select` field on the Service collection. */
const icons: Record<string, LucideIcon> = {
  "product-design": PenTool,
  development: Cpu,
  consultancy: Users,
  "test-certification": ShieldCheck,
  "pcb-assembly": CircuitBoard,
  "service-maintenance": Wrench,
};

export function ServicesC({ eyebrow, heading, intro, services }: ServicesBlock) {
  return (
    <section aria-labelledby="services-c-title">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-32">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-medium uppercase tracking-[0.14em] text-signal">{eyebrow}</p>
          <h2 id="services-c-title" className="mt-4 font-display text-4xl leading-[1.05] text-brand sm:text-6xl">
            {heading}
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">{intro}</p>
        </div>

        <ul className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => {
            const Icon = icons[s.slug] ?? Cpu;
            return (
              <RevealLi key={s.slug} delay={(i % 3) * 0.08} className="h-full">
                <Link
                  href={s.href}
                  className="group flex h-full flex-col rounded-[1.5rem] border border-line bg-surface p-7 transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-transparent hover:shadow-[0_24px_48px_-24px_rgb(9_39_80/0.35)]"
                >
                  <span className="flex items-start justify-between">
                    <span className="flex size-12 items-center justify-center rounded-2xl bg-secondary text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                      <Icon aria-hidden className="size-6" strokeWidth={1.6} />
                    </span>
                    <ArrowUpRight
                      aria-hidden
                      className="size-5 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand"
                    />
                  </span>
                  <h3 className="mt-8 text-xl font-semibold text-brand">{s.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{s.summary}</p>
                </Link>
              </RevealLi>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
