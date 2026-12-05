"use client";

import Link from "next/link";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import { useScroll, useTransform } from "motion/react";
import type { HeroBlock } from "@/types/blocks";
import { EASE_OUT, motion, useReducedMotion } from "@/components/shared/motion";
import { PlaceholderImage } from "@/components/shared/placeholder-image";

export function HeroC({
  eyebrow,
  heading,
  headingAccent,
  intro,
  primaryCta,
  secondaryCta,
  media,
  secondaryMedia,
  facts,
}: HeroBlock) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yBack = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -60]);
  const yFront = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -120]);

  const enter = (delay: number) => ({
    initial: { opacity: 0, y: reduce ? 0 : 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, delay, ease: EASE_OUT },
  });

  return (
    <section ref={ref} aria-labelledby="hero-c-title" className="relative overflow-hidden">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 pb-20 pt-12 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:pb-28 lg:pt-20">
        <div className="lg:col-span-6">
          <motion.p
            {...enter(0)}
            className="inline-flex items-center gap-2 rounded-full bg-secondary px-3.5 py-1.5 text-sm font-medium text-brand"
          >
            <span aria-hidden className="size-1.5 rounded-full bg-signal-strong" />
            {eyebrow}
          </motion.p>
          <motion.h1
            id="hero-c-title"
            {...enter(0.08)}
            className="mt-6 font-display text-[clamp(3rem,7.5vw,6.25rem)] leading-[0.95] tracking-[-0.02em] text-brand"
          >
            {heading} {headingAccent && <em className="italic text-signal">{headingAccent}</em>}
          </motion.h1>
          <motion.p {...enter(0.2)} className="mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
            {intro}
          </motion.p>
          <motion.div {...enter(0.3)} className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href={primaryCta.href}
              className="group inline-flex h-13 items-center justify-center gap-2 rounded-full bg-brand px-7 py-3.5 font-medium text-white shadow-[0_8px_24px_-12px_rgb(9_39_80/0.6)] transition-[transform,background-color] hover:-translate-y-0.5 hover:bg-[#0d3468]"
            >
              {primaryCta.label}
              <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
            {secondaryCta && (
              <Link
                href={secondaryCta.href}
                className="inline-flex items-center justify-center rounded-full px-5 py-3.5 font-medium text-brand underline-offset-4 hover:underline"
              >
                {secondaryCta.label}
              </Link>
            )}
          </motion.div>
        </div>

        <div className="relative lg:col-span-6">
          <div className="relative mx-auto aspect-[5/6] max-w-lg lg:max-w-none">
            {media && (
              <motion.div style={{ y: yBack }} className="absolute right-0 top-0 w-[78%]">
                <motion.div {...enter(0.15)}>
                  <PlaceholderImage media={media} className="aspect-[4/5] rounded-[2rem]" />
                </motion.div>
              </motion.div>
            )}
            {secondaryMedia && (
              <motion.div style={{ y: yFront }} className="absolute bottom-0 left-0 w-[52%]">
                <motion.div {...enter(0.3)}>
                  <PlaceholderImage
                    media={secondaryMedia}
                    className="aspect-square rounded-[1.5rem] ring-8 ring-background"
                  />
                </motion.div>
              </motion.div>
            )}
            {facts && facts[0] && (
              <motion.div
                {...enter(0.45)}
                className="absolute bottom-[18%] right-[-4px] rounded-2xl bg-surface p-5 shadow-[0_20px_50px_-20px_rgb(9_39_80/0.35)] sm:right-[-16px]"
              >
                <p className="font-display text-4xl text-brand">{facts[0].value}</p>
                <p className="mt-1 max-w-[12rem] text-sm text-muted-foreground">{facts[0].label}</p>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
