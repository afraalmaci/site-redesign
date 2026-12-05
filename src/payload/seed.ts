/**
 * Seeds Payload with the approved homepage (round 6) and the content it uses.
 * Source of truth for the copy: src/content/* (captured from dekimo.com).
 *
 * Run: npm run seed
 * Safe to re-run: documents are matched by slug (media by filename) and updated.
 * English only; other languages fall back to English until translated in /admin.
 */
import path from "path";
import { getPayload, type Payload } from "payload";
import config from "@payload-config";
import { cases as siteCases, services as siteServices } from "@/content/site";
import { blocksV2 } from "@/content/v2/home";
import { blocksV5 } from "@/content/v5/home";
import type { HeroBuildBlock, ServicesShowcaseBlock, StatementBlock, CaseFeatureBlock } from "@/types/blocks";

const ctx = { disableRevalidate: true };
const imagesDir = path.resolve(process.cwd(), "public/images/dekimo");

/* ---------- helpers ---------- */

async function upsertMedia(payload: Payload, filename: string, alt: string) {
  const existing = await payload.find({ collection: "media", where: { filename: { equals: filename } }, limit: 1 });
  if (existing.docs[0]) {
    return payload.update({ collection: "media", id: existing.docs[0].id, data: { alt }, context: ctx });
  }
  return payload.create({ collection: "media", data: { alt }, filePath: path.join(imagesDir, filename), context: ctx });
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
      capabilities: s.capabilities.map((label) => ({ label })),
      image: photo ? mediaByFile.get(fileOf(photo.src)!) : undefined,
      order,
    };
    const id = await findIdBySlug(payload, "services", s.slug);
    const doc = id
      ? await payload.update({ collection: "services", id, data, context: ctx })
      : await payload.create({ collection: "services", data, context: ctx });
    serviceIds.set(s.title, doc.id);
  }
  log(`services: ${serviceIds.size}`);

  // 3. Cases. Ones without a photo are saved as drafts until someone adds one.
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
      image: image as number,
      _status: image ? ("published" as const) : ("draft" as const),
    };
    const id = await findIdBySlug(payload, "cases", c.slug);
    const doc = id
      ? await payload.update({ collection: "cases", id, data, draft: !image, context: ctx })
      : await payload.create({ collection: "cases", data, draft: !image, context: ctx });
    caseIds.set(c.slug, doc.id);
    if (!image) log(`case "${c.slug}" saved as draft (no photo yet)`);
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
  if (homeId) await payload.update({ collection: "pages", id: homeId, data: home, context: ctx });
  else await payload.create({ collection: "pages", data: home, context: ctx });
  log("homepage published");
}

await seed();
process.exit(0);
