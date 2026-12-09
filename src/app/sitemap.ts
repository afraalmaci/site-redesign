import type { MetadataRoute } from "next";
import { locales, type Locale } from "@/i18n";
import { absoluteUrl } from "@/lib/seo";
import { sectionHref, type ItemSection } from "@/lib/sections";
import {
  getCases,
  getJobs,
  getNewsList,
  getOfficeUnits,
  getPageSlugs,
  getPayloadClient,
  getServices,
} from "@/lib/cms/queries";

// Rebuilt at most once an hour, so new articles, vacancies and renamed addresses show up.
export const revalidate = 3600;

/** Section overview pages. /locations is not here: it redirects to the list on /contact. */
const SECTIONS = ["services", "cases", "news", "careers", "about", "references", "contact", "quality", "privacy"] as const;

type Entry = MetadataRoute.Sitemap[number];

/**
 * /sitemap.xml: every page in every language, each with its other languages (hreflang).
 * Addresses come from the same functions the pages use for their canonical links, so a
 * section or page renamed in the CMS (Site → Sections, a page's URL field) is followed here.
 */
export default async function sitemap(): Promise<Entry[]> {
  await getPayloadClient(); // loads the section and page addresses used by sectionHref/itemUrl
  const entries: Entry[] = [];

  // One entry per language the page exists in, each listing all of them.
  const add = (href: (l: Locale) => string, langs: readonly Locale[] = locales, lastModified?: string | null) => {
    if (!langs.length) return;
    const languages = Object.fromEntries(langs.map((l) => [l, absoluteUrl(href(l))]));
    const xDefault = langs.includes("en") ? "en" : langs[0];
    for (const l of langs)
      entries.push({
        url: absoluteUrl(href(l)),
        lastModified: lastModified ?? undefined,
        alternates: { languages: { ...languages, "x-default": absoluteUrl(href(xDefault)) } },
      });
  };

  add((l) => `/${l}`);
  for (const s of SECTIONS) add((l) => sectionHref(`/${l}/${s}`));
  for (const slug of (await getPageSlugs()).filter((s) => s !== "home")) add((l) => `/${l}/${slug}`);

  // Pages inside a section: listed in each language where they are published.
  const items = async (section: ItemSection, list: (l: Locale) => Promise<{ slug?: string | null; date?: string | null }[]>) => {
    const byKey = new Map<string, { langs: Locale[]; date?: string | null }>();
    for (const l of locales)
      for (const doc of await list(l)) {
        if (!doc.slug) continue;
        const e = byKey.get(doc.slug) ?? { langs: [], date: doc.date };
        e.langs.push(l);
        byKey.set(doc.slug, e);
      }
    for (const [key, { langs, date }] of byKey) add((l) => sectionHref(`/${l}/${section}/${key}`), langs, date);
  };
  await items("services", getServices);
  await items("cases", getCases);
  await items("news", getNewsList);
  await items("careers", getJobs);
  await items("locations", async (l) => (await getOfficeUnits(l)).filter((o) => (o.units ?? []).length));

  return entries;
}
