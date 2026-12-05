"use client";

/**
 * Hero "dive": a scroll-driven camera move, modelled on mercury.com's hero
 * (sticky stage, scroll progress smoothed by a spring, copy fades out first,
 * the frame closes into a soft window at the end).
 *
 * The camera starts on a wide shot, pushes into a focus point, dissolves
 * into the next (closer) shot at a matching point and keeps travelling.
 * Built from photos for now; the same block can take a real video later
 * (Payload upload) without changing its props contract.
 */
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { ArrowDown, ArrowRight } from "lucide-react";
import type { HeroDiveBlock } from "@/types/blocks";

const SPRING = { stiffness: 200, damping: 30, mass: 0.5 }; // same feel as Mercury's scrub

function Shot({
  shot,
  index,
  count,
  p,
}: {
  shot: HeroDiveBlock["shots"][number];
  index: number;
  count: number;
  p: MotionValue<number>;
}) {
  // Each shot owns a window of the timeline; neighbours overlap for the dissolve.
  const span = 0.82 / count; // last 18% is reserved for the closing frame
  const start = index * span;
  const end = start + span;
  const overlap = span * 0.28;
  const isFirst = index === 0;
  const isLast = index === count - 1;

  // Timeline keyframes (input must be strictly increasing).
  const inStart = Math.max(0, start - overlap);
  const outStart = end - overlap;
  const scale = useTransform(p, [isFirst ? 0 : inStart, isLast ? 1 : end + overlap], isFirst ? [1.04, 2.2] : [1, isLast ? 2.4 : 2.1]);

  const opIn = isFirst ? [0] : [inStart, start];
  const opInV = isFirst ? [1] : [0, 1];
  const opOut = isLast ? [1] : [outStart, end];
  const opOutV = isLast ? [1] : [1, 0];
  const opacity = useTransform(p, [...opIn, ...opOut], [...opInV, ...opOutV]);

  const blIn = isFirst ? [0] : [inStart, start + overlap * 0.5];
  const blInV = isFirst ? [0] : [12, 0];
  const blOut = isLast ? [1] : [outStart - overlap * 0.4, end];
  const blOutV = isLast ? [0] : [0, 10];
  const blurPx = useTransform(p, [...blIn, ...blOut], [...blInV, ...blOutV]);
  const filter = useMotionTemplate`blur(${blurPx}px)`;

  return (
    <motion.div
      aria-hidden
      className="absolute inset-0 will-change-transform"
      style={{ scale, opacity, filter, transformOrigin: `${shot.focus.x}% ${shot.focus.y}%` }}
    >
      <Image
        src={shot.media.src!}
        alt=""
        fill
        priority={index < 2}
        sizes="100vw"
        className="object-cover"
        style={{ objectPosition: `${shot.focus.x}% ${shot.focus.y}%` }}
      />
    </motion.div>
  );
}

function Caption({ text, index, count, p }: { text: string; index: number; count: number; p: MotionValue<number> }) {
  const span = 0.82 / count;
  const a = index * span + span * 0.3;
  const b = a + span * 0.5;
  const opacity = useTransform(p, [a - 0.04, a, b, b + 0.04], [0, 1, 1, 0]);
  const y = useTransform(p, [a - 0.04, a, b, b + 0.04], [12, 0, 0, -8]);
  return (
    <motion.p style={{ opacity, y }} className="absolute bottom-10 left-5 max-w-sm text-lg leading-snug text-white sm:left-8">
      {text}
    </motion.p>
  );
}

export function HeroDive({ heading, intro, primaryCta, secondaryCta, shots, scrollHint }: HeroDiveBlock) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const p = useSpring(scrollYProgress, SPRING);

  // Copy leaves first, like Mercury (0 → 0.1)
  const copyOpacity = useTransform(p, [0, 0.1], [1, 0]);
  const copyY = useTransform(p, [0, 0.1], [0, -40]);
  const hintOpacity = useTransform(p, [0, 0.04], [1, 0]);

  // Closing: the frame shrinks into a soft window on paper (0.84 → 1)
  const inset = useTransform(p, [0.84, 1], [0, 1]);
  const insetY = useTransform(inset, (v) => `${v * 9}vh`);
  const insetX = useTransform(inset, (v) => `${v * 6}vw`);
  const radius = useTransform(inset, (v) => `${v * 4}px`);
  const clip = useMotionTemplate`inset(${insetY} ${insetX} round ${radius})`;
  const shade = useTransform(p, [0, 0.12, 0.84, 1], [0.55, 0.18, 0.18, 0]);

  // A little life under the pointer (desktop only, tiny)
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const driftX = useSpring(mx, { stiffness: 40, damping: 18 });
  const driftY = useSpring(my, { stiffness: 40, damping: 18 });

  if (reduce) {
    const first = shots[0];
    return (
      <section aria-labelledby="hero-title" className="relative isolate h-[100svh] min-h-[620px] overflow-hidden bg-[var(--ink)] text-white">
        <Image src={first.media.src!} alt={first.media.alt} fill priority sizes="100vw" className="object-cover" />
        <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgb(8_19_29/0.75),rgb(8_19_29/0.25)_55%,rgb(8_19_29/0.6))]" />
        <HeroCopy heading={heading} intro={intro} primaryCta={primaryCta} secondaryCta={secondaryCta} />
      </section>
    );
  }

  return (
    <section
      ref={ref}
      aria-labelledby="hero-title"
      className="relative h-[420vh] bg-[var(--paper)]"
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        mx.set((e.clientX / window.innerWidth - 0.5) * -14);
        my.set((e.clientY / window.innerHeight - 0.5) * -10);
      }}
    >
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <motion.div style={{ clipPath: clip }} className="absolute inset-0 overflow-hidden bg-[var(--ink)]">
          <motion.div style={{ x: driftX, y: driftY }} className="absolute -inset-4">
            {shots.map((s, i) => (
              <Shot key={s.media.src} shot={s} index={i} count={shots.length} p={p} />
            ))}
          </motion.div>
          <motion.div aria-hidden style={{ opacity: shade }} className="absolute inset-0 bg-[var(--ink)]" />
          <div aria-hidden className="absolute inset-x-0 top-0 h-2/3 bg-[linear-gradient(180deg,rgb(8_19_29/0.7),transparent)]" />
          <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/3 bg-[linear-gradient(0deg,rgb(8_19_29/0.6),transparent)]" />

          {shots.map((s, i) =>
            s.caption ? <Caption key={s.media.src} text={s.caption} index={i} count={shots.length} p={p} /> : null,
          )}
        </motion.div>

        <motion.div style={{ opacity: copyOpacity, y: copyY }} className="absolute inset-0 text-white">
          <HeroCopy heading={heading} intro={intro} primaryCta={primaryCta} secondaryCta={secondaryCta} />
        </motion.div>

        <motion.p
          aria-hidden
          style={{ opacity: hintOpacity }}
          className="absolute bottom-8 left-1/2 flex -translate-x-1/2 items-center gap-2 text-sm text-white/80"
        >
          {scrollHint}
          <ArrowDown className="size-4 animate-bounce" />
        </motion.p>
      </div>
      {/* Screen readers get the scene described once */}
      <p className="sr-only">{shots.map((s) => s.media.alt).join(". ")}</p>
    </section>
  );
}

function HeroCopy({
  heading,
  intro,
  primaryCta,
  secondaryCta,
}: Pick<HeroDiveBlock, "heading" | "intro" | "primaryCta" | "secondaryCta">) {
  return (
    <div className="relative mx-auto flex h-full max-w-4xl flex-col items-center px-5 pt-[22vh] text-center text-white sm:px-8">
      <h1 id="hero-title" className="font-display text-[clamp(2.9rem,7vw,6rem)] font-medium leading-[0.95] tracking-[-0.015em]">
        {heading}
      </h1>
      <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/85 sm:text-xl">{intro}</p>
      <div className="mt-9 flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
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
  );
}
