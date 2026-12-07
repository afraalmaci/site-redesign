"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Check, ChevronDown } from "lucide-react";
import { LiquidGlass, type GlassTone } from "@/components/glass/liquid-glass";
import { isLocale, localeLabels, locales, type Locale } from "@/i18n";
import { cn } from "@/lib/utils";
import { switchSectionPath, type AllSectionUrls } from "@/lib/sections";

/**
 * The page's own addresses in each language, from its <link rel="alternate" hreflang>
 * tags: exact for pages inside a section, whose address differs per language.
 * Re-read when Next swaps the head after a navigation.
 */
function useAlternates(pathname: string) {
  const [alts, setAlts] = useState<Partial<Record<string, string>>>({});
  useEffect(() => {
    const read = () => {
      const out: Record<string, string> = {};
      document.head.querySelectorAll<HTMLLinkElement>('link[rel="alternate"][hreflang]').forEach((l) => {
        const lang = l.getAttribute("hreflang");
        if (lang && isLocale(lang)) out[lang] = new URL(l.href, location.href).pathname;
      });
      // Only trust them when they describe this page.
      setAlts(Object.values(out).includes(pathname) ? out : {});
    };
    read();
    const obs = new MutationObserver(read);
    obs.observe(document.head, { childList: true, subtree: true, attributes: true });
    return () => obs.disconnect();
  }, [pathname]);
  return alts;
}

/** Same page in another language: swap the language, and the section's address (Site → Sections). */
export function switchLocalePath(pathname: string, to: Locale, sectionUrls?: AllSectionUrls) {
  if (sectionUrls) return switchSectionPath(pathname, to, sectionUrls);
  const parts = pathname.split("/");
  if (isLocale(parts[1] ?? "")) parts[1] = to;
  else parts.splice(1, 0, to);
  return parts.join("/") || `/${to}`;
}

/**
 * Compact glass dropdown for the desktop header. The list is portalled to <body>:
 * nested inside the header's glass it could only refract the header itself.
 */
export function LanguageMenu({
  locale,
  tone,
  label,
  sectionUrls,
}: {
  locale: Locale;
  tone: GlassTone;
  label: string;
  sectionUrls?: AllSectionUrls;
}) {
  const pathname = usePathname();
  const alts = useAlternates(pathname);
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const listId = useId();
  const [pos, setPos] = useState<{ top: number; right: number } | null>(null);

  useLayoutEffect(() => {
    if (!open) return;
    const place = () => {
      const r = ref.current?.getBoundingClientRect();
      if (r) setPos({ top: r.bottom + 10, right: window.innerWidth - r.right });
    };
    place();
    window.addEventListener("resize", place);
    window.addEventListener("scroll", place, { passive: true });
    return () => {
      window.removeEventListener("resize", place);
      window.removeEventListener("scroll", place);
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      const t = e.target as Node;
      if (!ref.current?.contains(t) && !listRef.current?.contains(t)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        ref.current?.querySelector("button")?.focus();
      }
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const dark = tone === "dark";
  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={listId}
        aria-label={`${label}: ${localeLabels[locale]}`}
        onClick={() => setOpen((o) => !o)}
        className={cn(
          "inline-flex h-11 items-center gap-1 rounded-full px-3.5 text-[15px] font-medium uppercase transition-colors",
          dark
            ? "text-white/85 hover:bg-white/10 hover:text-white"
            : "text-[#0b1620]/80 hover:bg-[#0b1620]/5 hover:text-[#0b1620]",
        )}
      >
        {locale}
        <ChevronDown aria-hidden className={cn("size-4 transition-transform", open && "rotate-180")} />
      </button>
      {open &&
        pos &&
        createPortal(
          <div ref={listRef} className="fixed z-[60]" style={{ top: pos.top, right: pos.right }}>
            <LiquidGlass tone={tone} radius={22} bevelDepth={12} scale={28} className="w-48 p-1.5">
              <ul id={listId} aria-label={label}>
                {locales.map((l) => (
                  <li key={l}>
                    <Link
                      href={alts[l] ?? switchLocalePath(pathname, l, sectionUrls)}
                      hrefLang={l}
                      lang={l}
                      aria-current={l === locale ? "true" : undefined}
                      onClick={() => setOpen(false)}
                      className={cn(
                        "flex items-center justify-between rounded-[16px] px-3.5 py-2.5 text-[15px] transition-colors",
                        dark ? "hover:bg-white/10" : "hover:bg-[#0b1620]/5",
                      )}
                    >
                      {localeLabels[l]}
                      {l === locale && <Check aria-hidden className="size-4" />}
                    </Link>
                  </li>
                ))}
              </ul>
            </LiquidGlass>
          </div>,
          document.body,
        )}
    </div>
  );
}

/** Row of language pills for the mobile menu. */
export function LanguageRow({
  locale,
  label,
  onPick,
  sectionUrls,
}: {
  locale: Locale;
  label: string;
  onPick?: () => void;
  sectionUrls?: AllSectionUrls;
}) {
  const pathname = usePathname();
  const alts = useAlternates(pathname);
  return (
    <nav aria-label={label} className="flex gap-2 pt-4">
      {locales.map((l) => (
        <Link
          key={l}
          href={alts[l] ?? switchLocalePath(pathname, l, sectionUrls)}
          hrefLang={l}
          lang={l}
          aria-current={l === locale ? "true" : undefined}
          aria-label={localeLabels[l]}
          onClick={onPick}
          className={cn(
            "inline-flex h-11 min-w-11 items-center justify-center rounded-full px-3 text-[15px] font-medium uppercase",
            l === locale
              ? "bg-white text-[var(--ink)]"
              : "text-white/85 ring-1 ring-inset ring-white/25 hover:bg-white/10",
          )}
        >
          {l}
        </Link>
      ))}
    </nav>
  );
}
