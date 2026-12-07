"use client";

import { createContext, use } from "react";
import { defaultLabels, type UiLabels } from "@/lib/labels";
import type { Locale } from "@/i18n";
import type { LogoImage } from "@/lib/cms/queries";

type NavLink = { label: string; href: string };
export type SiteContextValue = {
  locale: Locale;
  labels: UiLabels;
  nav: NavLink[];
  email: string;
  /** Logo from Site → Logo, per background (null = the built-in one). */
  logo?: { onLight: LogoImage; onDark: LogoImage };
};

const SiteContext = createContext<SiteContextValue>({ locale: "en", labels: defaultLabels, nav: [], email: "info@dekimo.com" });

/**
 * Language, interface texts and menu of the current page, for client parts that
 * cannot fetch them themselves: the 404 and error pages (they get no props).
 */
export function SiteContextProvider({ value, children }: { value: SiteContextValue; children: React.ReactNode }) {
  return <SiteContext value={value}>{children}</SiteContext>;
}

export const useSite = () => use(SiteContext);
