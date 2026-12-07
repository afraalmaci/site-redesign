/**
 * The sections of the site and their addresses. Editors rename a section in
 * the CMS (Site → Sections): its name and its URL, both per language, e.g.
 * News at /en/news, /fr/actualites, /de/news, /nl/nieuws.
 *
 * Internally the pages stay in app/(frontend)/[locale]/<key> and links are
 * stored with the key ("/news/…"). On the way out:
 * - links are written to the language's address (sectionHref, used by localizeHref),
 * - src/proxy.ts serves /fr/actualites/… from /fr/news/… and redirects other addresses,
 * - the language switcher swaps the address too (switchSectionPath),
 * - in the CMS, link fields show the current address (hrefHooks in payload/fields.ts).
 */

export const SECTION_KEYS = [
  "services",
  "cases",
  "news",
  "careers",
  "about",
  "references",
  "contact",
  "privacy",
  "quality",
  "locations",
] as const;
export type SectionKey = (typeof SECTION_KEYS)[number];
type Lang = "en" | "fr" | "de" | "nl";

export const isSectionKey = (v: string): v is SectionKey => (SECTION_KEYS as readonly string[]).includes(v);

/** Default names, as in the menu. Editors change them in Site → Sections. */
export const sectionNameDefaults: Record<SectionKey, Record<Lang, string>> = {
  services: { en: "Services", fr: "Services", de: "Leistungen", nl: "Diensten" },
  cases: { en: "Cases", fr: "Réalisations", de: "Projekte", nl: "Cases" },
  news: { en: "News", fr: "Actualités", de: "News", nl: "Nieuws" },
  careers: { en: "Careers", fr: "Carrières", de: "Karriere", nl: "Werken bij" },
  about: { en: "About", fr: "À propos", de: "Über uns", nl: "Over ons" },
  references: { en: "References", fr: "Références", de: "Referenzen", nl: "Referenties" },
  contact: { en: "Contact", fr: "Contact", de: "Kontakt", nl: "Contact" },
  privacy: { en: "Privacy statement", fr: "Déclaration de confidentialité", de: "Datenschutzerklärung", nl: "Privacyverklaring" },
  quality: { en: "Quality", fr: "Qualité", de: "Qualität", nl: "Kwaliteit" },
  locations: { en: "Locations", fr: "Sites", de: "Standorte", nl: "Locaties" },
};

/** Addresses no section can take. */
export const RESERVED_SEGMENTS = ["admin", "api", "_next", "media", "en", "fr", "de", "nl"];

export const SEGMENT_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

const LANGS: Lang[] = ["en", "fr", "de", "nl"];
const isLang = (v: string | undefined): v is Lang => !!v && (LANGS as string[]).includes(v);

/** Default addresses per language. FR/DE/NL proposed by Claude: to be checked by native speakers. */
export const sectionUrlDefaults: Record<SectionKey, Record<Lang, string>> = {
  services: { en: "services", fr: "services", de: "leistungen", nl: "diensten" },
  cases: { en: "cases", fr: "realisations", de: "projekte", nl: "cases" },
  news: { en: "news", fr: "actualites", de: "news", nl: "nieuws" },
  careers: { en: "careers", fr: "carrieres", de: "karriere", nl: "werken-bij" },
  about: { en: "about", fr: "a-propos", de: "ueber-uns", nl: "over-ons" },
  references: { en: "references", fr: "references", de: "referenzen", nl: "referenties" },
  contact: { en: "contact", fr: "contact", de: "kontakt", nl: "contact" },
  privacy: { en: "privacy", fr: "confidentialite", de: "datenschutz", nl: "privacy" },
  quality: { en: "quality", fr: "qualite", de: "qualitaet", nl: "kwaliteit" },
  locations: { en: "locations", fr: "sites", de: "standorte", nl: "locaties" },
};

/** key → address, in one language. */
export type SectionUrls = Record<SectionKey, string>;
/** language → key → address. */
export type AllSectionUrls = Record<Lang, SectionUrls>;
const identity = () => Object.fromEntries(SECTION_KEYS.map((k) => [k, k])) as SectionUrls;
const allIdentity = () => Object.fromEntries(LANGS.map((l) => [l, identity()])) as AllSectionUrls;

const valid = (v: unknown): v is string => typeof v === "string" && SEGMENT_PATTERN.test(v);

/** A document read in one language → key → address, defaulting to the key. */
export function urlsFrom(doc: Partial<Record<string, unknown>> | null | undefined): SectionUrls {
  const out = identity();
  for (const k of SECTION_KEYS) {
    const url = (doc?.[k] as { url?: unknown } | undefined)?.url;
    if (valid(url)) out[k] = url;
  }
  return out;
}

/** A document read with locale "all" → per language; an empty language falls back to English, then the key. */
export function allUrlsFrom(doc: Partial<Record<string, unknown>> | null | undefined): AllSectionUrls {
  const out = allIdentity();
  for (const k of SECTION_KEYS) {
    const url = (doc?.[k] as { url?: unknown } | undefined)?.url as Partial<Record<Lang, unknown>> | undefined;
    for (const l of LANGS) {
      const v = url?.[l] ?? url?.en;
      if (valid(v)) out[l][k] = v;
    }
  }
  return out;
}

/** Earlier addresses of renamed sections (locale "all" document) → language → address → section. */
export function oldUrlsFrom(doc: Partial<Record<string, unknown>> | null | undefined) {
  const out = Object.fromEntries(LANGS.map((l) => [l, new Map<string, SectionKey>()])) as Record<Lang, Map<string, SectionKey>>;
  for (const k of SECTION_KEYS) {
    const old = (doc?.[k] as { oldUrls?: unknown } | undefined)?.oldUrls as Partial<Record<Lang, unknown>> | undefined;
    for (const l of LANGS) {
      const list = old?.[l];
      if (Array.isArray(list)) for (const u of list) if (typeof u === "string") out[l].set(u, k);
    }
  }
  return out;
}

let urls: AllSectionUrls = allIdentity();
let loadedAt = 0;

export const getSectionUrls = () => urls;
export const sectionUrlsAge = () => Date.now() - loadedAt;
/** Section addresses never take another section's key (checked in Site → Sections), so mapping is unambiguous. */
export function setSectionUrls(next: AllSectionUrls) {
  urls = next;
  loadedAt = Date.now();
}

const PREFIX = /^(\/(?:en|fr|de|nl))?\/([^/?#]+)(?=$|[/?#])/;

/* ---------- Pages inside a section (a service, a case, an article…) ---------- */

/** Sections whose pages have their own address per language, and the collection behind them. */
export const ITEM_COLLECTIONS = {
  services: "services",
  cases: "cases",
  news: "news",
  careers: "jobs",
  locations: "offices",
} as const;
export type ItemSection = keyof typeof ITEM_COLLECTIONS;
export const isItemSection = (v: string): v is ItemSection => v in ITEM_COLLECTIONS;

/** section → item key (its slug) → address per language. */
export type ItemUrls = Partial<Record<ItemSection, Map<string, Partial<Record<Lang, string>>>>>;

/** section → earlier address (any language) → item key. */
export type ItemOldUrls = Partial<Record<ItemSection, Map<string, string>>>;

let items: ItemUrls = {};
let itemsOld: ItemOldUrls = {};
let itemsAt = 0;
export const itemUrlsAge = () => Date.now() - itemsAt;
export function setItemUrls(next: ItemUrls, old: ItemOldUrls = {}) {
  items = next;
  itemsOld = old;
  itemsAt = Date.now();
}

/** An item's address in a language: its own, else the English one, else its key. */
export function itemUrl(section: ItemSection, key: string, lang: string, map: ItemUrls = items) {
  const byLang = map[section]?.get(key);
  return (isLang(lang) && byLang?.[lang]) || byLang?.en || key;
}

/**
 * Which item an address means, in a language: its address there, its key, or
 * its address in another language. Null if there is no such item.
 */
type ItemDoc = { slug?: unknown; url?: unknown; oldUrls?: unknown };

/** Documents read with locale "all" → current and earlier addresses of one section's pages. */
export function itemMapsFrom(docs: ItemDoc[]) {
  const urls = new Map<string, Partial<Record<Lang, string>>>();
  const old = new Map<string, string>();
  for (const d of docs) {
    const key = String(d.slug);
    const byLang = (d.url ?? {}) as Partial<Record<Lang, string | null>>;
    urls.set(key, Object.fromEntries(Object.entries(byLang).filter(([, v]) => !!v)) as Partial<Record<Lang, string>>);
    for (const list of Object.values((d.oldUrls ?? {}) as Record<string, unknown>))
      if (Array.isArray(list)) for (const u of list) if (typeof u === "string") old.set(u, key);
  }
  return { urls, old };
}

export function itemOf(section: ItemSection, segment: string, lang: string, map: ItemUrls = items) {
  const table = map[section];
  if (!table) return null;
  for (const key of table.keys()) if (itemUrl(section, key, lang, map) === segment) return key;
  if (table.has(segment)) return segment;
  for (const [key, byLang] of table) if (Object.values(byLang).includes(segment)) return key;
  return itemsOld[section]?.get(segment) ?? null;
}

/**
 * "/en/news/x" → "/en/blog/x": a section key → its address in that language,
 * and an item key → its address ("/fr/news/x" → "/fr/actualites/x-fr").
 * Without a language prefix, `lang` says which (default English).
 */
export function sectionHref(href: string, lang?: string, map: AllSectionUrls = urls) {
  return href.replace(ITEM_PREFIX, (m, l: string | undefined, first: string, second: string | undefined) => {
    const code = l ? l.slice(1) : lang;
    const language = isLang(code) ? code : "en";
    const table = map[language];
    if (!isSectionKey(first)) return m;
    const item = second && isItemSection(first) ? `/${itemUrl(first, second, language)}` : second ? `/${second}` : "";
    return `${l ?? ""}/${table[first]}${item}`;
  });
}
const ITEM_PREFIX = /^(\/(?:en|fr|de|nl))?\/([^/?#]+)(?:\/([^/?#]+))?(?=$|[/?#])/;

/** Which section an address belongs to, in a language: its key, or its address there or in another language. */
export function sectionOf(segment: string, lang?: string, map: AllSectionUrls = urls): SectionKey | undefined {
  const first = isLang(lang) ? [lang, ...LANGS.filter((l) => l !== lang)] : LANGS;
  for (const l of first) {
    const hit = SECTION_KEYS.find((k) => map[l][k] === segment && k !== segment);
    if (hit) return hit;
  }
  return isSectionKey(segment) ? segment : undefined;
}

/** The reverse, for storing a link typed with an address: "/blog/x" → "/news/x". */
export function storedHref(href: string, lang?: string, map: AllSectionUrls = urls) {
  return href.replace(PREFIX, (m, l: string | undefined, first: string) => {
    const key = sectionOf(first, l ? l.slice(1) : lang, map);
    return key && key !== first ? `${l ?? ""}/${key}` : m;
  });
}

/** Same page in another language: "/fr/actualites/x" → "/de/news/x". */
export function switchSectionPath(pathname: string, to: string, map: AllSectionUrls = urls) {
  const parts = pathname.split("/");
  const from = parts[1];
  if (isLang(from)) parts[1] = to;
  else parts.splice(1, 0, to);
  const key = parts[2] ? sectionOf(parts[2], isLang(from) ? from : undefined, map) : undefined;
  if (key && isLang(to)) parts[2] = map[to][key];
  return parts.join("/") || `/${to}`;
}

type FindGlobal = { findGlobal: (args: { slug: "sections"; depth: 0; locale: "all"; req?: unknown }) => Promise<unknown> };

/**
 * Reads the addresses from the CMS, at most every `maxAgeMs`. Pass `req` only
 * to see changes not yet committed (inside a save): reading with locale "all"
 * sets that locale on the request, so its language is put back afterwards.
 */
export async function loadSectionUrls(payload: FindGlobal, req?: unknown, maxAgeMs = 2000) {
  if (loadedAt && sectionUrlsAge() < maxAgeMs) return urls;
  const r = req as { locale?: unknown; fallbackLocale?: unknown } | undefined;
  const saved = r ? { locale: r.locale, fallbackLocale: r.fallbackLocale } : undefined;
  try {
    const doc = await payload.findGlobal({ slug: "sections", depth: 0, locale: "all", req });
    setSectionUrls(allUrlsFrom(doc as Record<string, unknown>));
  } finally {
    if (r && saved) Object.assign(r, saved);
  }
  return urls;
}
