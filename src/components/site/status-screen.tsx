import Link from "next/link";
import { ArrowRight } from "lucide-react";

type NavLink = { label: string; href: string };

/**
 * Full-height dark screen for "page not found" and "something went wrong".
 * `code` is the large faint number behind the text (e.g. "404").
 */
export function StatusScreen({
  code,
  eyebrow,
  heading,
  body,
  actions,
  linksLabel,
  links = [],
}: {
  code?: string;
  eyebrow: string;
  heading: string;
  body: React.ReactNode;
  actions: React.ReactNode;
  linksLabel?: string;
  links?: NavLink[];
}) {
  return (
    <main id="main">
      <section data-tone="dark" className="relative flex min-h-[88svh] items-center overflow-hidden bg-[var(--ink)] text-white">
        <div aria-hidden className="pointer-events-none absolute -right-40 -top-48 size-[44rem] rounded-full bg-[radial-gradient(closest-side,rgb(0_204_255/0.18),transparent)]" />
        {code && (
          <p
            aria-hidden
            className="pointer-events-none absolute -bottom-[0.18em] right-[-0.04em] select-none font-display text-[clamp(12rem,34vw,32rem)] font-medium leading-none tracking-[-0.04em] text-white/[0.045]"
          >
            {code}
          </p>
        )}
        <div className="relative mx-auto w-full max-w-[90rem] px-5 pb-20 pt-36 sm:px-8 lg:pb-28 lg:pt-44">
          <p className="font-mono text-[14px] uppercase tracking-wider text-[#5fd8ff]">{eyebrow}</p>
          <h1 className="mt-5 max-w-[18ch] font-display text-[clamp(2.75rem,6.5vw,6rem)] font-medium leading-[0.92] tracking-[-0.025em]">{heading}</h1>
          <p className="mt-8 max-w-[52ch] text-[clamp(1.0625rem,1.4vw,1.25rem)] leading-relaxed text-white/75">{body}</p>
          <div className="mt-10 flex flex-wrap items-center gap-4">{actions}</div>
          {links.length > 0 && (
            <nav aria-label={linksLabel} className="mt-16 border-t border-white/15 pt-8">
              {linksLabel && <p className="text-[15px] text-white/60">{linksLabel}</p>}
              <ul className="mt-4 flex flex-wrap gap-3">
                {links.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="group inline-flex h-11 items-center gap-2 rounded-full px-5 text-[16px] ring-1 ring-white/20 transition-colors hover:bg-white/10 hover:ring-white/40"
                    >
                      {l.label}
                      <ArrowRight aria-hidden className="size-4 text-white/50 transition-transform group-hover:translate-x-0.5 group-hover:text-white" />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </div>
      </section>
    </main>
  );
}

/** White pill, the main action on a status screen. */
export const primaryAction =
  "inline-flex h-12 items-center gap-2.5 rounded-full bg-white px-6 text-[17px] font-medium text-[var(--ink)] transition-colors hover:bg-[#dff6ff]";
/** Outlined pill, the second action. */
export const secondaryAction =
  "inline-flex h-12 items-center gap-2.5 rounded-full px-6 text-[17px] font-medium ring-1 ring-white/30 transition-colors hover:bg-white/10";
