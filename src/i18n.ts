/** Site languages. Shared by Payload (content localization) and Next.js (URL prefix). */
export const locales = ["en", "fr", "de", "nl"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export const localeLabels: Record<Locale, string> = {
  en: "English",
  fr: "Français",
  de: "Deutsch",
  nl: "Nederlands",
};

export const isLocale = (value: string): value is Locale => (locales as readonly string[]).includes(value);

/** "/contact" → "/fr/contact". Full URLs, anchors and already-prefixed paths are left alone. */
export function localizeHref(href: string, locale: Locale) {
  if (!href.startsWith("/") || href.startsWith("//")) return href;
  const first = href.split("/")[1];
  if (isLocale(first)) return href;
  return href === "/" ? `/${locale}` : `/${locale}${href}`;
}
