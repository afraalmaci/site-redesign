/**
 * Seeds Payload with the approved homepage (round 6) and the content it uses.
 * Source of truth for the copy: src/content/* (captured from dekimo.com).
 *
 * Run: npm run seed
 * Safe to re-run: documents are matched by slug (media by filename) and updated.
 * English only; other languages fall back to English until translated in /admin.
 */
import fs from "fs";
import path from "path";
import { getPayload, type Payload } from "payload";
import config from "@payload-config";
import {
  cases as siteCases,
  certifications,
  company,
  locationGroups,
  mainNav,
  services as siteServices,
} from "@/content/site";
import { blocksV2 } from "@/content/v2/home";
import { blocksV5 } from "@/content/v5/home";
import { CITIES } from "@/v5/scene/map-data";
import { defaultLabels } from "@/lib/labels";
import { translations, type TranslatedLocale } from "@/content/translations";
import { careersTranslations } from "@/content/careers-translations";
import { careersDefaults, defaultTracks, defaultValues } from "@/lib/careers";
import { servicesPageDefaults, servicesPageTranslations } from "@/lib/services-page";
import { casesPageDefaults, casesPageTranslations } from "@/lib/cases-page";
import { aboutDefaults, aboutTranslations } from "@/lib/about-page";
import { contactPageDefaults, contactPageTranslations } from "@/lib/contact-page";
import { newsPageDefaults, newsPageTranslations } from "@/lib/news-page";
import { locationPageDefaults, locationPageTranslations } from "@/lib/location-page";
import { qualityCertificates, qualityPageDefaults, qualityPageTranslations } from "@/lib/quality-page";
import { companyFilmDefaults, companyFilmTranslations } from "@/lib/company-film";
import { privacyLinkLabel, privacyPageDefaults, privacyPageTranslations, privacySections, privacyUpdated } from "@/lib/privacy-page";
import { createHash } from "crypto";
import newsData from "./seed-data/news/news.json";
import { officeUnits } from "./seed-data/office-units";
import officeStories from "./seed-data/office-stories.json";
import jobsData from "./seed-data/jobs.json" with { type: "json" };
import contactsData from "./seed-data/contacts.json" with { type: "json" };
import { serviceContent } from "./seed-data/services-content";
import { serviceDetails } from "./seed-data/service-details";
import referencesData from "./seed-data/references.json";
import { locales } from "@/i18n";
import { SECTION_KEYS, sectionNameDefaults, sectionUrlDefaults } from "@/lib/sections";
import { caseContent } from "./seed-data/cases-content";
import type { HeroBuildBlock, ServicesShowcaseBlock, StatementBlock, CaseFeatureBlock } from "@/types/blocks";

// A new object per call: the Blob storage plugin keeps the uploaded file in `context`,
// so a shared object makes every later upload skip the upload to Blob.
const ctx = () => ({ disableRevalidate: true });
const imagesDir = path.resolve(process.cwd(), "public/images/dekimo");
const referencesDir = path.resolve(process.cwd(), "src/payload/seed-data/references");

/* ---------- helpers ---------- */

async function upsertMedia(payload: Payload, filename: string, alt: string, dir = imagesDir) {
  const existing = await payload.find({ collection: "media", where: { filename: { equals: filename } }, limit: 1 });
  if (existing.docs[0]) {
    return payload.update({ collection: "media", id: existing.docs[0].id, data: { alt }, context: ctx() });
  }
  return payload.create({ collection: "media", data: { alt }, filePath: path.join(dir, filename), context: ctx() });
}

async function findIdBySlug(payload: Payload, collection: "services" | "cases" | "pages", slug: string) {
  const { docs } = await payload.find({ collection, where: { slug: { equals: slug } }, limit: 1, draft: true });
  return docs[0]?.id;
}

/** Statement segments → Lexical rich text (strong = bold). */
function toLexical(segments: { text: string; strong?: boolean }[]) {
  return {
    root: {
      type: "root",
      format: "" as const,
      indent: 0,
      version: 1,
      direction: "ltr" as const,
      children: [
        {
          type: "paragraph",
          format: "",
          indent: 0,
          version: 1,
          direction: "ltr",
          textFormat: 0,
          children: segments.map((s) => ({
            type: "text",
            text: s.text,
            format: s.strong ? 1 : 0,
            detail: 0,
            mode: "normal",
            style: "",
            version: 1,
          })),
        },
      ],
    },
  };
}

const fileOf = (src?: string) => (src ? path.basename(src) : undefined);

/* ---------- seed ---------- */

async function seed() {
  const payload = await getPayload({ config });
  const log = (msg: string) => payload.logger.info(`[seed] ${msg}`);

  const hero = blocksV5.find((b): b is HeroBuildBlock => b.blockType === "heroBuild")!;
  const statement = blocksV2.find((b): b is StatementBlock => b.blockType === "statement")!;
  const showcase = blocksV2.find((b): b is ServicesShowcaseBlock => b.blockType === "servicesShowcase")!;
  const caseFeature = blocksV2.find((b): b is CaseFeatureBlock => b.blockType === "caseFeature")!;

  // 1. Media: every photo the homepage uses.
  const mediaByFile = new Map<string, number>();
  const wanted = [
    statement.media,
    ...showcase.items.map((i) => i.media),
    ...caseFeature.cases.map((c) => c.media),
  ];
  for (const m of wanted) {
    const file = fileOf(m.src);
    if (!file || mediaByFile.has(file)) continue;
    const doc = await upsertMedia(payload, file, m.alt);
    mediaByFile.set(file, doc.id);
  }
  log(`media: ${mediaByFile.size}`);

  // 2. Services, with the photo the homepage shows for each.
  const serviceIds = new Map<string, number>();
  for (const [order, s] of siteServices.entries()) {
    const photo = showcase.items.find((i) => i.service.slug === s.slug)?.media;
    const data = {
      title: s.title,
      slug: s.slug,
      summary: s.summary,
      // Capabilities are written by seedServiceDetails (step 11).
      image: photo ? mediaByFile.get(fileOf(photo.src)!) : undefined,
      order,
    };
    const id = await findIdBySlug(payload, "services", s.slug);
    const doc = id
      ? await payload.update({ collection: "services", id, data, context: ctx() })
      : await payload.create({ collection: "services", data, context: ctx() });
    serviceIds.set(s.title, doc.id);
  }
  log(`services: ${serviceIds.size}`);

  // 3. Cases (card fields). Logos, stories and the newer cases: seedCaseDetails (step 12).
  const caseIds = new Map<string, number>();
  for (const c of siteCases) {
    const photo = caseFeature.cases.find((f) => f.slug === c.slug)?.media;
    const image = photo ? mediaByFile.get(fileOf(photo.src)!) : undefined;
    const data = {
      client: c.client,
      slug: c.slug,
      title: c.title,
      sector: c.sector,
      services: c.services.map((t) => serviceIds.get(t)).filter((x): x is number => !!x),
      summary: c.summary,
      highlights: c.highlights.map((label) => ({ label })),
      image: image ?? null,
      _status: "published" as const,
    };
    const id = await findIdBySlug(payload, "cases", c.slug);
    const doc = id
      ? await payload.update({ collection: "cases", id, data, context: ctx() })
      : await payload.create({ collection: "cases", data, context: ctx() });
    caseIds.set(c.slug, doc.id);
  }

  // 4. Homepage.
  const home = {
    title: "Home",
    slug: "home",
    _status: "published" as const,
    meta: {
      title: "Dekimo — From idea to series production",
      description: hero.intro,
    },
    layout: [
      {
        blockType: "heroBuild" as const,
        heading: hero.heading,
        intro: hero.intro,
        primaryCta: hero.primaryCta,
        secondaryCta: hero.secondaryCta,
        scrollHint: hero.scrollHint,
        stages: hero.stages,
        closing: hero.closing,
        sceneDescription: hero.sceneDescription,
        glass: true,
      },
      {
        blockType: "statement" as const,
        text: toLexical(statement.segments),
        image: mediaByFile.get(fileOf(statement.media.src)!)!,
        caption: statement.caption,
        footnote: statement.footnote,
        glass: true,
      },
      {
        blockType: "servicesShowcase" as const,
        heading: showcase.heading,
        intro: showcase.intro,
        // Images come from each service; no per-block override needed.
        items: showcase.items.map((i) => ({ service: serviceIds.get(i.service.title)! })),
        glass: true,
      },
      { blockType: "companyFilm" as const, tone: "light" as const },
      {
        blockType: "caseFeature" as const,
        heading: caseFeature.heading,
        cases: caseFeature.cases.map((c) => caseIds.get(c.slug)!),
        cta: caseFeature.cta,
        glass: true,
      },
    ],
  };
  const homeId = await findIdBySlug(payload, "pages", "home");
  if (homeId) await payload.update({ collection: "pages", id: homeId, data: home, context: ctx() });
  else await payload.create({ collection: "pages", data: home, context: ctx() });
  log("homepage published");

  // 5. Offices: one per city; a city can host several kinds of work.
  const officeTypes = { "Product development & PCB Assembly": "development", "On-site Consultancy": "consultancy", "Test & Certification Lab": "lab" } as const;
  const countries = { BE: "Belgium", NL: "Netherlands", DE: "Germany", FR: "France", UK: "United Kingdom" } as const;
  const byCity = new Map<string, { country: keyof typeof countries; types: Set<(typeof officeTypes)[keyof typeof officeTypes]> }>();
  for (const group of locationGroups) {
    const type = officeTypes[group.label as keyof typeof officeTypes];
    for (const c of group.cities) {
      const entry = byCity.get(c.name) ?? { country: c.country as keyof typeof countries, types: new Set() };
      entry.types.add(type);
      byCity.set(c.name, entry);
    }
  }
  for (const [city, { country, types }] of byCity) {
    const slug = city.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-");
    const point = CITIES.find((p) => p.name === city);
    const data = {
      name: `Dekimo ${city}`,
      slug,
      city,
      country: countries[country],
      types: [...types],
      lat: point?.lat,
      lon: point?.lon,
    };
    const { docs } = await payload.find({ collection: "offices", where: { slug: { equals: slug } }, limit: 1 });
    if (docs[0]) await payload.update({ collection: "offices", id: docs[0].id, data, context: ctx() });
    else await payload.create({ collection: "offices", data, context: ctx() });
  }
  log(`offices: ${byCity.size}`);

  // 6. Header and footer.
  const cta = mainNav.find((n) => n.href === "/contact")!;
  await payload.updateGlobal({
    slug: "header",
    data: { nav: mainNav.filter((n) => n.href !== cta.href), cta },
    context: ctx(),
  });
  await payload.updateGlobal({
    slug: "footer",
    data: {
      tagline: `${company.tagline}.`,
      cta: { label: "Start a conversation", href: "/contact" },
      email: company.email,
      // Footer: the main menu plus References (dekimo.com has it in its menu; here it sits in the footer and on /about).
      links: [...mainNav.slice(0, -1), { label: "References", href: "/references" }, ...mainNav.slice(-1)],
      social: [{ label: "LinkedIn", url: "https://www.linkedin.com/company/dekimo" }],
      officesLabel: "Offices",
      certifications,
      copyright: "© {year} Dekimo. All rights reserved.",
      legal: [{ label: privacyLinkLabel.en, href: "/privacy" }],
    },
    context: ctx(),
  });
  await seedSections(payload);
  log("header & footer");

  // 7. Interface texts (English; other languages fall back until translated).
  await payload.updateGlobal({ slug: "labels", data: { ...defaultLabels }, context: ctx() });
  log("ui labels");

  // 8. FR / DE / NL (Claude's translations, to be reviewed by Dekimo).
  for (const locale of Object.keys(translations) as TranslatedLocale[]) {
    await applyTranslations(payload, locale);
    log(`translations: ${locale}`);
  }

  // 9. Vacancies from dekimo.com/jobs (kept in their original language).
  await seedJobs(payload);

  // 10. Careers page texts (English defaults + FR/DE/NL).
  await seedCareers(payload);

  // 11. Service pages: details in 4 languages, contacts per location, page texts.
  await seedServiceDetails(payload);

  // 12. Case pages: logos, stories in 4 languages, the cases added later, page texts.
  await seedCaseDetails(payload);

  // 13. About page (English defaults + FR/DE/NL onto the same list rows).
  await seedAbout(payload);

  // 14. Contact page: units per office (addresses from dekimo.com) and page texts.
  await seedContactPage(payload);

  // 15. News: 43 articles from dekimo.com (English; one also in German) and the page texts.
  await seedNews(payload);
  await seedQuality(payload);
  await seedPrivacy(payload);
  await seedReferences(payload);
  await seedCompanyFilm(payload);
  await seedItemUrls(payload);
  await seedMediaAlt(payload);
}

type JobSeed = (typeof jobsData)["jobs"][number];

const lexText = (text: string) => ({ type: "text", text, format: 0, detail: 0, mode: "normal", style: "", version: 1 });
const lexBase = { format: "", indent: 0, version: 1, direction: "ltr" } as const;

/** Scraped vacancy blocks (heading / paragraph / list item) → Lexical document. */
function jobLexical(blocks: JobSeed["body"]) {
  const children: Record<string, unknown>[] = [];
  let list: Record<string, unknown>[] | null = null;
  for (const [kind, text] of blocks) {
    if (kind === "li") {
      if (!list) {
        list = [];
        children.push({ ...lexBase, type: "list", listType: "bullet", tag: "ul", start: 1, children: list });
      }
      list.push({ ...lexBase, type: "listitem", value: list.length + 1, children: [lexText(text)] });
      continue;
    }
    list = null;
    if (kind === "h") children.push({ ...lexBase, type: "heading", tag: "h2", children: [lexText(text.replace(/:$/, ""))] });
    else children.push({ ...lexBase, type: "paragraph", textFormat: 0, children: [lexText(text)] });
  }
  return { root: { ...lexBase, type: "root", children } } as never;
}

/** Contact persons from dekimo.com's contact pages and vacancies, with their portraits. */
async function seedContacts(payload: Payload) {
  const dir = path.resolve(process.cwd(), "src/payload/seed-data/people");
  const ids = new Map<string, number>();
  for (const c of contactsData.people) {
    const photo = c.photo ? (await upsertMedia(payload, c.photo, `Portrait of ${c.name}`, dir)).id : undefined;
    const data = { name: c.name, email: c.email!, phone: c.phone ?? undefined, photo };
    const { docs } = await payload.find({ collection: "contacts", where: { name: { equals: c.name } }, limit: 1, depth: 0 });
    const doc = docs[0]
      ? await payload.update({ collection: "contacts", id: docs[0].id, data, context: ctx() })
      : await payload.create({ collection: "contacts", data, context: ctx() });
    ids.set(c.name, doc.id);
  }
  payload.logger.info(`[seed] contact persons: ${ids.size}`);
  return ids;
}

async function seedJobs(payload: Payload) {
  const contacts = await seedContacts(payload);
  const jobContact = contactsData.jobs as Record<string, string>;
  const jobEmail = contactsData.jobEmailOverrides as Record<string, string>;
  const offices = await payload.find({ collection: "offices", depth: 0, pagination: false, select: { slug: true } });
  const officeId = new Map(offices.docs.map((o) => [o.slug, o.id]));
  // Translations, one file per language (seed-data/jobs-translations/<lang>.json, keyed by slug).
  // Written by Claude, to be reviewed by native speakers.
  type JobText = { title: string; intro: string; body: JobSeed["body"] };
  const translated: Partial<Record<"en" | TranslatedLocale, Record<string, JobText>>> = {};
  for (const l of ["en", "fr", "de", "nl"] as const) {
    const file = path.resolve(process.cwd(), `src/payload/seed-data/jobs-translations/${l}.json`);
    if (fs.existsSync(file)) translated[l] = JSON.parse(fs.readFileSync(file, "utf8"));
  }
  for (const j of jobsData.jobs) {
    const office = officeId.get(j.office);
    if (!office) throw new Error(`No office "${j.office}" for job ${j.slug}`);
    // English holds the English text: the original, or its translation when written in another language.
    const en: JobText = (j.language !== "en" && translated.en?.[j.slug]) || j;
    const data = {
      title: en.title,
      slug: j.slug,
      office,
      track: j.track as "development" | "consultancy" | "test-and-certification" | "other",
      language: j.language as "en" | "fr" | "de" | "nl",
      intro: en.intro,
      description: jobLexical(en.body),
      publishedAt: j.publishedAt,
      source: j.source,
      contact: contacts.get(jobContact[j.slug]),
      contactEmail: jobEmail[j.slug] ?? null,
      _status: "published" as const,
    };
    const { docs } = await payload.find({ collection: "jobs", where: { slug: { equals: j.slug } }, limit: 1, draft: true, depth: 0 });
    const doc = docs[0]
      ? await payload.update({ collection: "jobs", id: docs[0].id, locale: "en", data, context: ctx() })
      : await payload.create({ collection: "jobs", locale: "en", data, context: ctx() });
    for (const locale of ["fr", "de", "nl"] as const) {
      // The original in its own language; otherwise the translation, or nothing (English is shown, with a note).
      const t: JobText | undefined = locale === j.language ? j : translated[locale]?.[j.slug];
      await payload.update({
        collection: "jobs",
        id: doc.id,
        locale,
        context: ctx(),
        data: t
          ? { title: t.title, intro: t.intro || null, description: jobLexical(t.body), _status: "published" }
          : { title: null, intro: null, description: null, _status: "published" },
      });
    }
  }
  payload.logger.info(`[seed] vacancies: ${jobsData.jobs.length}`);
}

async function seedCareers(payload: Payload) {
  await payload.updateGlobal({
    slug: "careers",
    locale: "en",
    context: ctx(),
    data: {
      ...careersDefaults,
      tracks: defaultTracks.map((t) => ({ track: t.track as never, title: t.title, body: t.body, points: t.points.map((label) => ({ label })) })),
      values: defaultValues,
    },
  });
  for (const [locale, tr] of Object.entries(careersTranslations) as [TranslatedLocale, (typeof careersTranslations)["fr"]][]) {
    const current = await payload.findGlobal({ slug: "careers", locale: "en", depth: 0 });
    await payload.updateGlobal({
      slug: "careers",
      locale,
      context: ctx(),
      data: {
        ...tr.text,
        // Same rows (ids kept), localized texts replaced.
        tracks: (current.tracks ?? []).map((row) => {
          const t = tr.tracks[row.track];
          return {
            ...row,
            title: t.title,
            body: t.body,
            points: (row.points ?? []).map((p, i) => ({ ...p, label: t.points[i] ?? p.label })),
          };
        }),
        values: (current.values ?? []).map((row, i) => ({ ...row, ...tr.values[i] })),
      },
    });
  }
  payload.logger.info("[seed] careers page");
}

/**
 * Writes one language on top of the English documents. Arrays and blocks are
 * matched by position and keep their row ids, so only the localized texts change.
 */
async function applyTranslations(payload: Payload, locale: TranslatedLocale) {
  const tr = translations[locale];
  const opts = { locale, context: ctx() } as const;

  // Homepage
  const { docs: [home] } = await payload.find({ collection: "pages", where: { slug: { equals: "home" } }, locale: "en", depth: 0, limit: 1 });
  if (home) {
    const h = tr.home;
    const layout = home.layout.map((b) => {
      switch (b.blockType) {
        case "heroBuild":
          return {
            ...b,
            heading: h.hero.heading,
            intro: h.hero.intro,
            primaryCta: { ...b.primaryCta, label: h.hero.primaryCta },
            secondaryCta: { ...b.secondaryCta, label: h.hero.secondaryCta },
            scrollHint: h.hero.scrollHint,
            // Detail rows keep their ids so this language is added to the same rows.
            stages: (b.stages ?? []).map((s, i) => ({
              ...s,
              ...h.hero.stages[i],
              details: (s.details ?? []).map((d, j) => ({ ...d, ...h.hero.stages[i].details?.[j] })),
            })),
            closing: { ...b.closing, heading: h.hero.closing.heading, body: h.hero.closing.body, cta: { ...b.closing.cta, label: h.hero.closing.cta } },
            sceneDescription: h.hero.sceneDescription,
          };
        case "statement":
          return { ...b, text: toLexical(h.statement.segments), caption: h.statement.caption, footnote: h.statement.footnote };
        case "servicesShowcase":
          return { ...b, heading: h.services.heading, intro: h.services.intro };
        case "caseFeature":
          return { ...b, heading: h.cases.heading, cta: { ...b.cta, label: h.cases.cta } };
        default:
          return b;
      }
    });
    await payload.update({ collection: "pages", id: home.id, ...opts, data: { title: h.title, meta: h.meta, layout, _status: "published" } });
  }

  // Services
  const services = await payload.find({ collection: "services", locale: "en", depth: 0, pagination: false });
  for (const doc of services.docs) {
    const t = tr.services[doc.slug];
    if (!t) continue;
    // Capabilities and the rest of the page: seedServiceDetails.
    await payload.update({ collection: "services", id: doc.id, ...opts, data: { title: t.title, summary: t.summary } });
  }

  // Cases (drafts stay drafts)
  const cases = await payload.find({ collection: "cases", locale: "en", depth: 0, pagination: false, draft: true });
  for (const doc of cases.docs) {
    const t = tr.cases[doc.slug];
    if (!t) continue;
    const highlights = (doc.highlights ?? []).map((x, i) => ({ ...x, label: t.highlights[i] ?? x.label }));
    const isDraft = doc._status !== "published";
    await payload.update({
      collection: "cases",
      id: doc.id,
      ...opts,
      draft: isDraft,
      data: { title: t.title, sector: t.sector, summary: t.summary, highlights },
    });
  }

  // Image alt texts
  const media = await payload.find({ collection: "media", depth: 0, pagination: false });
  for (const doc of media.docs) {
    const alt = doc.filename ? tr.media[doc.filename] : undefined;
    if (alt) await payload.update({ collection: "media", id: doc.id, ...opts, data: { alt } });
  }

  // Offices: country names and local city names
  const offices = await payload.find({ collection: "offices", locale: "en", depth: 0, pagination: false });
  for (const doc of offices.docs) {
    const city = tr.cities[doc.city ?? ""] ?? doc.city ?? "";
    const country = tr.countries[doc.country as keyof typeof tr.countries] ?? doc.country ?? "";
    await payload.update({ collection: "offices", id: doc.id, ...opts, data: { name: `Dekimo ${city}`, city, country } });
  }

  // Header, footer, UI labels
  const header = await payload.findGlobal({ slug: "header", locale: "en", depth: 0 });
  await payload.updateGlobal({
    slug: "header",
    ...opts,
    data: {
      nav: (header.nav ?? []).map((n) => ({ ...n, label: tr.nav[n.href] ?? n.label })),
      cta: { ...header.cta, label: tr.nav[header.cta.href] ?? header.cta.label },
    },
  });
  const footer = await payload.findGlobal({ slug: "footer", locale: "en", depth: 0 });
  await payload.updateGlobal({
    slug: "footer",
    ...opts,
    data: {
      tagline: tr.footer.tagline,
      cta: { ...footer.cta, label: tr.footer.cta },
      links: (footer.links ?? []).map((n) => ({ ...n, label: tr.nav[n.href] ?? n.label })),
      officesLabel: tr.footer.officesLabel,
      certifications: (footer.certifications ?? []).map((c) => ({ ...c, detail: tr.footer.certifications[c.label] ?? c.detail })),
      copyright: tr.footer.copyright,
      legal: (footer.legal ?? []).map((n) => (n.href === "/privacy" ? { ...n, label: privacyLinkLabel[locale] } : n)),
    },
  });
  await payload.updateGlobal({ slug: "labels", ...opts, data: tr.labels });
}

await seed();
process.exit(0);

/** Service pages (dekimo.com/solutions): EN first, then FR/DE/NL onto the same rows. */
/** The dekimo.com sub-page text for a service's capability, by position. */
function detailAt(slug: string, index: number) {
  return serviceDetails[slug]?.find((d) => d.index === index);
}

/** "Réalisations & Über uns" → "realisations-uber-uns": an address from a title. */
function slugify(text: string, max = 80) {
  const s = text
    .replace(/ß/g, "ss")
    .replace(/[äÄ]/g, "ae")
    .replace(/[öÖ]/g, "oe")
    .replace(/[üÜ]/g, "ue")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  // No leading article ("un-chargeur-…" → "chargeur-…").
  const articles = new Set(["a", "an", "the", "le", "la", "les", "l", "un", "une", "der", "die", "das", "de", "het", "een", "ein", "eine"]);
  // No gender marker ("m-w-d") and no word twice in a row ("operateur-operateur").
  const all = s
    .replace(/(^|-)m-w-d(?=-|$)/g, "")
    .replace(/^-+/, "")
    .split("-")
    .filter((w, i, a) => w && w !== a[i - 1]);
  while (all.length > 2 && articles.has(all[0])) all.shift();
  const t = all.join("-");
  if (t.length <= max) return t;
  const cut = t.slice(0, max);
  // Cut at a word, and not after a small word ("…-in-darmstadt-und").
  const words = cut.slice(0, cut.lastIndexOf("-") > max / 2 ? cut.lastIndexOf("-") : max).split("-");
  const small = new Set(["and", "und", "en", "et", "of", "de", "du", "des", "van", "der", "die", "das", "het", "the", "a", "la", "le", "les", "in", "im", "voor", "fuer", "pour", "for", "with", "mit", "met", "avec", "au", "aux", "op", "on", "zu", "zum", "zur", "sans", "ohne", "zonder", "without", "d", "qui", "que", "dat", "eines", "einen", "einer", "eine", "een", "un", "une", "wird", "is", "est"]);
  while (words.length > 3 && small.has(words[words.length - 1])) words.pop();
  return words.join("-");
}

/**
 * Address of every service, case, article, vacancy and location per language:
 * its own language = its key; other languages from the translated title (empty when
 * there is no translation, so the English address is used). Case titles are
 * long sentences, so their addresses are cut shorter.
 */
/**
 * Image descriptions in FR/DE/NL for images whose description is only in English
 * (seed-data/media-alt/<lang>.json, keyed by file name). Written by Claude, to be
 * reviewed by native speakers. A description an editor already wrote is kept.
 */
async function seedMediaAlt(payload: Payload) {
  let changed = 0;
  for (const locale of ["fr", "de", "nl"] as const) {
    const file = path.resolve(process.cwd(), `src/payload/seed-data/media-alt/${locale}.json`);
    if (!fs.existsSync(file)) continue;
    const alts = JSON.parse(fs.readFileSync(file, "utf8")) as Record<string, string>;
    const { docs } = await payload.find({ collection: "media", locale, fallbackLocale: false, depth: 0, pagination: false, select: { filename: true, alt: true } });
    for (const d of docs) {
      const alt = d.filename ? alts[d.filename] : undefined;
      if (!alt || d.alt) continue;
      await payload.update({ collection: "media", id: d.id, locale, data: { alt }, context: ctx() });
      changed++;
    }
  }
  payload.logger.info(`[seed] image descriptions: ${changed} translated`);
}

async function seedItemUrls(payload: Payload) {
  const sources = [
    ["services", "title"],
    // English keeps dekimo.com's address (the customer's name); others a short one from the title.
    ["cases", "title"],
    ["news", "title"],
    ["jobs", "title"],
    ["offices", "city"],
  ] as const;
  for (const [collection, titleField] of sources) {
    const { docs } = await payload.find({ collection, locale: "all", depth: 0, pagination: false, draft: false });
    const keys = new Set(docs.map((d) => String(d.slug)));
    let changed = 0;
    for (const locale of locales) {
      const used = new Set<string>();
      for (const d of docs) {
        const titles = (titleField ? (d as unknown as Record<string, Partial<Record<string, string | null>> | undefined>)[titleField] : null) ?? {};
        const current = ((d as unknown as { url?: Partial<Record<string, string | null>> }).url ?? {})[locale] ?? null;
        // The language a page is written in keeps its key as address; others get one from their translated title.
        const original = (d as { language?: string }).language ?? "en";
        let url: string | null = String(d.slug);
        if (locale !== original) {
          const t = titleField ? titles[locale] : null;
          url = t && t !== titles[original] ? slugify(t, collection === "cases" ? 50 : 80) : null;
        }
        if (url) {
          let candidate = url;
          // Two vacancies with the same title (Darmstadt and Stuttgart): the city from the key, rather than "-2".
          const city = String(d.slug).split("-").pop();
          if (used.has(candidate) && collection === "jobs" && city && !candidate.endsWith(`-${city}`)) candidate = `${url}-${city}`;
          for (let n = 2; used.has(candidate) || (candidate !== String(d.slug) && keys.has(candidate)); n++) candidate = `${url}-${n}`;
          url = candidate;
          used.add(url);
        }
        if (url !== current) {
          await payload.update({ collection, id: d.id, locale, data: { url, oldUrls: [] } as never, context: { ...ctx(), skipOldUrls: true } });
          changed++;
        }
      }
    }
    payload.logger.info(`[seed] ${collection} addresses: ${changed} set`);
  }
}

/** Site → Sections: the default name and address of each section in every language. */
async function seedSections(payload: Payload) {
  payload.logger.info("[seed] sections");
  for (const locale of locales) {
    const data = Object.fromEntries(
      SECTION_KEYS.map((k) => [k, { name: sectionNameDefaults[k][locale], url: sectionUrlDefaults[k][locale] }]),
    );
    await payload.updateGlobal({ slug: "sections", locale, context: { ...ctx(), skipSectionSync: true, resetOldUrls: true }, data });
  }
}

async function seedServiceDetails(payload: Payload) {
  const offices = await payload.find({ collection: "offices", depth: 0, pagination: false, select: { slug: true } });
  const officeId = new Map(offices.docs.map((o) => [o.slug, o.id]));
  const people = await payload.find({ collection: "contacts", depth: 0, pagination: false, select: { name: true } });
  const personId = new Map(people.docs.map((p) => [p.name, p.id]));
  const rowsBySlug = contactsData.serviceContacts as Record<string, { office: string; name: string; address: string; officePhone: string | null }[]>;

  // Service pages whose homepage photo does not fit the page: consultancy (a wide product shot) and product design (an eNovates charger).
  const pageImages: Record<string, number> = {
    consultancy: (await upsertMedia(payload, "hero-board-scan.jpg", "Close-up scan of a printed circuit board")).id,
    // dekimo.com's product design page shows the Jabbla Vibe (Pars Pro Toto + Dekimo).
    "product-design": (await upsertMedia(payload, "case-jabbla-vibe.jpg", "Exploded view of the Jabbla Vibe speech computer")).id,
  };
  const pageImageFiles: Record<string, string> = { consultancy: "hero-board-scan.jpg", "product-design": "case-jabbla-vibe.jpg" };
  for (const locale of Object.keys(translations) as TranslatedLocale[]) {
    for (const [slug, file] of Object.entries(pageImageFiles)) {
      const alt = (translations[locale].media as Record<string, string>)[file];
      if (alt) await payload.update({ collection: "media", id: pageImages[slug], locale, data: { alt }, context: ctx() });
    }
  }
  for (const [slug, byLang] of Object.entries(serviceContent)) {
    const { docs } = await payload.find({ collection: "services", where: { slug: { equals: slug } }, limit: 1, depth: 0 });
    if (!docs[0]) throw new Error(`No service "${slug}"`);
    const en = byLang.en;
    const contacts = (rowsBySlug[slug] ?? []).map((r) => {
      const office = officeId.get(r.office);
      const contact = personId.get(r.name);
      if (!office || !contact) throw new Error(`Service ${slug}: unknown office "${r.office}" or person "${r.name}"`);
      return { office, contact, address: r.address, phone: r.officePhone };
    });
    const saved = await payload.update({
      collection: "services",
      id: docs[0].id,
      locale: "en",
      context: ctx(),
      data: {
        pageImage: pageImages[slug] ?? null,
        headline: en.headline,
        intro: en.intro,
        facts: en.facts,
        capabilities: en.capabilities.map((c, i) => {
          const d = detailAt(slug, i);
          return { label: c.label, description: c.description, key: d?.key ?? null, details: d?.text.en ?? null, points: c.points.map((label) => ({ label })) };
        }),
        links: en.links,
        contacts,
      },
    });
    for (const locale of ["fr", "de", "nl"] as const) {
      const t = byLang[locale];
      await payload.update({
        collection: "services",
        id: saved.id,
        locale,
        context: ctx(),
        data: {
          headline: t.headline,
          intro: t.intro,
          facts: (saved.facts ?? []).map((row, i) => ({ ...row, ...t.facts[i] })),
          capabilities: (saved.capabilities ?? []).map((row, i) => ({
            ...row,
            label: t.capabilities[i].label,
            description: t.capabilities[i].description,
            details: detailAt(slug, i)?.text[locale] ?? null,
            points: (row.points ?? []).map((p, k) => ({ ...p, label: t.capabilities[i].points[k] ?? p.label })),
          })),
          links: (saved.links ?? []).map((row, i) => ({ ...row, label: t.links[i]?.label ?? row.label })),
        },
      });
    }
  }
  await payload.updateGlobal({ slug: "services-page", locale: "en", context: ctx(), data: { ...servicesPageDefaults } });
  for (const [locale, text] of Object.entries(servicesPageTranslations)) {
    await payload.updateGlobal({ slug: "services-page", locale: locale as TranslatedLocale, context: ctx(), data: text });
  }
  payload.logger.info(`[seed] service pages: ${Object.keys(serviceContent).length}`);
}

/** Case pages (dekimo.com/cases): EN first, then FR/DE/NL onto the same section rows. */
async function seedCaseDetails(payload: Payload) {
  const services = await payload.find({ collection: "services", locale: "en", depth: 0, pagination: false, select: { title: true } });
  const serviceId = new Map(services.docs.map((s) => [s.title, s.id]));
  const locales = Object.keys(translations) as TranslatedLocale[];

  /** Upload (or reuse) a picture and set its translated alt texts. */
  const media = async (file: string, alt: string) => {
    const doc = await upsertMedia(payload, file, alt);
    for (const locale of locales) {
      const t = (translations[locale].media as Record<string, string>)[file];
      if (t) await payload.update({ collection: "media", id: doc.id, locale, data: { alt: t }, context: ctx() });
    }
    return doc.id;
  };

  for (const [slug, c] of Object.entries(caseContent)) {
    const logo = c.logo ? await media(c.logo, `${c.client} logo`) : null;
    const image = c.image ? await media(c.image, c.imageAlt ?? c.client) : undefined;
    const ids = c.services.map((t) => serviceId.get(t));
    if (ids.some((x) => !x)) throw new Error(`Case ${slug}: unknown service in ${c.services.join(", ")}`);

    const data = {
      client: c.client,
      slug,
      order: c.order,
      logo,
      services: ids as number[],
      ...(image ? { image } : {}),
      ...(c.card
        ? {
            title: c.card.en.title,
            sector: c.card.en.sector,
            summary: c.card.en.summary,
            highlights: c.card.en.highlights.map((label) => ({ label })),
          }
        : {}),
      sections: c.sections.en.map((s) => ({ title: s.title, body: jobLexical(s.body) })),
      quote: { text: c.quote?.en.text ?? null, author: c.quote?.en.author ?? null },
      video: { url: c.video ?? null, label: c.videoLabel?.en ?? null },
      _status: "published" as const,
    };
    const id = await findIdBySlug(payload, "cases", slug);
    const saved = id
      ? await payload.update({ collection: "cases", id, locale: "en", data, context: ctx() })
      : await payload.create({ collection: "cases", locale: "en", data, context: ctx() });

    for (const locale of locales) {
      const card = c.card?.[locale];
      await payload.update({
        collection: "cases",
        id: saved.id,
        locale,
        context: ctx(),
        data: {
          ...(card
            ? {
                title: card.title,
                sector: card.sector,
                summary: card.summary,
                highlights: (saved.highlights ?? []).map((row, i) => ({ ...row, label: card.highlights[i] ?? row.label })),
              }
            : {}),
          sections: (saved.sections ?? []).map((row, i) => ({
            ...row,
            title: c.sections[locale][i].title,
            body: jobLexical(c.sections[locale][i].body),
          })),
          quote: { text: c.quote?.[locale].text ?? null, author: c.quote?.[locale].author ?? null },
          video: { url: c.video ?? null, label: c.videoLabel?.[locale] ?? null },
        },
      });
    }
  }
  await payload.updateGlobal({ slug: "cases-page", locale: "en", context: ctx(), data: { ...casesPageDefaults } });
  for (const [locale, text] of Object.entries(casesPageTranslations)) {
    await payload.updateGlobal({ slug: "cases-page", locale: locale as TranslatedLocale, context: ctx(), data: text });
  }
  payload.logger.info(`[seed] case pages: ${Object.keys(caseContent).length}`);
}

async function seedAbout(payload: Payload) {
  const saved = (await payload.updateGlobal({
    slug: "about-page",
    locale: "en",
    context: ctx(),
    data: aboutDefaults as never,
  })) as unknown as Record<string, { id: string }[]>;
  for (const [locale, tr] of Object.entries(aboutTranslations)) {
    const data: Record<string, unknown> = {};
    for (const [key, value] of Object.entries(tr)) {
      // Lists: keep the row ids so FR/DE/NL land on the English rows.
      data[key] = Array.isArray(value) ? value.map((row, i) => ({ ...row, id: saved[key][i].id })) : value;
    }
    await payload.updateGlobal({ slug: "about-page", locale: locale as TranslatedLocale, context: ctx(), data: data as never });
  }
  payload.logger.info("[seed] about page");
}

async function seedContactPage(payload: Payload) {
  const people = await payload.find({ collection: "contacts", depth: 0, pagination: false, select: { name: true } });
  const personId = new Map(people.docs.map((p) => [p.name, p.id]));
  const offices = await payload.find({ collection: "offices", depth: 0, pagination: false, select: { slug: true } });
  for (const office of offices.docs) {
    const units = officeUnits
      .filter((u) => u.office === office.slug)
      .map((u) => {
        const contact = u.person ? personId.get(u.person) : undefined;
        if (u.person && !contact) throw new Error(`Unit ${u.name}: unknown person "${u.person}"`);
        return { name: u.name, type: u.type, address: u.address ?? null, phone: u.phone ?? null, contact: contact ?? null, source: u.source };
      });
    type StoryLocale = "en" | "fr" | "de" | "nl";
    const story = (source: string, locale: StoryLocale) => {
      const s = (officeStories as Record<string, Partial<Record<StoryLocale, NewsBlock[]>>>)[source]?.[locale];
      return s ? newsLexical(payload, `unit/${source}`, s, "", "") : Promise.resolve(null);
    };
    // Units are one list for all languages; the story is per language, so write it per locale onto the same rows.
    const withStory = await Promise.all(units.map(async (u) => ({ ...u, story: await story(u.source, "en") })));
    const saved = await payload.update({ collection: "offices", id: office.id, locale: "en", data: { units: withStory }, context: ctx() });
    for (const locale of ["fr", "de", "nl"] as const) {
      const translated = await Promise.all(units.map((u) => story(u.source, locale)));
      if (!translated.some(Boolean)) continue;
      const rows = (saved.units ?? []).map((row, i) => ({ ...withStory[i], id: row.id, story: translated[i] ?? undefined }));
      await payload.update({ collection: "offices", id: office.id, locale, data: { units: rows }, context: ctx() });
    }
  }
  const unknown = officeUnits.filter((u) => !offices.docs.some((o) => o.slug === u.office));
  if (unknown.length) throw new Error(`Units without office: ${unknown.map((u) => u.name).join(", ")}`);

  await payload.updateGlobal({ slug: "contact-page", locale: "en", context: ctx(), data: { ...contactPageDefaults } });
  for (const [locale, text] of Object.entries(contactPageTranslations)) {
    await payload.updateGlobal({ slug: "contact-page", locale: locale as TranslatedLocale, context: ctx(), data: text });
  }
  payload.logger.info(`[seed] contact page: ${officeUnits.length} units`);
}

type NewsInline = { text?: string; b?: boolean; i?: boolean; href?: string; br?: boolean };
type NewsBlock = { t: string; c?: NewsInline[]; items?: NewsInline[][]; file?: string; alt?: string };
type NewsSeed = {
  slug: string;
  date: string;
  title: string;
  excerpt: string;
  lead: string;
  image: string | null;
  imageAlt: string;
  body: NewsBlock[];
  source: string;
  language: "en" | "fr" | "de" | "nl";
  offices: string[];
  translations?: Partial<Record<TranslatedLocale, { title: string; excerpt: string; lead: string; body: NewsBlock[] }>>;
};

/** Inline runs → Lexical text, line breaks and links (bold = 1, italic = 2). */
function newsInline(runs: NewsInline[]) {
  const out: Record<string, unknown>[] = [];
  let link: { url: string; children: Record<string, unknown>[] } | null = null;
  for (const r of runs) {
    const node = r.br ? { type: "linebreak", version: 1 } : { ...lexText(r.text ?? ""), format: (r.b ? 1 : 0) | (r.i ? 2 : 0) };
    if (r.href && !r.br) {
      if (!link || link.url !== r.href) {
        link = { url: r.href, children: [] };
        out.push({
          ...lexBase,
          type: "link",
          version: 3,
          fields: { linkType: "custom", url: r.href, newTab: /^https?:/.test(r.href) },
          children: link.children,
        });
      }
      link.children.push(node);
    } else {
      link = null;
      out.push(node);
    }
  }
  return out;
}

/** Converted dekimo.com article blocks → Lexical, uploading inline images to Media. */
/** The alt text of an already uploaded image, in one language. */
async function mediaAlt(payload: Payload, filename: string, alt: string, locale: TranslatedLocale) {
  const { docs } = await payload.find({ collection: "media", where: { filename: { equals: filename } }, limit: 1, depth: 0 });
  if (docs[0] && alt) await payload.update({ collection: "media", id: docs[0].id, locale, data: { alt }, context: ctx() });
  return docs[0];
}

async function newsLexical(payload: Payload, slug: string, blocks: NewsBlock[], dir: string, fallbackAlt: string, locale?: TranslatedLocale) {
  const children: Record<string, unknown>[] = [];
  for (const b of blocks) {
    if (b.t === "ul" || b.t === "ol") {
      children.push({
        ...lexBase,
        type: "list",
        listType: b.t === "ol" ? "number" : "bullet",
        tag: b.t,
        start: 1,
        children: (b.items ?? []).map((item, i) => ({ ...lexBase, type: "listitem", value: i + 1, children: newsInline(item) })),
      });
    } else if (b.t === "img" && b.file) {
      const media = locale
        ? ((await mediaAlt(payload, b.file, b.alt || fallbackAlt, locale)) ?? (await upsertMedia(payload, b.file, b.alt || fallbackAlt, dir)))
        : await upsertMedia(payload, b.file, b.alt || fallbackAlt, dir);
      children.push({
        type: "upload",
        version: 3,
        format: "",
        id: createHash("md5").update(`${slug}/${b.file}`).digest("hex").slice(0, 24),
        fields: null,
        relationTo: "media",
        value: media.id,
      });
    } else if (b.t === "h2" || b.t === "h3") {
      children.push({ ...lexBase, type: "heading", tag: b.t, children: newsInline(b.c ?? []) });
    } else if (b.t === "quote") {
      children.push({ ...lexBase, type: "quote", children: newsInline(b.c ?? []) });
    } else {
      children.push({ ...lexBase, type: "paragraph", textFormat: 0, children: newsInline(b.c ?? []) });
    }
  }
  return { root: { ...lexBase, type: "root", children } } as never;
}

type NewsText = { title: string; excerpt: string; lead: string; imageAlt?: string; body: NewsBlock[] };

/**
 * Translations of the articles, one file per language (seed-data/news/translations/<lang>.json,
 * keyed by slug). Written by Claude, to be reviewed by native speakers.
 */
function newsTranslations(dir: string) {
  const out: Partial<Record<"en" | TranslatedLocale, Record<string, NewsText>>> = {};
  for (const l of ["en", "fr", "de", "nl"] as const) {
    const file = path.join(dir, "translations", `${l}.json`);
    if (fs.existsSync(file)) out[l] = JSON.parse(fs.readFileSync(file, "utf8"));
  }
  return out;
}

async function seedNews(payload: Payload) {
  const dir = path.resolve(process.cwd(), "src/payload/seed-data/news");
  const translated = newsTranslations(dir);
  const offices = await payload.find({ collection: "offices", depth: 0, pagination: false, select: { slug: true } });
  const officeId = new Map(offices.docs.map((o) => [o.slug, o.id]));
  for (const n of newsData as NewsSeed[]) {
    // English holds the English text: the original, or its translation when written in another language.
    const en: NewsText = (n.language !== "en" && translated.en?.[n.slug]) || n;
    const image = n.image ? (await upsertMedia(payload, n.image, en.imageAlt || n.imageAlt || en.title, dir)).id : null;
    const data = {
      title: en.title,
      excerpt: en.excerpt,
      lead: en.lead || null,
      image,
      body: await newsLexical(payload, n.slug, en.body, dir, en.title),
      date: n.date,
      slug: n.slug,
      source: n.source,
      language: n.language,
      offices: n.offices.map((slug) => {
        const id = officeId.get(slug);
        if (!id) throw new Error(`News "${n.slug}": unknown office "${slug}"`);
        return id;
      }),
      _status: "published" as const,
    };
    const { docs } = await payload.find({ collection: "news", where: { slug: { equals: n.slug } }, limit: 1, depth: 0, draft: true });
    const doc = await (docs[0]
      ? payload.update({ collection: "news", id: docs[0].id, locale: "en", data, context: ctx() })
      : payload.create({ collection: "news", locale: "en", data, context: ctx() })
    ).catch((e: { data?: { errors?: unknown } }) => {
      throw new Error(`News "${n.slug}": ${JSON.stringify(e.data?.errors ?? e)}`);
    });
    for (const locale of ["fr", "de", "nl"] as const) {
      // The original in its own language; otherwise the translation, if there is one.
      const t: NewsText | undefined = locale === n.language ? n : (translated[locale]?.[n.slug] ?? n.translations?.[locale]);
      if (!t) continue;
      if (n.image && t.imageAlt) await mediaAlt(payload, n.image, t.imageAlt, locale);
      await payload.update({
        collection: "news",
        id: doc.id,
        locale,
        context: ctx(),
        data: {
          title: t.title,
          excerpt: t.excerpt,
          lead: t.lead || null,
          body: await newsLexical(payload, n.slug, t.body, dir, t.title, locale),
          _status: "published",
        },
      });
    }
  }
  await payload.updateGlobal({ slug: "news-page", locale: "en", context: ctx(), data: { ...newsPageDefaults } });
  for (const [locale, text] of Object.entries(newsPageTranslations)) {
    await payload.updateGlobal({ slug: "news-page", locale: locale as TranslatedLocale, context: ctx(), data: text });
  }
  payload.logger.info(`[seed] news: ${newsData.length} articles`);

  await payload.updateGlobal({ slug: "location-page", locale: "en", context: ctx(), data: { ...locationPageDefaults } });
  for (const [locale, text] of Object.entries(locationPageTranslations)) {
    await payload.updateGlobal({ slug: "location-page", locale: locale as TranslatedLocale, context: ctx(), data: text });
  }
}

/** /quality: texts, and the certificates with their scanned pages from dekimo.com. */
async function seedQuality(payload: Payload) {
  const dir = path.resolve(process.cwd(), "src/payload/seed-data/quality");
  const certificates: {
    title: string;
    scope: string;
    standard: string;
    issuer: string;
    number: string;
    sites: string;
    since: string;
    validUntil: string;
    pages: number[];
  }[] = [];
  for (const c of qualityCertificates) {
    const pages: number[] = [];
    for (const p of c.pages) pages.push((await upsertMedia(payload, p.file, p.alt, dir)).id);
    certificates.push({
      title: c.title.en,
      scope: c.scope.en,
      standard: c.standard,
      issuer: c.issuer,
      number: c.number,
      sites: c.sites,
      since: c.since,
      validUntil: c.validUntil,
      pages,
    });
  }
  const saved = await payload.updateGlobal({
    slug: "quality-page",
    locale: "en",
    context: ctx(),
    data: { ...qualityPageDefaults, certificates },
  });
  for (const [locale, text] of Object.entries(qualityPageTranslations)) {
    const l = locale as TranslatedLocale;
    // Same rows (ids kept), with this language's title and scope.
    const rows = (saved.certificates ?? []).map((row, i) => ({
      ...certificates[i],
      id: row.id,
      title: qualityCertificates[i].title[l],
      scope: qualityCertificates[i].scope[l],
    }));
    await payload.updateGlobal({ slug: "quality-page", locale: l, context: ctx(), data: { ...text, certificates: rows } });
  }
  payload.logger.info(`[seed] quality: ${certificates.length} certificates`);
}

/**
 * The company film from the dekimo.com homepage (November 2024, about 24 MB).
 * The video is not in git: it is downloaded from dekimo.com the first time.
 */
/** /privacy: the statement in four languages (FR/DE/NL onto the English rows). */
/** Client logos for /references, matched by file name (re-running only updates the names). */
async function seedReferences(payload: Payload) {
  const { references } = referencesData as { references: { name: string; file: string }[] };
  const existing = await payload.find({ collection: "references", depth: 0, pagination: false, select: { filename: true } });
  const idByFile = new Map(existing.docs.map((d) => [d.filename, d.id]));
  for (const r of references) {
    const id = idByFile.get(r.file);
    if (id) await payload.update({ collection: "references", id, data: { name: r.name }, context: ctx() });
    else await payload.create({ collection: "references", data: { name: r.name }, filePath: path.join(referencesDir, r.file), context: ctx() });
  }
  payload.logger.info(`[seed] references: ${references.length}`);
}

async function seedPrivacy(payload: Payload) {
  const saved = await payload.updateGlobal({
    slug: "privacy-page",
    locale: "en",
    context: ctx(),
    data: { ...privacyPageDefaults, updated: privacyUpdated, sections: privacySections },
  });
  for (const [locale, tr] of Object.entries(privacyPageTranslations)) {
    await payload.updateGlobal({
      slug: "privacy-page",
      locale: locale as TranslatedLocale,
      context: ctx(),
      data: { ...tr.text, sections: (saved.sections ?? []).map((row, i) => ({ ...row, ...tr.sections[i] })) },
    });
  }
  payload.logger.info("[seed] privacy page");
}

async function seedCompanyFilm(payload: Payload) {
  const dir = path.resolve(process.cwd(), "src/payload/seed-data/film");
  const file = "dekimo-film-2024.mp4";
  const target = path.join(dir, file);
  if (!fs.existsSync(target)) {
    const url = "https://www.dekimo.com/wp-content/uploads/2024/11/1389-Dekimo-2024-6-1-web.mp4";
    payload.logger.info(`[seed] downloading the company film from ${url}`);
    const res = await fetch(url);
    if (!res.ok) throw new Error(`Company film download failed: ${res.status}`);
    fs.writeFileSync(target, Buffer.from(await res.arrayBuffer()));
  }
  const video = await upsertMedia(payload, file, "Dekimo company film (2024)", dir);
  const poster = await upsertMedia(payload, "film-poster.jpg", "Close-up of heat sinks on a circuit board", dir);
  await payload.updateGlobal({
    slug: "company-film",
    locale: "en",
    context: ctx(),
    data: { ...companyFilmDefaults, video: video.id, poster: poster.id },
  });
  for (const [locale, text] of Object.entries(companyFilmTranslations)) {
    await payload.updateGlobal({ slug: "company-film", locale: locale as TranslatedLocale, context: ctx(), data: text });
  }
  payload.logger.info("[seed] company film");
}
