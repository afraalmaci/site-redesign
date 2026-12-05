"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";
import type { ServicesShowcaseBlock } from "@/types/blocks";
import { LiquidGlass } from "@/components/glass/liquid-glass";
import { cn } from "@/lib/utils";
import { defaultLabels, moreAbout } from "@/lib/labels";

/**
 * Sticky photograph on the left that changes with the service you're reading
 * on the right. On mobile each service shows its own photo inline.
 */
export function ServicesShowcase({ heading, intro, items, glass = false, labels = defaultLabels }: ServicesShowcaseBlock) {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLLIElement | null)[]>([]);
  const reduce = useReducedMotion();

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.index));
        });
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  const current = items[active];

  return (
    <section aria-labelledby="services-title" className="border-t border-line bg-[var(--paper)]">
      <div className="mx-auto max-w-[90rem] px-5 py-24 sm:px-8 lg:py-36">
        <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
          <h2
            id="services-title"
            className="font-display text-[clamp(2.5rem,5vw,4.5rem)] font-medium leading-[0.95] tracking-[-0.015em] lg:col-span-5"
          >
            {heading}
          </h2>
          <p className="max-w-xl text-lg leading-relaxed text-muted-foreground lg:col-span-6 lg:col-start-7 lg:pt-3">
            {intro}
          </p>
        </div>

        <div className="mt-16 grid gap-8 lg:mt-24 lg:grid-cols-12">
          {/* Sticky photo (desktop) */}
          <div className="hidden lg:col-span-5 lg:block">
            <div className="sticky top-28">
              <div className={cn("relative aspect-[4/5] overflow-hidden bg-[var(--ink)]", glass && "rounded-[32px]")}>
                <AnimatePresence initial={false} mode="popLayout">
                  <motion.div
                    key={current.service.slug}
                    initial={{ opacity: 0, scale: reduce ? 1 : 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: reduce ? 0.01 : 0.7, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={current.media.src!}
                      alt={current.media.alt}
                      fill
                      sizes="40vw"
                      className={current.media.width && current.media.width > (current.media.height ?? 0) * 1.6 ? "object-contain p-8 bg-white" : "object-cover"}
                    />
                  </motion.div>
                </AnimatePresence>
                {glass && (
                  <LiquidGlass
                    tone="dark"
                    aria-hidden
                    className="absolute bottom-4 left-4 right-4 flex items-center justify-between px-5 py-3 text-[15px]"
                  >
                    <span className="font-medium">{current.service.title}</span>
                    <span className="tabular-nums text-white/75">
                      {active + 1} / {items.length}
                    </span>
                  </LiquidGlass>
                )}
              </div>
              {!glass && (
                <p className="mt-3 flex justify-between text-sm text-muted-foreground" aria-hidden>
                  <span>{current.service.title}</span>
                  <span className="tabular-nums">
                    {active + 1} / {items.length}
                  </span>
                </p>
              )}
            </div>
          </div>

          {/* Services */}
          <ol className="lg:col-span-6 lg:col-start-7">
            {items.map(({ service, media }, i) => (
              <li
                key={service.slug}
                ref={(el) => {
                  refs.current[i] = el;
                }}
                data-index={i}
                className="border-t border-line py-10 first:border-t-0 first:pt-0 lg:py-16"
              >
                <div className={cn("relative mb-6 aspect-[3/2] overflow-hidden bg-[var(--paper-2)] lg:hidden", glass && "rounded-[24px]")}>
                  <Image src={media.src!} alt={media.alt} fill sizes="100vw" className="object-cover" />
                  {glass && (
                    <LiquidGlass tone="dark" aria-hidden className="absolute bottom-3 left-3 px-4 py-2 text-sm tabular-nums">
                      {i + 1} / {items.length}
                    </LiquidGlass>
                  )}
                </div>
                <h3
                  className={`font-display text-[clamp(1.9rem,3vw,2.75rem)] font-medium leading-none tracking-[-0.01em] transition-colors duration-500 ${
                    i === active ? "text-foreground" : "lg:text-[#6e747a]"
                  }`}
                >
                  {service.title}
                </h3>
                <p className="mt-5 max-w-[56ch] text-[17px] leading-relaxed text-[#2a333b]">{service.summary}</p>
                <p className="mt-4 max-w-[56ch] text-[15px] leading-relaxed text-muted-foreground">
                  {service.capabilities.join(", ")}.
                </p>
                <Link
                  href={service.href}
                  className="group mt-6 inline-flex items-center gap-2 text-[16px] text-[var(--link)] underline decoration-[var(--link)]/30 underline-offset-[6px] hover:decoration-[var(--link)]"
                >
                  {moreAbout(labels, service.title)}
                  <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
