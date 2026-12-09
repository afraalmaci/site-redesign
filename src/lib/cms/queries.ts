import { cache } from "react";
import { draftMode } from "next/headers";
import { getPayload, type Where } from "payload";
import config from "@payload-config";
import { localizeHref, type Locale } from "@/i18n";
import { fmt, withDefaults } from "@/lib/labels";
import { careersWithDefaults } from "@/lib/careers";
import { servicesPageWithDefaults } from "@/lib/services-page";
import { casesPageWithDefaults } from "@/lib/cases-page";
import { aboutWithDefaults } from "@/lib/about-page";
import { contactPageWithDefaults } from "@/lib/contact-page";
import { newsPageWithDefaults } from "@/lib/news-page";
import { locationPageWithDefaults } from "@/lib/location-page";
import { qualityPageWithDefaults } from "@/lib/quality-page";
import { privacyPageWithDefaults } from "@/lib/privacy-page";
import { companyFilmWithDefaults } from "@/lib/company-film";
import type { Film } from "@/components/film/film-player";
import { mediaSrc, toMedia } from "@/lib/cms/to-blocks";
import {
  ITEM_COLLECTIONS,
  SECTION_KEYS,
  itemMapsFrom,
  itemOf,
  itemUrl,
  itemUrlsAge,
  loadSectionUrls,
  sectionNameDefaults,
  setItemUrls,
  type ItemSection,
  type ItemOldUrls,
  type ItemUrls,
  type SectionKey,
} from "@/lib/sections";

/** Section addresses (Site → Sections), read once per request. See src/lib/sections.ts. */
const loadSections = cache(async (payload: Awaited<ReturnType<typeof getPayload>>) => {
  await loadSectionUrls(payload as never, undefined, 0);
});

/** Addresses of services, cases, articles… per language, read at most every 2 s (see sectionHref). */
const loadItems = cache(async (payload: Awaited<ReturnType<typeof getPayload>>) => {
  if (itemUrlsAge() < 2000) return;
  const next: ItemUrls = {};
  const old: ItemOldUrls = {};
  await Promise.all(
    (Object.entries(ITEM_COLLECTIONS) as [ItemSection, (typeof ITEM_COLLECTIONS)[ItemSection]][]).map(async ([section, collection]) => {
      const { docs } = await payload.find({
        collection,
        locale: "all",
        depth: 0,
        pagination: false,
        select: { slug: true, url: true, oldUrls: true },
      });
      const maps = itemMapsFrom(docs as never);
      next[section] = maps.urls;
      old[section] = maps.old;
    }),
  );
  setItemUrls(next, old);
});

/**
 * Live preview: in draft mode (switched on by /preview for a logged-in admin user) a page shows the
 * latest saved version of itself and of the page texts; everyone else sees the published version.
 * Lists (news overview, vacancies, cases, services, home blocks) always show published items only:
 * an unfinished draft (no date, no office yet…) must never reach a list, not even in the preview.
 */
async function inPreview(): Promise<boolean> {
  try {
    return (await draftMode()).isEnabled;
  } catch {
    return false; // no request, e.g. while listing pages at build time
  }
}
/** Where-clause part: published documents only, unless previewing. */
const publishedUnless = (draft: boolean): Where => (draft ? {} : { _status: { equals: "published" } });

/** Server-side data access through Payload's Local API (no HTTP round trip). */
export const getPayloadClient = async () => {
  const payload = await getPayload({ config });
  await loadSections(payload);
  await loadItems(payload);
  return payload;
};

/**
 * The item a page address means (its URL in this language, its key, or its URL
 * in another language), and whether the address is the right one. Pages
 * redirect to `href` when it is not.
 */
export const resolveItem = cache(async (section: ItemSection, segment: string, locale: Locale) => {
  await getPayloadClient();
  const key = itemOf(section, decodeURIComponent(segment), locale);
  if (!key) return null;
  const url = itemUrl(section, key, locale);
  return { key, canonical: url === segment, href: localizeHref(`/${section}/${key}`, locale) };
});

/** Section names in one language (Site → Sections), defaults filling the gaps. */
export const getSectionNames = cache(async (locale: Locale) => {
  const payload = await getPayloadClient();
  const doc = (await payload.findGlobal({ slug: "sections", locale, depth: 0 })) as unknown as Record<string, { name?: string | null } | undefined>;
  return Object.fromEntries(
    SECTION_KEYS.map((k) => [k, doc[k]?.name?.trim() || sectionNameDefaults[k][locale]]),
  ) as Record<SectionKey, string>;
});

/**
 * Fills section names into a page's texts: {name} / {name_lower} for its own
 * section (`own`), {news} / {news_lower} etc. for any section.
 */
async function withSectionNames<T extends object>(text: T, locale: Locale, own?: SectionKey): Promise<T> {
  const names = await getSectionNames(locale);
  const vars: Record<string, string> = {};
  for (const k of SECTION_KEYS) {
    vars[k] = names[k];
    vars[`${k}_lower`] = names[k].toLowerCase();
  }
  if (own) {
    vars.name = names[own];
    vars.name_lower = names[own].toLowerCase();
  }
  const out = { ...text } as Record<string, unknown>;
  for (const [key, value] of Object.entries(out)) if (typeof value === "string") out[key] = fmt(value, vars);
  return out as T;
}

/** Published page by slug, in the given language (missing translations fall back to English). */
export const getPage = cache(async (slug: string, locale: Locale) => {
  const payload = await getPayloadClient();
  const draft = await inPreview();
  const { docs } = await payload.find({
    collection: "pages",
    where: { slug: { equals: slug }, ...publishedUnless(draft) },
    locale,
    depth: 2,
    limit: 1,
    draft,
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
  return payload.findGlobal({ slug: "header", draft: await inPreview(), locale, depth: 0 });
});

export type LogoImage = { url: string; width: number | null; height: number | null } | null;

/** The browser tab icon from Site → Logo & tab icon; null = the built-in one (public/icon.png). */
export const getSiteIcon = cache(async (): Promise<{ url: string; mimeType: string | null } | null> => {
  const payload = await getPayloadClient();
  const doc = await payload.findGlobal({ slug: "logo", depth: 1 });
  const m = doc.icon;
  return m && typeof m === "object" && m.url ? { url: m.url, mimeType: m.mimeType ?? null } : null;
});

/** The uploaded logo (Site → Logo), per background; null = the built-in Dekimo logo. */
export const getLogo = cache(async (): Promise<{ onLight: LogoImage; onDark: LogoImage }> => {
  const payload = await getPayloadClient();
  const doc = await payload.findGlobal({ slug: "logo", depth: 1 });
  const image = (m: unknown): LogoImage =>
    m && typeof m === "object" && "url" in m && typeof m.url === "string"
      ? { url: m.url, width: (m as { width?: number | null }).width ?? null, height: (m as { height?: number | null }).height ?? null }
      : null;
  const onLight = image(doc.onLight);
  const onDark = image(doc.onDark);
  // One version uploaded: used on both backgrounds.
  return { onLight: onLight ?? onDark, onDark: onDark ?? onLight };
});

export const getFooter = cache(async (locale: Locale) => {
  const payload = await getPayloadClient();
  return payload.findGlobal({ slug: "footer", draft: await inPreview(), locale, depth: 0 });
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
  return withDefaults(await payload.findGlobal({ slug: "labels", draft: await inPreview(), locale, depth: 0 }));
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
  return careersWithDefaults(await payload.findGlobal({ slug: "careers", draft: await inPreview(), locale, depth: 0 }));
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
      title: d.title ?? "",
      track: d.track,
      officeId: office?.id ?? (typeof d.office === "number" ? d.office : null),
      city: office?.city ?? "",
      language: d.language,
      publishedAt: d.publishedAt,
    };
  });
});

/**
 * The language a vacancy's text is shown in on a page in `locale`: that language
 * when written or translated into it; otherwise the English fallback, which is
 * either an English translation or (without one) the original.
 */
export const getJobTextLanguage = cache(async (slug: string, locale: Locale, written: Locale): Promise<Locale> => {
  if (written === locale) return locale;
  const payload = await getPayloadClient();
  const draft = await inPreview();
  // The text in one language (title, intro and body), or null when there is none.
  const own = (l: Locale) =>
    payload
      .find({
        collection: "jobs",
        where: { slug: { equals: slug } },
        locale: l,
        draft,
        fallbackLocale: false,
        depth: 0,
        limit: 1,
        select: { title: true, intro: true, description: true },
      })
      .then((r) => (r.docs[0]?.title ? JSON.stringify([r.docs[0].title, r.docs[0].intro, r.docs[0].description]) : null));
  const [english, original] = await Promise.all([own("en"), own(written)]);
  // A title can be the same in both (e.g. "Prototype Production Engineer – Gent"): compare the whole text.
  const englishIsTranslation = !!english && !!original && english !== original;
  if (locale !== "en" && (await own(locale))) return locale;
  return englishIsTranslation ? "en" : written;
});

export const getJob = cache(async (slug: string, locale: Locale) => {
  const payload = await getPayloadClient();
  const draft = await inPreview();
  const { docs } = await payload.find({
    collection: "jobs",
    where: { slug: { equals: slug }, ...publishedUnless(draft) },
    locale,
    draft,
    depth: 2, // office, contact and the contact's photo
    limit: 1,
  });
  const job = docs[0] ?? null;
  // A draft seen in the preview may have no text yet: show the page with an empty body.
  if (draft && job && !job.description) {
    return { ...job, description: { root: { type: "root", children: [], direction: null, format: "", indent: 0, version: 1 } } } as typeof job;
  }
  return job;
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
  return withSectionNames(servicesPageWithDefaults(await payload.findGlobal({ slug: "services-page", draft: await inPreview(), locale, depth: 0 })), locale, "services");
});

/** Published services in display order (card fields + image). */
export const getServices = cache(async (locale: Locale) => {
  const payload = await getPayloadClient();
  const { docs } = await payload.find({
    collection: "services",
    where: { _status: { equals: "published" } },
    locale,
    depth: 1,
    sort: "order",
    pagination: false,
  });
  return docs;
});

/** One service with its contacts (office, person and portrait populated). */
export const getService = cache(async (slug: string, locale: Locale) => {
  const payload = await getPayloadClient();
  const draft = await inPreview();
  const { docs } = await payload.find({ collection: "services", where: { slug: { equals: slug }, ...publishedUnless(draft) }, locale, draft, depth: 2, limit: 1 });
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
    sort: "order",
    limit: 3,
  });
  return docs;
});

/** Texts around the case pages, with English defaults. */
export const getCasesPage = cache(async (locale: Locale) => {
  const payload = await getPayloadClient();
  return withSectionNames(casesPageWithDefaults(await payload.findGlobal({ slug: "cases-page", draft: await inPreview(), locale, depth: 0 })), locale, "cases");
});

/** Published cases in display order, with services, photo and logo. */
export const getCases = cache(async (locale: Locale) => {
  const payload = await getPayloadClient();
  const { docs } = await payload.find({
    collection: "cases",
    where: { _status: { equals: "published" } },
    locale,
    depth: 1,
    sort: "order",
    pagination: false,
  });
  return docs;
});

/** One published case. */
export const getCase = cache(async (slug: string, locale: Locale) => {
  const payload = await getPayloadClient();
  const draft = await inPreview();
  const { docs } = await payload.find({
    collection: "cases",
    where: { slug: { equals: slug }, ...publishedUnless(draft) },
    locale,
    draft,
    depth: 1,
    limit: 1,
  });
  return docs[0] ?? null;
});

/** /about content, with English defaults. */
export const getAbout = cache(async (locale: Locale) => {
  const payload = await getPayloadClient();
  return withSectionNames(aboutWithDefaults((await payload.findGlobal({ slug: "about-page", draft: await inPreview(), locale, depth: 0 })) as unknown as Record<string, unknown>), locale, "about");
});

/** Offices for the locations section: city, country, units and coordinates. */
export const getOffices = cache(async (locale: Locale) => {
  const payload = await getPayloadClient();
  const { docs } = await payload.find({
    collection: "offices",
    locale,
    select: { city: true, country: true, types: true, lat: true, lon: true, slug: true },
    pagination: false,
  });
  return docs;
});

/** Texts of /contact, with English defaults. */
export const getContactPage = cache(async (locale: Locale) => {
  const payload = await getPayloadClient();
  return withSectionNames(contactPageWithDefaults(await payload.findGlobal({ slug: "contact-page", draft: await inPreview(), locale, depth: 0 })), locale, "contact");
});

/** Offices with their units and unit contact persons (for /contact). */
export const getOfficeUnits = cache(async (locale: Locale) => {
  const payload = await getPayloadClient();
  const { docs } = await payload.find({ collection: "offices", locale, depth: 1, pagination: false });
  return docs;
});

/** Texts of /news and the article pages, with English defaults. */
export const getNewsPage = cache(async (locale: Locale) => {
  const payload = await getPayloadClient();
  return withSectionNames(newsPageWithDefaults(await payload.findGlobal({ slug: "news-page", draft: await inPreview(), locale, depth: 0 })), locale, "news");
});

/** Published articles, newest first, without their bodies (for lists). */
export const getNewsList = cache(async (locale: Locale) => {
  const payload = await getPayloadClient();
  const { docs } = await payload.find({
    collection: "news",
    where: { _status: { equals: "published" } },
    locale,
    depth: 1,
    sort: "-date",
    pagination: false,
    select: { title: true, excerpt: true, image: true, date: true, slug: true, offices: true },
  });
  return docs;
});

/** One published article, plus whether it is shown in this language (written in it or translated, no fallback). */
export const getNewsArticle = cache(async (slug: string, locale: Locale) => {
  const payload = await getPayloadClient();
  const draft = await inPreview();
  const where = { slug: { equals: slug }, ...publishedUnless(draft) };
  const { docs } = await payload.find({ collection: "news", where, locale, draft, depth: 1, limit: 1 });
  if (!docs[0]) return null;
  // A draft seen in the preview may not have its date yet (published articles always do).
  if (!docs[0].date) docs[0] = { ...docs[0], date: new Date().toISOString() };
  // Written in this language, or translated into it. Without a translation the page shows the
  // English fields with a note. An article written in another language is stored in that language
  // too; its English fields then hold the English translation (or, without one, the original).
  const written = docs[0].language ?? "en";
  if (written === locale) return { article: docs[0], translated: true };
  const own = (l: Locale) =>
    payload.find({ collection: "news", where, locale: l, draft, fallbackLocale: false, depth: 0, limit: 1, select: { title: true } }).then((r) => r.docs[0]?.title ?? null);
  if (locale === "en") {
    const original = await own(written as Locale);
    return { article: docs[0], translated: !!original && original !== docs[0].title };
  }
  return { article: docs[0], translated: !!(await own(locale)) };
});

/** Texts of the location pages, with English defaults. */
export const getLocationPage = cache(async (locale: Locale) => {
  const payload = await getPayloadClient();
  return withSectionNames(locationPageWithDefaults(await payload.findGlobal({ slug: "location-page", draft: await inPreview(), locale, depth: 0 })), locale, "locations");
});

/** One office with its units, unit contacts and their portraits (for /locations/[city]). */
export const getOffice = cache(async (slug: string, locale: Locale) => {
  const payload = await getPayloadClient();
  const { docs } = await payload.find({ collection: "offices", where: { slug: { equals: slug } }, locale, depth: 2, limit: 1 });
  return docs[0] ?? null;
});

/** Whether each unit story of an office has its own text in this language (no fallback), by row id. */
export const getOfficeStoryLocales = cache(async (slug: string, locale: Locale) => {
  const payload = await getPayloadClient();
  const { docs } = await payload.find({
    collection: "offices",
    where: { slug: { equals: slug } },
    locale,
    fallbackLocale: false,
    depth: 0,
    limit: 1,
    select: { units: true },
  });
  return new Set((docs[0]?.units ?? []).filter((u) => u.story).map((u) => u.id));
});

/** /quality: texts (with English defaults) and the certificates with their page scans. */
export const getQualityPage = cache(async (locale: Locale) => {
  const payload = await getPayloadClient();
  const doc = await payload.findGlobal({ slug: "quality-page", draft: await inPreview(), locale, depth: 1 });
  return { text: await withSectionNames(qualityPageWithDefaults(doc), locale, "quality"), certificates: doc.certificates ?? [] };
});

/** /privacy: texts (with English defaults), the sections and the "last updated" date. */
export const getPrivacyPage = cache(async (locale: Locale) => {
  const payload = await getPayloadClient();
  const doc = await payload.findGlobal({ slug: "privacy-page", draft: await inPreview(), locale, depth: 0 });
  return {
    text: await withSectionNames(privacyPageWithDefaults(doc), locale, "privacy"),
    sections: (doc.sections ?? []).map((s) => ({ id: s.id ?? s.heading, heading: s.heading, body: s.body })),
    updated: doc.updated ?? null,
  };
});

/** The privacy statement for the pop-up on the application form, with {months} and {email} filled in. */
export const getPrivacyDialog = cache(async (locale: Locale, months: number) => {
  const [{ text, sections }, footer] = await Promise.all([getPrivacyPage(locale), getFooter(locale)]);
  const fill = (s: string) => fmt(s, { months, email: footer.email });
  return {
    heading: text.heading,
    close: text.close,
    email: footer.email,
    sections: sections.map((s) => ({ id: s.id, heading: s.heading, body: fill(s.body) })),
  };
});

/** The company film with its texts; `film` is null when no video is set. */
export const getCompanyFilm = cache(async (locale: Locale) => {
  const payload = await getPayloadClient();
  const doc = await payload.findGlobal({ slug: "company-film", draft: await inPreview(), locale, depth: 1 });
  const text = companyFilmWithDefaults(doc);
  const video = typeof doc.video === "object" ? doc.video : null;
  const poster = typeof doc.poster === "object" ? doc.poster : null;
  const posterMedia = poster ? toMedia(poster) : null;
  const film: Film | null = video?.url
    ? {
        src: mediaSrc(video.url),
        type: video.mimeType ?? undefined,
        poster: posterMedia?.src ? { src: posterMedia.src, alt: posterMedia.alt } : null,
        title: text.title,
        play: text.play,
        close: text.close,
        label: text.headerLabel,
      }
    : null;
  return { film, text };
});

/** Client logos for /references, alphabetical. */
export const getReferences = cache(async () => {
  const payload = await getPayloadClient();
  const { docs } = await payload.find({ collection: "references", depth: 0, pagination: false, sort: "name" });
  return docs.flatMap((d) => (d.url ? [{ id: d.id, name: d.name, src: mediaSrc(d.url) }] : []));
});
