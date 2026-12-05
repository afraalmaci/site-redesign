"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { HeroBlock } from "@/types/blocks";
import { EASE_OUT, MaskLines, motion, useReducedMotion } from "@/components/shared/motion";
import { PlaceholderImage } from "@/components/shared/placeholder-image";

function Hairline({ delay = 0, className = "" }: { delay?: number; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      aria-hidden
      className={`h-px origin-left bg-foreground ${className}`}
      initial={{ scaleX: reduce ? 1 : 0 }}
      animate={{ scaleX: 1 }}
      transition={{ duration: 1.1, delay, ease: EASE_OUT }}
    />
  );
}

export function HeroB({ eyebrow, heading, headingAccent, intro, primaryCta, secondaryCta, media, facts }: HeroBlock) {
  const lines = heading.split("\n");
  return (
    <section aria-labelledby="hero-b-title">
      <div className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:pt-16">
        <div className="flex items-center justify-between font-mono text-[12px] uppercase tracking-[0.1em] text-muted-foreground">
          <span>{eyebrow}</span>
          <span className="hidden sm:inline">EN · FR · DE</span>
        </div>
        <Hairline className="mt-3" />

        <div className="grid gap-12 py-12 lg:grid-cols-12 lg:gap-8 lg:py-16">
          <div className="lg:col-span-8">
            <h1
              id="hero-b-title"
              className="text-[clamp(2.5rem,6.4vw,5.5rem)] font-semibold leading-[0.95] tracking-[-0.045em]"
            >
              <MaskLines lines={lines} />
              {headingAccent && (
                <MaskLines lines={[headingAccent]} delay={0.16} lineClassName="text-signal" />
              )}
            </h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground"
            >
              {intro}
            </motion.p>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.55 }}
              className="mt-10 flex flex-col gap-3 sm:flex-row"
            >
              <Link
                href={primaryCta.href}
                className="group inline-flex h-12 items-center justify-between gap-6 bg-foreground px-5 font-mono text-[13px] uppercase tracking-[0.08em] text-background transition-colors hover:bg-signal"
              >
                {primaryCta.label}
                <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
              </Link>
              {secondaryCta && (
                <Link
                  href={secondaryCta.href}
                  className="inline-flex h-12 items-center border border-foreground px-5 font-mono text-[13px] uppercase tracking-[0.08em] transition-colors hover:bg-foreground hover:text-background"
                >
                  {secondaryCta.label}
                </Link>
              )}
            </motion.div>
          </div>

          {facts && (
            <aside aria-label="Key facts" className="lg:col-span-4 lg:pt-3">
              <p className="font-mono text-[12px] uppercase tracking-[0.1em]">Datasheet</p>
              <Hairline className="mt-2" delay={0.2} />
              <dl>
                {facts.map((f, i) => (
                  <motion.div
                    key={f.label}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 + i * 0.07, duration: 0.5 }}
                    className="grid grid-cols-2 gap-4 border-b border-line py-3"
                  >
                    <dt className="font-mono text-[12px] uppercase tracking-[0.08em] text-muted-foreground">{f.label}</dt>
                    <dd className="text-right font-medium tabular-nums">{f.value}</dd>
                  </motion.div>
                ))}
              </dl>
            </aside>
          )}
        </div>
      </div>

      {media && (
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <PlaceholderImage media={media} className="aspect-[4/3] sm:aspect-[21/9]" />
          <p className="mt-2 font-mono text-[12px] text-muted-foreground">Fig. 1 — {media.alt}</p>
        </div>
      )}
    </section>
  );
}
