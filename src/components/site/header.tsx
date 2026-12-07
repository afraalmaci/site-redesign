"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { SiteLogo } from "@/components/brand/site-logo";
import type { LogoImage } from "@/lib/cms/queries";
import { LiquidGlass, type GlassTone } from "@/components/glass/liquid-glass";
import { LanguageMenu, LanguageRow } from "@/components/site/language-switcher";
import type { AllSectionUrls } from "@/lib/sections";
import { FilmButton, type Film } from "@/components/film/film-player";
import type { Locale } from "@/i18n";
import { cn } from "@/lib/utils";
import { defaultLabels, type UiLabels } from "@/lib/labels";

type NavLink = { label: string; href: string };

/**
 * Live-site header (content from the Payload `header` global). Same floating
 * liquid-glass capsule as round 6, plus the language switcher.
 * Tone follows what is underneath: sections opt in with `data-tone="dark"`.
 */
export function SiteHeader({
  nav,
  cta,
  locale,
  labels = defaultLabels,
  film,
  sectionUrls,
  logo,
}: {
  nav: NavLink[];
  cta?: NavLink;
  locale: Locale;
  labels?: UiLabels;
  /** Company film: a play button next to the language menu. */
  film?: Film | null;
  /** Section addresses per language, so the language switcher keeps you on the same page. */
  sectionUrls?: AllSectionUrls;
  /** Logo uploaded in Site → Logo, per background; empty = the built-in one. */
  logo?: { onLight: LogoImage; onDark: LogoImage };
}) {
  const [tone, setTone] = useState<GlassTone>("dark");
  const [open, setOpen] = useState(false);
  const links = cta ? nav.filter((n) => n.href !== cta.href) : nav;

  useEffect(() => {
    let raf = 0;
    const probe = () => {
      raf = 0;
      // What sits under the middle of the header bar (the header itself is skipped)?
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
    <header data-site-header className="fixed inset-x-0 top-3 z-50 px-3 font-display sm:top-4 sm:px-6">
      <LiquidGlass
        tone={dark ? "dark" : "light"}
        radius={open ? 28 : 999}
        className="mx-auto max-w-[72rem] transition-colors duration-300"
        // Open mobile menu: denser glass so the links stay readable over busy content.
        style={open ? { backgroundColor: "rgb(8 19 29 / 0.86)" } : undefined}
      >
        <div className="flex h-14 items-center justify-between pl-5 pr-2 sm:h-[60px] sm:pl-6">
          <Link href={`/${locale}`} aria-label={labels.home} className="rounded-full">
            <SiteLogo image={(dark ? logo?.onDark : logo?.onLight) ?? null} className="h-7" />
          </Link>
          <nav aria-label={labels.mainMenu} className="hidden items-center gap-1 md:flex">
            {links.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                className={cn(
                  "rounded-full px-4 py-2 text-[15px] transition-colors",
                  dark
                    ? "text-white/85 hover:bg-white/10 hover:text-white"
                    : "text-[#0b1620]/80 hover:bg-[#0b1620]/5 hover:text-[#0b1620]",
                )}
              >
                {n.label}
              </Link>
            ))}
            {film && <FilmButton film={film} tone={dark ? "dark" : "light"} />}
            <LanguageMenu locale={locale} tone={dark ? "dark" : "light"} label={labels.language} sectionUrls={sectionUrls} />
            {cta && (
              <Link
                href={cta.href}
                className={cn(
                  "ml-1 inline-flex h-11 items-center rounded-full px-5 text-[15px] font-medium transition-colors",
                  dark ? "bg-white text-[var(--ink)] hover:bg-[#dff6ff]" : "bg-[var(--ink)] text-white hover:bg-[#1c3346]",
                )}
              >
                {cta.label}
              </Link>
            )}
          </nav>
          <button
            type="button"
            className="flex size-11 items-center justify-center rounded-full md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? labels.closeMenu : labels.openMenu}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X aria-hidden className="size-6" /> : <Menu aria-hidden className="size-6" />}
          </button>
        </div>
        {open && (
          <div id="mobile-nav" className="px-5 pb-5 md:hidden">
            <nav aria-label={labels.mainMenu}>
              {[...links, ...(cta ? [cta] : [])].map((n) => (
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
            {film && (
              <div className="border-t border-white/10 py-3">
                <FilmButton film={film} tone="dark" className="-ml-3.5 text-xl" />
              </div>
            )}
            <div className="border-t border-white/10">
              <LanguageRow locale={locale} label={labels.language} onPick={() => setOpen(false)} sectionUrls={sectionUrls} />
            </div>
          </div>
        )}
      </LiquidGlass>
    </header>
  );
}
