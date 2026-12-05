import { cache } from "react";
import { getPayload } from "payload";
import config from "@payload-config";
import type { Locale } from "@/i18n";
import { withDefaults } from "@/lib/labels";

/** Server-side data access through Payload's Local API (no HTTP round trip). */
export const getPayloadClient = () => getPayload({ config });

/** Published page by slug, in the given language (missing translations fall back to English). */
export const getPage = cache(async (slug: string, locale: Locale) => {
  const payload = await getPayloadClient();
  const { docs } = await payload.find({
    collection: "pages",
    where: { slug: { equals: slug }, _status: { equals: "published" } },
    locale,
    depth: 2,
    limit: 1,
    draft: false,
  });
  return docs[0] ?? null;
});

/** Slugs of all published pages, for static generation. */
export const getPageSlugs = cache(async () => {
  const payload = await getPayloadClient();
  const { docs } = await payload.find({
    collection: "pages",
    where: { _status: { equals: "published" } },
    select: { slug: true },
    limit: 1000,
    pagination: false,
  });
  return docs.map((d) => d.slug);
});

export const getHeader = cache(async (locale: Locale) => {
  const payload = await getPayloadClient();
  return payload.findGlobal({ slug: "header", locale, depth: 0 });
});

export const getFooter = cache(async (locale: Locale) => {
  const payload = await getPayloadClient();
  return payload.findGlobal({ slug: "footer", locale, depth: 0 });
});

/** Unique office cities, alphabetical, in the given language. */
export const getOfficeCities = cache(async (locale: Locale) => {
  const payload = await getPayloadClient();
  const { docs } = await payload.find({
    collection: "offices",
    locale,
    select: { city: true },
    pagination: false,
  });
  // Sorted here: DB sort on a localized field isn't reliable across languages.
  const cities = docs.map((d) => d.city).filter((c): c is string => !!c);
  return Array.from(new Set(cities)).sort((a, b) => a.localeCompare(b, locale));
});

/** Interface texts for a language, with English defaults for anything empty. */
export const getLabels = cache(async (locale: Locale) => {
  const payload = await getPayloadClient();
  return withDefaults(await payload.findGlobal({ slug: "labels", locale, depth: 0 }));
});

/** Offices with coordinates, for the map in the homepage animation. */
export const getMapCities = cache(async (locale: Locale) => {
  const payload = await getPayloadClient();
  const { docs } = await payload.find({
    collection: "offices",
    locale,
    select: { city: true, lat: true, lon: true },
    pagination: false,
  });
  return docs.flatMap((d) => (typeof d.lat === "number" && typeof d.lon === "number" ? [{ name: d.city ?? "", lat: d.lat, lon: d.lon }] : []));
});
