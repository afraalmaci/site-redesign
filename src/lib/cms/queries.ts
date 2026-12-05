import { cache } from "react";
import { getPayload } from "payload";
import config from "@payload-config";
import type { Locale } from "@/i18n";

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
