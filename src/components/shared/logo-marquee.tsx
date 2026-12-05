"use client";

/**
 * Accessible infinite marquee. Adapted from 21st.dev "Logo Marquee"
 * (@ddoemonn): pauses on hover/focus, stops for reduced motion (becomes a
 * scrollable list), only animates while near the viewport.
 */
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

const RAMP = 0.19;
const MAX_COPIES = 14;

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

function fold(x: number, loop: number) {
  const m = x % loop;
  return m > 0 ? m - loop : m;
}
function clamp(x: number, min: number, max: number) {
  return Math.min(max, Math.max(min, x));
}

type Props = {
  items: string[];
  label: string;
  speed?: number;
  gap?: number;
  className?: string;
  itemClassName?: string;
};

export function LogoMarquee({ items, label, speed = 36, gap = 56, className, itemClassName }: Props) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const groupRef = useRef<HTMLUListElement>(null);
  const [copies, setCopies] = useState(4);
  const [held, setHeld] = useState(false);
  const [near, setNear] = useState(false);
  const reduced = useReducedMotion() === true;

  const offset = useRef(0);
  const rate = useRef(0);
  const span = useRef(0);
  const moving = useRef(false);
  moving.current = !held && !reduced;

  const paint = useCallback(() => {
    if (trackRef.current)
      trackRef.current.style.transform = `translate3d(${(reduced ? 0 : offset.current - span.current).toFixed(2)}px,0,0)`;
  }, [reduced]);

  useIsoLayoutEffect(() => {
    const viewport = viewportRef.current;
    const group = groupRef.current;
    if (!viewport || !group) return;
    const measure = () => {
      const loop = group.getBoundingClientRect().width + gap;
      span.current = loop;
      paint();
      const next = reduced ? 1 : clamp(Math.ceil(viewport.getBoundingClientRect().width / loop) + 3, 4, MAX_COPIES);
      setCopies((p) => (p === next ? p : next));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(viewport);
    ro.observe(group);
    return () => ro.disconnect();
  }, [gap, paint, reduced]);

  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setNear(e.isIntersecting), { rootMargin: "96px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (reduced || !near) return;
    let frame = 0;
    let last = 0;
    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      const dt = last ? Math.min((now - last) / 1000, 0.05) : 0;
      last = now;
      if (span.current <= 0) return;
      rate.current += ((moving.current ? 1 : 0) - rate.current) * (1 - Math.exp(-dt / RAMP));
      offset.current = fold(offset.current - speed * rate.current * dt, span.current);
      paint();
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [reduced, near, speed, paint]);

  const groups = reduced ? 1 : copies;

  return (
    <section
      aria-label={label}
      className={cn("relative w-full overflow-hidden", className)}
      onPointerEnter={(e) => e.pointerType !== "touch" && setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={() => setHeld(false)}
    >
      <div
        ref={viewportRef}
        tabIndex={reduced ? 0 : undefined}
        style={{ overflowX: reduced ? "auto" : "hidden" }}
        className="py-2"
      >
        <div ref={trackRef} style={{ gap, willChange: "transform" }} className="flex w-max items-center">
          {Array.from({ length: groups }, (_, copy) => (
            <ul
              key={copy}
              ref={copy === 0 ? groupRef : undefined}
              aria-hidden={copy === 0 ? undefined : true}
              style={{ gap }}
              className="flex w-max items-center"
            >
              {items.map((item) => (
                <li key={item} className={cn("shrink-0 whitespace-nowrap", itemClassName)}>
                  {item}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
      <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-background to-transparent" />
      <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-background to-transparent" />
    </section>
  );
}
