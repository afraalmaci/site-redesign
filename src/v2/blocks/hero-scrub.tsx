"use client";

/**
 * Hero "scrub": inspired by mercury.com, where moving the pointer drives the
 * scene. Here the pointer moves Dekimo's signal line across a real PCB photo:
 * left of the line the board is built, right of it it's still a design scan.
 * The idea and the motion say the same thing: from idea to series production.
 *
 * - Pointer devices: horizontal pointer position → progress (spring-smoothed).
 * - Touch devices: scroll through the hero → progress.
 * - Reduced motion: static 50/50 split, no intro, no parallax.
 */
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  useMotionTemplate,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { ArrowRight } from "lucide-react";
import type { HeroScrubBlock } from "@/types/blocks";

const INTRO_TARGET = 0.38;

export function HeroScrub({ heading, intro, primaryCta, secondaryCta, startFrame, endFrame, stages, hint }: HeroScrubBlock) {
  const sectionRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  // raw progress 0..1 and a smoothed version that drives visuals
  const raw = useMotionValue(reduce ? 0.5 : 0);
  const progress = useSpring(raw, { stiffness: 70, damping: 20, mass: 0.6 });

  // subtle depth: image drifts opposite to the pointer
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const driftX = useSpring(useTransform(px, [-0.5, 0.5], [14, -14]), { stiffness: 50, damping: 20 });
  const driftY = useSpring(useTransform(py, [-0.5, 0.5], [10, -10]), { stiffness: 50, damping: 20 });

  const [interacted, setInteracted] = useState(false);
  const [passed, setPassed] = useState(reduce ? Math.floor(stages.length / 2) : 0);

  // Intro: the line travels in on its own, then hands over to the user.
  useEffect(() => {
    if (reduce) return;
    const controls = animate(raw, INTRO_TARGET, { duration: 2.4, delay: 0.5, ease: [0.22, 1, 0.36, 1] });
    return () => controls.stop();
  }, [reduce, raw]);

  // Pointer devices: follow the pointer while the hero is on screen.
  useEffect(() => {
    if (reduce) return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!fine) return;
    const onMove = (e: PointerEvent) => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (rect.bottom < 0) return;
      if (raw.isAnimating()) raw.stop(); // user takes over from the intro
      const x = e.clientX / window.innerWidth;
      // map 6%–94% of the width to the full range so edges are reachable
      raw.set(Math.min(1, Math.max(0, (x - 0.06) / 0.88)));
      px.set(x - 0.5);
      py.set((e.clientY - rect.top) / rect.height - 0.5);
      setInteracted(true);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduce, raw, px, py]);

  // Touch devices: scrolling through the hero completes the build.
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    if (reduce) return;
    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    raw.set(INTRO_TARGET + Math.min(1, v * 1.6) * (1 - INTRO_TARGET));
  });

  // Which lifecycle stages has the line passed?
  useMotionValueEvent(progress, "change", (v) => {
    const n = stages.filter((_, i) => v > (i + 0.5) / stages.length).length;
    setPassed((p) => (p === n ? p : n));
  });

  const pct = useTransform(progress, (v) => v * 100);
  const clip = useMotionTemplate`inset(0 calc(100% - ${pct}%) 0 0)`;
  const lineLeft = useMotionTemplate`${pct}%`;

  return (
    <section
      ref={sectionRef}
      aria-labelledby="hero-title"
      className="relative isolate h-[100svh] min-h-[640px] overflow-hidden bg-[var(--ink)] text-white"
    >
      {/* Frames */}
      <motion.div aria-hidden style={{ x: driftX, y: driftY }} className="absolute -inset-6">
        <Image src={startFrame.src!} alt="" fill priority sizes="100vw" className="object-cover" />
        <motion.div style={{ clipPath: clip }} className="absolute inset-0">
          <Image src={endFrame.src!} alt="" fill priority sizes="100vw" className="object-cover" />
        </motion.div>
      </motion.div>
      {/* Single accessible description of the visual */}
      <p className="sr-only">{endFrame.alt}</p>

      {/* Signal line — the pulse from the Dekimo logo */}
      <motion.div aria-hidden style={{ left: lineLeft }} className="absolute inset-y-0 z-10 -ml-px w-px">
        <div className="absolute inset-0 bg-[var(--signal)] shadow-[0_0_18px_2px_rgb(0_204_255/0.55)]" />
        <svg viewBox="0 0 40 120" className="absolute left-1/2 top-[38%] h-24 w-10 -translate-x-1/2" fill="none">
          <path
            d="M20 0 V44 l-9 10 l18 12 l-9 10 V120"
            stroke="var(--signal)"
            strokeWidth="2"
            strokeLinejoin="round"
            style={{ filter: "drop-shadow(0 0 6px rgb(0 204 255 / 0.8))" }}
          />
        </svg>
      </motion.div>

      {/* Legibility scrim, bottom-left */}
      <div
        aria-hidden
        className="absolute inset-0 z-10 bg-[linear-gradient(180deg,rgb(8_19_29/0.55)_0%,transparent_22%,transparent_45%,rgb(8_19_29/0.92)_100%),linear-gradient(90deg,rgb(8_19_29/0.7)_0%,transparent_60%)]"
      />

      {/* Copy */}
      <div className="relative z-20 mx-auto flex h-full max-w-[90rem] flex-col justify-end px-5 pb-28 sm:px-8 lg:pb-32">
        <h1
          id="hero-title"
          className="max-w-[14ch] font-display text-[clamp(3rem,8.4vw,7.75rem)] font-medium leading-[0.9] tracking-[-0.02em]"
        >
          {heading}
        </h1>
        <div className="mt-8 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <p className="max-w-md text-lg leading-relaxed text-[#c9d3db]">{intro}</p>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
            <Link
              href={primaryCta.href}
              className="group inline-flex h-12 items-center gap-3 bg-white px-6 text-[17px] font-medium text-[var(--ink)] transition-colors hover:bg-[var(--signal)]"
            >
              {primaryCta.label}
              <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
            {secondaryCta && (
              <Link
                href={secondaryCta.href}
                className="text-[17px] text-white underline decoration-white/40 underline-offset-[6px] transition-colors hover:decoration-white"
              >
                {secondaryCta.label}
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Lifecycle ruler */}
      <div className="absolute inset-x-0 bottom-0 z-20">
        <div className="relative h-14 border-t border-white/15">
          <ol className="absolute inset-0" aria-label="From idea to production">
            {stages.map((s, i) => {
              const done = i < passed;
              return (
                <li
                  key={s}
                  className="absolute top-0 flex h-full -translate-x-1/2 flex-col items-center"
                  style={{ left: `${((i + 0.5) / stages.length) * 100}%` }}
                >
                  <span
                    aria-hidden
                    className={`h-2.5 w-px transition-colors duration-500 ${done ? "bg-[var(--signal)]" : "bg-white/35"}`}
                  />
                  <span
                    className={`mt-2.5 whitespace-nowrap text-xs transition-colors duration-500 sm:text-sm ${done ? "text-white" : "text-white/55"}`}
                  >
                    {s}
                  </span>
                </li>
              );
            })}
          </ol>
        </div>
      </div>

      {/* Pointer hint fades once the user takes over */}
      {!reduce && (
        <p
          aria-hidden
          className={`pointer-events-none absolute right-5 top-28 z-20 hidden text-sm text-white/70 transition-opacity duration-700 sm:right-8 [@media(hover:hover)]:block ${interacted ? "opacity-0" : "opacity-100"}`}
        >
          {hint}
        </p>
      )}
    </section>
  );
}
