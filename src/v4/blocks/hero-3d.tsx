"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionTemplate,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { ArrowDown, ArrowRight } from "lucide-react";
import type { Hero3DBlock } from "@/types/blocks";

const DiveCanvas = dynamic(() => import("@/v4/scene/dive-canvas"), { ssr: false });

function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

function Caption({ text, from, to, p }: { text: string; from: number; to: number; p: MotionValue<number> }) {
  const opacity = useTransform(p, [from - 0.03, from, to, to + 0.03], [0, 1, 1, 0]);
  const y = useTransform(p, [from - 0.03, from, to, to + 0.03], [14, 0, 0, -10]);
  return (
    <motion.p
      style={{ opacity, y }}
      className="absolute bottom-10 left-5 max-w-sm text-lg leading-snug text-white sm:bottom-14 sm:left-10 sm:text-xl"
    >
      {text}
    </motion.p>
  );
}

export function Hero3D({ heading, intro, primaryCta, secondaryCta, captions, scrollHint, sceneDescription }: Hero3DBlock) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion() === true;
  const [webgl, setWebgl] = useState<boolean | null>(null);
  useEffect(() => setWebgl(hasWebGL()), []);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const p = useSpring(scrollYProgress, { stiffness: 200, damping: 30, mass: 0.5 });

  const copyOpacity = useTransform(p, [0, 0.09], [1, 0]);
  const copyY = useTransform(p, [0, 0.09], [0, -48]);
  const hintOpacity = useTransform(p, [0, 0.03], [1, 0]);

  // Closing window, as on mercury.com
  const k = useTransform(p, [0.86, 1], [0, 1]);
  const clip = useMotionTemplate`inset(${useTransform(k, (v) => v * 9)}vh ${useTransform(k, (v) => v * 6)}vw round ${useTransform(k, (v) => v * 6)}px)`;

  const still = reduce || webgl === false;

  return (
    <section
      ref={ref}
      aria-labelledby="hero-title"
      className={still ? "relative h-[100svh] min-h-[620px] bg-[var(--ink)]" : "relative h-[440vh] bg-[var(--paper)]"}
    >
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <motion.div style={{ clipPath: still ? undefined : clip }} className="absolute inset-0 bg-[var(--ink)]">
          {webgl && <DiveCanvas progress={p} reduced={reduce} />}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-[linear-gradient(180deg,rgb(8_19_29/0.75),transparent)]"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-[linear-gradient(0deg,rgb(8_19_29/0.8),transparent)]"
          />
          {!still && captions.map((c) => <Caption key={c.text} {...c} p={p} />)}
        </motion.div>

        <motion.div
          style={still ? undefined : { opacity: copyOpacity, y: copyY }}
          className="pointer-events-none absolute inset-0"
        >
          <div className="mx-auto flex h-full max-w-4xl flex-col items-center px-5 pt-[20vh] text-center text-white sm:px-8">
            <h1 id="hero-title" className="font-display text-[clamp(2.9rem,7vw,6rem)] font-medium leading-[0.95] tracking-[-0.015em]">
              {heading}
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/85 sm:text-xl">{intro}</p>
            <div className="pointer-events-auto mt-9 flex flex-wrap items-center justify-center gap-x-6 gap-y-4">
              <Link
                href={primaryCta.href}
                className="group inline-flex h-12 items-center gap-3 rounded-full bg-white px-6 text-[17px] font-medium text-[var(--ink)] transition-colors hover:bg-[#dff6ff]"
              >
                {primaryCta.label}
                <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
              </Link>
              {secondaryCta && (
                <Link
                  href={secondaryCta.href}
                  className="inline-flex h-12 items-center rounded-full border border-white/40 px-6 text-[17px] text-white backdrop-blur-sm transition-colors hover:border-white"
                >
                  {secondaryCta.label}
                </Link>
              )}
            </div>
          </div>
        </motion.div>

        {!still && (
          <motion.p
            aria-hidden
            style={{ opacity: hintOpacity }}
            className="absolute bottom-8 left-1/2 flex -translate-x-1/2 items-center gap-2 text-sm text-white/80"
          >
            {scrollHint}
            <ArrowDown className="size-4 animate-bounce" />
          </motion.p>
        )}
      </div>
      <p className="sr-only">{sceneDescription}</p>
    </section>
  );
}
