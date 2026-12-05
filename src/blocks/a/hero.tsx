"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { HeroBlock } from "@/types/blocks";
import {
  EASE_OUT,
  MaskLines,
  motion,
  useReducedMotion,
} from "@/components/shared/motion";

/** Pulse waveform echoing the line in the Dekimo logo. */
function SignalLine() {
  const reduce = useReducedMotion();
  const d =
    "M0 120 H260 l10 -26 l12 52 l12 -52 l10 26 H560 l8 -14 l10 28 l10 -28 l8 14 H900 l10 -40 l12 80 l12 -80 l10 40 H1440";
  return (
    <svg
      aria-hidden
      viewBox="0 0 1440 240"
      preserveAspectRatio="none"
      className="pointer-events-none absolute bottom-full left-1/2 h-28 w-screen -translate-x-1/2 sm:h-40"
    >
      <defs>
        <linearGradient id="sig-fade" x1="0" x2="1">
          <stop offset="0" stopColor="#00ccff" stopOpacity="0" />
          <stop offset="0.25" stopColor="#00ccff" stopOpacity="0.5" />
          <stop offset="0.75" stopColor="#00ccff" stopOpacity="0.9" />
          <stop offset="1" stopColor="#00ccff" stopOpacity="0" />
        </linearGradient>
      </defs>
      {/* base trace */}
      <motion.path
        d={d}
        fill="none"
        stroke="url(#sig-fade)"
        strokeWidth="1.5"
        vectorEffect="non-scaling-stroke"
        initial={{ pathLength: reduce ? 1 : 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 2.2, ease: EASE_OUT, delay: 0.3 }}
      />
      {/* travelling packet */}
      {!reduce && (
        <path
          d={d}
          fill="none"
          stroke="#00ccff"
          strokeWidth="2.5"
          strokeDasharray="40 360"
          vectorEffect="non-scaling-stroke"
          className="signal-travel"
          style={{ filter: "drop-shadow(0 0 6px #00ccff)" }}
        />
      )}
    </svg>
  );
}

export function HeroA({
  eyebrow,
  heading,
  headingAccent,
  intro,
  primaryCta,
  secondaryCta,
  facts,
}: HeroBlock) {
  return (
    <section
      aria-labelledby="hero-a-title"
      className="relative isolate overflow-hidden"
    >
      {/* dot grid */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 opacity-[0.35] [background-image:radial-gradient(rgb(255_255_255/0.12)_1px,transparent_1px)] [background-size:28px_28px] [mask-image:radial-gradient(ellipse_at_30%_40%,black,transparent_75%)]"
      />
      <div className="mx-auto flex min-h-[calc(100svh-7rem)] max-w-7xl flex-col justify-between px-4 pb-10 pt-16 sm:px-6 lg:pt-24">
        <div className="max-w-4xl">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="font-mono text-[13px] uppercase tracking-[0.14em] text-signal"
          >
            {eyebrow}
          </motion.p>
          <h1
            id="hero-a-title"
            className="mt-6 text-[clamp(2.6rem,7vw,5.75rem)] font-medium leading-[0.98] tracking-[-0.035em]"
          >
            <MaskLines lines={[heading]} />
            {headingAccent && (
              <MaskLines
                lines={[headingAccent]}
                lineClassName="text-signal"
                delay={0.1}
              />
            )}
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35, ease: EASE_OUT }}
            className="mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl"
          >
            {intro}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5, ease: EASE_OUT }}
            className="mt-10 flex flex-col gap-3 sm:flex-row"
          >
            <Link
              href={primaryCta.href}
              className="group inline-flex h-12 items-center justify-center gap-2 rounded-md bg-signal px-6 font-medium text-on-signal transition-[filter] hover:brightness-110"
            >
              {primaryCta.label}
              <ArrowRight
                aria-hidden
                className="size-4 transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
            {secondaryCta && (
              <Link
                href={secondaryCta.href}
                className="inline-flex h-12 items-center justify-center rounded-md border border-white/20 px-6 font-medium transition-colors hover:border-white/50"
              >
                {secondaryCta.label}
              </Link>
            )}
          </motion.div>
        </div>

        <div className="relative mt-32 sm:mt-44">
          <SignalLine />
          {facts && (
            <dl className="grid grid-cols-1 gap-px overflow-hidden rounded-md border border-line bg-line sm:grid-cols-3">
              {facts.map((f) => (
                <div
                  key={f.label}
                  className="bg-background/90 px-5 py-4 backdrop-blur"
                >
                  <dt className="font-mono text-[12px] uppercase tracking-[0.12em] text-muted-foreground">
                    {f.label}
                  </dt>
                  <dd className="mt-1 text-lg font-medium">{f.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </div>
    </section>
  );
}
