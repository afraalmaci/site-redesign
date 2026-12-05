"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { DekimoLogo } from "@/components/brand/dekimo-logo";
import { LiquidGlass, type GlassTone } from "@/components/glass/liquid-glass";
import { cn } from "@/lib/utils";

/**
 * Maps to a Payload `header` global. A floating liquid-glass capsule.
 * Tone follows whatever is underneath: sections mark themselves with
 * `data-tone="dark"`; everything else counts as light.
 */
export function HeaderGlass({
  nav,
  cta,
  homeHref = "/v6",
}: {
  nav: { label: string; href: string }[];
  cta: { label: string; href: string };
  homeHref?: string;
}) {
  const [tone, setTone] = useState<GlassTone>("dark");
  const [open, setOpen] = useState(false);
  const links = nav.filter((n) => n.href !== cta.href);

  useEffect(() => {
    let raf = 0;
    const probe = () => {
      raf = 0;
      // What sits under the middle of the header bar (header itself is skipped)?
      const under = document
        .elementsFromPoint(window.innerWidth / 2, 40)
        .find((el) => !el.closest("[data-site-header]"));
      setTone(under?.closest("[data-tone='dark']") ? "dark" : "light");
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(probe);
    };
    probe();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const dark = tone === "dark" || open;

  return (
    <header data-site-header className="fixed inset-x-0 top-3 z-50 px-3 sm:top-4 sm:px-6">
      <LiquidGlass
        tone={dark ? "dark" : "light"}
        radius={open ? 28 : 999}
        className="mx-auto max-w-[72rem] transition-colors duration-300"
      >
        <div className="flex h-14 items-center justify-between pl-5 pr-2 sm:h-[60px] sm:pl-6">
          <Link href={homeHref} aria-label="Dekimo home" className="rounded-full">
            <DekimoLogo className="h-7" />
          </Link>
          <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
            {links.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                className={cn(
                  "rounded-full px-4 py-2 text-[15px] transition-colors",
                  dark ? "text-white/85 hover:bg-white/10 hover:text-white" : "text-[#0b1620]/80 hover:bg-[#0b1620]/5 hover:text-[#0b1620]",
                )}
              >
                {n.label}
              </Link>
            ))}
            <Link
              href={cta.href}
              className={cn(
                "ml-2 inline-flex h-11 items-center rounded-full px-5 text-[15px] font-medium transition-colors",
                dark ? "bg-white text-[var(--ink)] hover:bg-[#dff6ff]" : "bg-[var(--ink)] text-white hover:bg-[#1c3346]",
              )}
            >
              {cta.label}
            </Link>
          </nav>
          <button
            type="button"
            className="flex size-11 items-center justify-center rounded-full md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X aria-hidden className="size-6" /> : <Menu aria-hidden className="size-6" />}
          </button>
        </div>
        {open && (
          <nav id="mobile-nav" aria-label="Main mobile" className="px-5 pb-5 md:hidden">
            {[...links, cta].map((n) => (
              <Link
                key={n.href}
                href={n.href}
                className="block border-t border-white/10 py-4 text-xl text-white"
                onClick={() => setOpen(false)}
              >
                {n.label}
              </Link>
            ))}
          </nav>
        )}
      </LiquidGlass>
    </header>
  );
}
