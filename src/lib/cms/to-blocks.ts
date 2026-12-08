/**
 * Converts Payload documents into the block contracts in src/types/blocks.ts,
 * so the block components stay CMS-agnostic.
 */
import type { Case, Media as MediaDoc, Page, Service as ServiceDoc } from "@/payload-types";
import type { Block, CaseStudy, Link, Media, Service } from "@/types/blocks";
import { localizeHref, type Locale } from "@/i18n";
import type { UiLabels } from "@/lib/labels";
import type { MapCity } from "@/v5/scene/map-data";

/** Site-wide data some blocks need besides their own fields. */
export type BlockContext = { labels: UiLabels; mapCities: MapCity[] };

type Populated<T> = T | number | null | undefined;
const isDoc = <T extends object>(v: Populated<T>): v is T => typeof v === "object" && v !== null;
/** Localized text: required in English, so other languages always resolve through fallback. */
const t = (v: string | null | undefined) => v ?? "";

/**
 * Payload returns absolute URLs (serverURL + /api/media/...). Same-origin files are
 * served as relative paths so next/image treats them as local images.
 * Files in Vercel Blob come back as absolute CDN URLs (allowed in next.config.ts images).
 */
export function mediaSrc(url: string) {
  const origin = process.env.NEXT_PUBLIC_SERVER_URL?.replace(/\/+$/, "");
  return origin && url.startsWith(origin + "/") ? url.slice(origin.length) : url;
}

export function toMedia(doc: Populated<MediaDoc>, fallbackAlt = ""): Media {
  if (!isDoc(doc) || !doc.url) return { placeholder: fallbackAlt || "Image missing", alt: fallbackAlt };
  return {
    src: mediaSrc(doc.url),
    alt: t(doc.alt),
    placeholder: t(doc.alt),
    width: doc.width ?? undefined,
    height: doc.height ?? undefined,
  };
}

const toLink = (l: { label?: string | null; href?: string | null } | null | undefined, locale: Locale): Link | undefined =>
  l?.label && l.href ? { label: l.label, href: localizeHref(l.href, locale) } : undefined;

export function toService(doc: ServiceDoc, locale: Locale): Service {
  return {
    slug: doc.slug,
    title: t(doc.title),
    summary: t(doc.summary),
    capabilities: (doc.capabilities ?? []).map((c) => t(c.label)),
    href: localizeHref(`/services/${doc.slug}`, locale),
  };
}

export function toCase(doc: Case, locale: Locale): CaseStudy {
  return {
    slug: doc.slug,
    client: doc.client,
    sector: t(doc.sector),
    services: (doc.services ?? []).filter(isDoc).map((s) => t(s.title)),
    title: t(doc.title),
    summary: t(doc.summary),
    highlights: (doc.highlights ?? []).map((h) => t(h.label)),
    href: localizeHref(`/cases/${doc.slug}`, locale),
    media: toMedia(doc.image, doc.client),
    logo: doc.logo ? toMedia(doc.logo, doc.client) : undefined,
  };
}

/** Lexical paragraph(s) → statement segments; bold text = `strong`. */
type LexicalNode = { type?: string; text?: string; format?: number; children?: LexicalNode[] };
function toSegments(value: { root: { children: LexicalNode[] } } | null | undefined) {
  const segments: { text: string; strong?: boolean }[] = [];
  (value?.root.children ?? []).forEach((paragraph, i) => {
    if (i > 0) segments.push({ text: " " });
    for (const node of paragraph.children ?? []) {
      if (node.type === "text" && node.text) segments.push({ text: node.text, strong: ((node.format ?? 0) & 1) === 1 });
    }
  });
  return segments;
}

export function toBlocks(layout: Page["layout"], locale: Locale, { labels, mapCities }: BlockContext): Block[] {
  return layout.flatMap((b): Block[] => {
    switch (b.blockType) {
      case "heroBuild":
        return [
          {
            blockType: "heroBuild",
            heading: t(b.heading),
            intro: t(b.intro),
            primaryCta: toLink(b.primaryCta, locale)!,
            secondaryCta: toLink(b.secondaryCta, locale),
            scrollHint: t(b.scrollHint),
            stages: (b.stages ?? []).map((s) => ({
              title: t(s.title),
              body: t(s.body),
              href: localizeHref(s.href, locale),
              details: (s.details ?? []).map((d) => ({ label: t(d.label), body: t(d.body) })),
            })),
            closing: { heading: t(b.closing.heading), body: t(b.closing.body), cta: toLink(b.closing.cta, locale)! },
            sceneDescription: t(b.sceneDescription),
            glass: b.glass ?? false,
            labels,
            mapCities,
          },
        ];
      case "statement": {
        const media = toMedia(b.image);
        return [
          {
            blockType: "statement",
            segments: toSegments(b.text),
            media,
            caption: b.caption ?? "",
            footnote: b.footnote ?? "",
            linkPrefix: `/${locale}`,
            glass: b.glass ?? false,
          },
        ];
      }
      case "servicesShowcase":
        return [
          {
            blockType: "servicesShowcase",
            heading: t(b.heading),
            intro: b.intro ?? "",
            items: (b.items ?? [])
              .filter((it) => isDoc(it.service))
              .map((it) => {
                const service = it.service as ServiceDoc;
                return { service: toService(service, locale), media: toMedia(it.image ?? service.image, t(service.title)) };
              }),
            glass: b.glass ?? false,
            labels,
          },
        ];
      case "companyFilm":
        return [{ blockType: "companyFilm", locale, tone: b.tone ?? "light" }];
      case "caseFeature": {
        const cases = b.cases.filter(isDoc).filter((c) => c._status !== "draft");
        if (!cases.length) return [];
        return [
          {
            blockType: "caseFeature",
            heading: t(b.heading),
            cases: cases.map((c) => toCase(c, locale)),
            cta: toLink(b.cta, locale)!,
            glass: b.glass ?? false,
            labels,
          },
        ];
      }
      default:
        return [];
    }
  });
}
