"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import type { ProcessBlock } from "@/types/blocks";

export function ProcessB({ eyebrow, heading, intro, steps }: ProcessBlock) {
  const ref = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 55%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <section aria-labelledby="process-b-title" className="mt-24 border-t border-foreground lg:mt-32">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-28">
        <div className="grid gap-8 lg:grid-cols-12">
          <p className="font-mono text-[12px] uppercase tracking-[0.1em] text-muted-foreground lg:col-span-3">
            {eyebrow}
          </p>
          <div className="lg:col-span-9">
            <h2 id="process-b-title" className="text-3xl font-semibold leading-[1.05] tracking-[-0.03em] sm:text-5xl">
              {heading}
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">{intro}</p>
          </div>
        </div>

        <div className="relative mt-16">
          {/* progress rail (desktop: horizontal, mobile: vertical) */}
          <div aria-hidden className="absolute left-[7px] top-0 h-full w-px bg-line md:left-0 md:top-[7px] md:h-px md:w-full" />
          <motion.div
            aria-hidden
            style={reduce ? undefined : { scaleX: progress }}
            className="absolute left-0 top-[7px] hidden h-px w-full origin-left bg-signal-strong md:block"
          />
          <motion.div
            aria-hidden
            style={reduce ? undefined : { scaleY: progress }}
            className="absolute left-[7px] top-0 h-full w-px origin-top bg-signal-strong md:hidden"
          />

          <ol ref={ref} className="relative grid gap-10 md:grid-cols-5 md:gap-6">
            {steps.map((step, i) => (
              <li key={step.title} className="relative pl-8 md:pl-0 md:pt-10">
                <span
                  aria-hidden
                  className="absolute left-0 top-1 size-[15px] border border-foreground bg-background md:top-0"
                />
                <span className="font-mono text-[12px] text-muted-foreground">
                  {String(i + 1).padStart(2, "0")} / {String(steps.length).padStart(2, "0")}
                </span>
                <h3 className="mt-2 text-xl font-semibold tracking-[-0.02em]">{step.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
