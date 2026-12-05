import { cache } from "react";
import { getPayload } from "payload";
import config from "@payload-config";
import type { Locale } from "@/i18n";
import { withDefaults } from "@/lib/labels";
import { careersWithDefaults } from "@/lib/careers";
import { servicesPageWithDefaults } from "@/lib/services-page";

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

/** Careers texts for a language, with English defaults. */
export const getCareers = cache(async (locale: Locale) => {
  const payload = await getPayloadClient();
  return careersWithDefaults(await payload.findGlobal({ slug: "careers", locale, depth: 0 }));
});

export type JobSummary = {
  id: number;
  slug: string;
  title: string;
  track: string;
  officeId: number | null;
  city: string;
  language: string;
  publishedAt: string;
};

/** Published vacancies, newest first. City names follow the site language. */
export const getJobs = cache(async (locale: Locale): Promise<JobSummary[]> => {
  const payload = await getPayloadClient();
  const { docs } = await payload.find({
    collection: "jobs",
    where: { _status: { equals: "published" } },
    locale,
    depth: 1,
    sort: "-publishedAt",
    pagination: false,
    select: { title: true, slug: true, track: true, office: true, language: true, publishedAt: true },
  });
  return docs.map((d) => {
    const office = typeof d.office === "object" ? d.office : null;
    return {
      id: d.id,
      slug: d.slug,
      title: d.title,
      track: d.track,
      officeId: office?.id ?? (typeof d.office === "number" ? d.office : null),
      city: office?.city ?? "",
      language: d.language,
      publishedAt: d.publishedAt,
    };
  });
});

export const getJob = cache(async (slug: string, locale: Locale) => {
  const payload = await getPayloadClient();
  const { docs } = await payload.find({
    collection: "jobs",
    where: { slug: { equals: slug }, _status: { equals: "published" } },
    locale,
    depth: 2, // office, contact and the contact's photo
    limit: 1,
  });
  return docs[0] ?? null;
});

/** Offices for the "preferred location" field of an open application. */
export const getOfficeOptions = cache(async (locale: Locale) => {
  const payload = await getPayloadClient();
  const { docs } = await payload.find({ collection: "offices", locale, select: { city: true }, pagination: false });
  return docs
    .map((d) => ({ id: d.id, city: d.city ?? "" }))
    .sort((a, b) => a.city.localeCompare(b.city, locale));
});

/** Texts around the service pages, with English defaults. */
export const getServicesPage = cache(async (locale: Locale) => {
  const payload = await getPayloadClient();
  return servicesPageWithDefaults(await payload.findGlobal({ slug: "services-page", locale, depth: 0 }));
});

/** All services in display order (card fields + image). */
export const getServices = cache(async (locale: Locale) => {
  const payload = await getPayloadClient();
  const { docs } = await payload.find({ collection: "services", locale, depth: 1, sort: "order", pagination: false });
  return docs;
});

/** One service with its contacts (office, person and portrait populated). */
export const getService = cache(async (slug: string, locale: Locale) => {
  const payload = await getPayloadClient();
  const { docs } = await payload.find({ collection: "services", where: { slug: { equals: slug } }, locale, depth: 2, limit: 1 });
  return docs[0] ?? null;
});

/** Published cases that list this service. */
export const getCasesForService = cache(async (serviceId: number, locale: Locale) => {
  const payload = await getPayloadClient();
  const { docs } = await payload.find({
    collection: "cases",
    where: { services: { contains: serviceId }, _status: { equals: "published" } },
    locale,
    depth: 1,
    limit: 3,
  });
  return docs;
});
