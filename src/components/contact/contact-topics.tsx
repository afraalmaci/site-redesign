"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";
import { LiquidGlass } from "@/components/glass/liquid-glass";
import { cn } from "@/lib/utils";
import { useQueryParams } from "@/lib/use-query-param";

/**
 * Topic tabs. Every panel is rendered on the server (all contact persons are
 * in the HTML); the tabs only show one. The choice lives in the URL (?topic=).
 */
export function ContactTopics({ topics, label }: { topics: { key: string; label: string; panel: ReactNode }[]; label: string }) {
  const query = useQueryParams();
  const active = topics.some((t) => t.key === query.get("topic")) ? query.get("topic") : topics[0]?.key;

  return (
    <div>
      {/* Scrolls sideways on small screens instead of wrapping into a tall block. */}
      <div className="-mx-5 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:px-0">
        <LiquidGlass tone="dark" role="tablist" aria-label={label} className="inline-flex gap-1 p-1.5">
          {topics.map((t) => {
            const on = t.key === active;
            return (
              <button
                key={t.key}
                id={`tab-${t.key}`}
                type="button"
                role="tab"
                aria-selected={on}
                aria-controls={`panel-${t.key}`}
                onClick={() => query.set({ topic: t.key })}
                className={cn(
                  "relative shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-[15px] transition-colors duration-300",
                  on ? "text-[var(--ink)]" : "text-white/80 hover:text-white",
                )}
              >
                {on && (
                  <motion.span
                    layoutId="topic-pill"
                    aria-hidden
                    className="absolute inset-0 rounded-full bg-white"
                    transition={{ type: "spring", stiffness: 420, damping: 36 }}
                  />
                )}
                <span className="relative">{t.label}</span>
              </button>
            );
          })}
        </LiquidGlass>
      </div>
      {topics.map((t) => (
        <div
          key={t.key}
          id={`panel-${t.key}`}
          role="tabpanel"
          aria-labelledby={`tab-${t.key}`}
          hidden={t.key !== active}
          className="mt-10 animate-in fade-in slide-in-from-bottom-3 duration-500 motion-reduce:animate-none"
        >
          {t.panel}
        </div>
      ))}
    </div>
  );
}
