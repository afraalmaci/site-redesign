"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  motion,
  motionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { ArrowDown, ArrowRight } from "lucide-react";
import type { HeroBuildBlock } from "@/types/blocks";
import { T, HERO_HEIGHT_VH } from "@/v5/scene/timeline";
import { useSite } from "@/components/site/site-context";
import { LiquidGlass } from "@/components/glass/liquid-glass";
import { cn } from "@/lib/utils";
import { defaultLabels, fmt, moreAbout, type UiLabels } from "@/lib/labels";

// The 3D scene (three.js, ~250 KB) starts downloading as soon as this file runs in the
// browser, alongside hydration, instead of after the WebGL check in an effect.
const loadScene = () => import("@/v5/scene/build-canvas");
if (typeof window !== "undefined") void loadScene();
const BuildCanvas = dynamic(loadScene, { ssr: false });

const STAGE_WINDOWS = [T.design, T.develop, T.assemble, T.test] as const;

function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

/** Fades in/out over a window of the timeline. */
function useWindow(p: MotionValue<number>, [a, b]: readonly [number, number], pad = 0.02) {
  const opacity = useTransform(p, [a, a + pad, b - pad, b], [0, 1, 1, 0]);
  const y = useTransform(p, [a, a + pad, b - pad, b], [16, 0, 0, -10]);
  return { opacity, y };
}

function StageCard({
  stage,
  index,
  total,
  p,
  active,
  glass,
  labels,
}: {
  stage: HeroBuildBlock["stages"][number];
  index: number;
  total: number;
  p: MotionValue<number>;
  active: boolean;
  glass?: boolean;
  labels: UiLabels;
}) {
  const style = useWindow(p, STAGE_WINDOWS[index]);
  const content = (
    <>
      <p className="text-sm text-white/60">
        {fmt(labels.stepCounter, { n: index + 1, total })}
      </p>
      <h2 className="mt-1 font-display text-[clamp(2rem,3.4vw,3rem)] font-medium leading-none text-white">{stage.title}</h2>
      <p className="mt-3 text-[17px] leading-relaxed text-white/80">{stage.body}</p>
      <Link
        href={stage.href}
        tabIndex={active ? 0 : -1}
        className="group pointer-events-auto mt-4 inline-flex items-center gap-2 text-[16px] text-white underline decoration-white/40 underline-offset-[6px] hover:decoration-white"
      >
        {moreAbout(labels, stage.title)}
        <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
      </Link>
    </>
  );
  return (
    <>
    {!!stage.details?.length && (
      <div aria-hidden className="absolute right-8 top-1/2 hidden w-80 -translate-y-1/2 space-y-3 xl:right-10 lg:block">
        {stage.details.map((d, k) => (
          <DetailBox key={d.label} p={p} window={STAGE_WINDOWS[index]} order={k} glass={glass}>
            <p className="font-mono text-[12px] tabular-nums text-[var(--signal)]">{String(k + 1).padStart(2, "0")}</p>
            <h3 className="mt-1.5 font-display text-[1.375rem] font-medium leading-tight text-white">{d.label}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-white/75">{d.body}</p>
          </DetailBox>
        ))}
      </div>
    )}
    <motion.div
      style={style}
      aria-hidden={!active}
      className={cn(
        "absolute max-w-md",
        glass ? "bottom-5 left-3 right-3 sm:bottom-10 sm:left-8" : "bottom-8 left-5 right-5 sm:bottom-12 sm:left-10",
      )}
    >
      {glass ? (
        <LiquidGlass tone="dark" radius={28} bevelDepth={18} className="p-6 sm:p-7">
          {content}
        </LiquidGlass>
      ) : (
        content
      )}
    </motion.div>
    </>
  );
}

/**
 * A detail box that scrolls in while you read its stage: the first box at about a
 * quarter of the stage, the second at about half; both leave with the stage card.
 */
function DetailBox({
  p,
  window: [a, b],
  order,
  glass,
  children,
}: {
  p: MotionValue<number>;
  window: readonly [number, number];
  order: number;
  glass?: boolean;
  children: React.ReactNode;
}) {
  const span = b - a;
  const start = a + span * (0.2 + order * 0.22);
  const end = start + span * 0.16;
  const opacity = useTransform(p, [start, end, b - 0.02, b], [0, 1, 1, 0]);
  const y = useTransform(p, [start, end, b - 0.02, b], [56, 0, 0, -10]);
  const scale = useTransform(p, [start, end], [0.96, 1]);
  return (
    <motion.div style={{ opacity, y, scale }}>
      {glass ? (
        <LiquidGlass tone="dark" radius={24} bevelDepth={14} className="p-5">
          {children}
        </LiquidGlass>
      ) : (
        <div className="rounded-2xl bg-white/[0.06] p-5 ring-1 ring-white/15 backdrop-blur-md">{children}</div>
      )}
    </motion.div>
  );
}

export function HeroBuild({
  heading,
  intro,
  primaryCta,
  secondaryCta,
  scrollHint,
  stages,
  closing,
  sceneDescription,
  glass = false,
  labels = defaultLabels,
  mapCities,
}: HeroBuildBlock) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion() === true;
  const [webgl, setWebgl] = useState<boolean | null>(null);
  useEffect(() => setWebgl(hasWebGL()), []);
  // Draw the 3D scene only while the hero is on screen; below it, the canvas would keep
  // rendering every frame for nothing.
  const [onScreen, setOnScreen] = useState(true);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const spring = useSpring(scrollYProgress, { stiffness: 200, damping: 30, mass: 0.5 });
  // Reduced motion: a finished board, still camera, no scroll sequence.
  const builtBoard = useMemo(() => motionValue(T.assemble[1] + 0.01), []);
  const p = reduce ? builtBoard : spring;

  const copyOpacity = useTransform(p, [0, T.copy[1]], [1, 0]);
  const copyY = useTransform(p, [0, T.copy[1]], [0, -48]);
  const hintOpacity = useTransform(p, [0, 0.025], [1, 0]);
  // The logo on the chip: the one for dark backgrounds from Site → Logo.
  const { logo } = useSite();
  // Stays fully visible to the end: the hero scrolls away with the panel on it.
  const closingStyle = useWindow(p, [T.map[0] + 0.04, 1.1], 0.03);
  const progressScale = useTransform(p, [T.design[0], T.test[1]], [0, 1]);
  const progressOpacity = useTransform(p, [T.design[0], T.design[0] + 0.02, T.test[1] - 0.02, T.test[1]], [0, 1, 1, 0]);

  // which overlay is interactive right now (for focus/a11y)
  const [stageIdx, setStageIdx] = useState(-1);
  useMotionValueEvent(p, "change", (v) => {
    const i = STAGE_WINDOWS.findIndex(([a, b]) => v >= a && v < b);
    setStageIdx((cur) => (cur === i ? cur : i));
  });
  const [closingActive, setClosingActive] = useState(false);
  useMotionValueEvent(p, "change", (v) => setClosingActive(v > T.map[0] + 0.05));


  const still = reduce || webgl === false;

  return (
    <section
      ref={ref}
      aria-labelledby="hero-title"
      data-tone="dark"
      className={still ? "relative h-[100svh] min-h-[620px] bg-[var(--ink)]" : "relative bg-[var(--ink)]"}
      style={still ? undefined : { height: `${HERO_HEIGHT_VH}vh` }}
    >
      {/* On phones the browser bar hides while scrolling and the screen grows from 100svh to
          100lvh: the dark background and the board fill the large height (no white strip
          below), while text and panels stay within the small one, so they are never under the bar. */}
      <div className={cn("sticky top-0 overflow-hidden", still ? "h-[100svh]" : "h-[100lvh]")}>
        <div className="absolute inset-0 bg-[var(--ink)]">
          {!reduce && (
            // The first frame of the 3D board as a picture, in the HTML: the board is there
            // at once, and the live scene fades in over it when ready (~0.5 s later).
            // Re-capture it after changing the board's opening view (public/images/hero-board-poster.webp:
            // the canvas alone at 2400 × 1000, scrolled to the top). The chip logo is not visible yet
            // in this first view, so a new logo in Site → Logo does not need a new picture.
            // Height-fitted and centred, as the camera keeps a fixed vertical field of view.
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src="/images/hero-board-poster.webp"
              alt=""
              aria-hidden
              fetchPriority="high"
              className="pointer-events-none absolute left-1/2 top-0 h-full w-auto max-w-none -translate-x-1/2 select-none"
            />
          )}
          {webgl && <BuildCanvas progress={p} reduced={reduce} cities={mapCities} logoUrl={logo?.onDark?.url} active={onScreen} />}
          <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-[linear-gradient(180deg,rgb(8_19_29/0.8),transparent)]" />
          <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-[linear-gradient(0deg,rgb(8_19_29/0.85),transparent)]" />

          {!still && (
            <div className="pointer-events-none absolute inset-x-0 top-0 h-[100svh]">
              {stages.map((s, i) => (
                <StageCard key={s.title} stage={s} index={i} total={stages.length} p={p} active={stageIdx === i} glass={glass} labels={labels} />
              ))}

              {/* lifecycle progress, bottom right */}
              <motion.div
                style={{ opacity: progressOpacity }}
                className={cn("absolute hidden sm:block", glass ? "bottom-10 right-8 w-72" : "bottom-12 right-10 w-56")}
                aria-hidden
              >
                <ProgressShell glass={glass}>
                <div className="h-px bg-white/20">
                  <motion.div style={{ scaleX: progressScale }} className="h-px origin-left bg-[var(--signal)]" />
                </div>
                <div className="mt-2 flex justify-between text-xs text-white/60">
                  {stages.map((s, i) => (
                    <span key={s.title} className={i === stageIdx ? "text-white" : undefined}>
                      {i + 1}
                    </span>
                  ))}
                </div>
                </ProgressShell>
              </motion.div>

              {/* closing over the location map */}
              <motion.div
                style={closingStyle}
                aria-hidden={!closingActive}
                className={cn(
                  "absolute max-w-lg",
                  glass ? "bottom-5 left-3 right-3 sm:bottom-12 sm:left-8" : "bottom-10 left-5 right-5 sm:bottom-14 sm:left-10",
                )}
              >
                <PanelShell glass={glass}>
                <h2 className="whitespace-pre-line font-display text-[clamp(2.25rem,4vw,3.75rem)] font-medium leading-[0.95] text-white">
                  {closing.heading}
                </h2>
                <p className="mt-4 text-[17px] leading-relaxed text-white/80">{closing.body}</p>
                <Link
                  href={closing.cta.href}
                  tabIndex={closingActive ? 0 : -1}
                  className="group pointer-events-auto mt-6 inline-flex h-12 items-center gap-3 rounded-full bg-white px-6 text-[17px] font-medium text-[var(--ink)] hover:bg-[#dff6ff]"
                >
                  {closing.cta.label}
                  <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
                </Link>
                </PanelShell>
              </motion.div>
            </div>
          )}
        </div>

        {/* Opening copy */}
        <motion.div
          style={still ? undefined : { opacity: copyOpacity, y: copyY }}
          className="pointer-events-none absolute inset-x-0 top-0 h-[100svh]"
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
              {secondaryCta &&
                (glass ? (
                  <LiquidGlass tone="dark" className="transition-transform duration-300 hover:scale-[1.03]">
                    <Link href={secondaryCta.href} className="inline-flex h-12 items-center rounded-full px-6 text-[17px] text-white">
                      {secondaryCta.label}
                    </Link>
                  </LiquidGlass>
                ) : (
                  <Link
                    href={secondaryCta.href}
                    className="inline-flex h-12 items-center rounded-full border border-white/40 px-6 text-[17px] text-white backdrop-blur-sm transition-colors hover:border-white"
                  >
                    {secondaryCta.label}
                  </Link>
                ))}
            </div>
          </div>
        </motion.div>

        {!still && (
          <motion.p
            aria-hidden
            style={{ opacity: hintOpacity }}
            className="absolute left-1/2 top-[calc(100svh-2rem)] flex -translate-x-1/2 -translate-y-full items-center gap-2 text-sm text-white/80"
          >
            {scrollHint}
            <ArrowDown className="size-4 animate-bounce" />
          </motion.p>
        )}
      </div>

      {/* Same content for assistive tech, without the scroll sequence */}
      <div className="sr-only">
        <p>{sceneDescription}</p>
        <ul>
          {stages.map((s) => (
            <li key={s.title}>
              {s.title}: {s.body}
              {s.details?.map((d) => ` ${d.label}: ${d.body}`).join("")}
            </li>
          ))}
        </ul>
        <p>
          {closing.heading} {closing.body}
        </p>
      </div>
    </section>
  );
}

/** Glass wrappers used when `glass` is on; plain fragments otherwise. */
function PanelShell({ glass, children }: { glass: boolean; children: React.ReactNode }) {
  if (!glass) return <>{children}</>;
  return (
    <LiquidGlass tone="dark" radius={32} bevelDepth={20} className="p-6 sm:p-8">
      {children}
    </LiquidGlass>
  );
}

function ProgressShell({ glass, children }: { glass: boolean; children: React.ReactNode }) {
  if (!glass) return <>{children}</>;
  return (
    <LiquidGlass tone="dark" radius={20} bevelDepth={10} scale={24} className="px-5 py-4">
      {children}
    </LiquidGlass>
  );
}
