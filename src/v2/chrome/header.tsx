"use client";

import Link from "next/link";
import { useState } from "react";
import { useMotionValueEvent, useScroll } from "motion/react";
import { Menu, X } from "lucide-react";
import { DekimoLogo } from "@/components/brand/dekimo-logo";
import { cn } from "@/lib/utils";

/** Maps to a Payload `header` global. Transparent over the hero, ink once scrolled. */
export function HeaderV2({ nav, cta }: { nav: { label: string; href: string }[]; cta: { label: string; href: string } }) {
  const { scrollY } = useScroll();
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => setSolid(y > 40));
  const links = nav.filter((n) => n.href !== cta.href);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 text-white transition-colors duration-300",
        solid || open ? "bg-[var(--ink)]" : "bg-transparent",
      )}
    >
      <div className="mx-auto flex h-[72px] max-w-[90rem] items-center justify-between px-5 sm:px-8">
        <Link href="/v2" aria-label="Dekimo home">
          <DekimoLogo className="h-8" />
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-9 md:flex">
          {links.map((n) => (
            <Link key={n.href} href={n.href} className="text-[16px] text-white/80 transition-colors hover:text-white">
              {n.label}
            </Link>
          ))}
          <Link
            href={cta.href}
            className="border border-white/40 px-4 py-2 text-[16px] transition-colors hover:border-white hover:bg-white hover:text-[var(--ink)]"
          >
            {cta.label}
          </Link>
        </nav>
        <button
          type="button"
          className="flex size-11 items-center justify-center md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X aria-hidden className="size-6" /> : <Menu aria-hidden className="size-6" />}
        </button>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Main mobile" className="border-t border-white/10 px-5 pb-6 md:hidden">
          {[...links, cta].map((n) => (
            <Link key={n.href} href={n.href} className="block border-b border-white/10 py-4 text-xl" onClick={() => setOpen(false)}>
              {n.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
