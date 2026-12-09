import type { CollectionAfterChangeHook, CollectionAfterDeleteHook, GlobalAfterChangeHook } from "payload";

/**
 * Pages are statically generated. When content changes, regenerate the site
 * on next request. The site is small and content is cross-linked (a case shows
 * up on the homepage), so we revalidate everything instead of guessing paths.
 *
 * Skipped outside Next.js (e.g. the seed script) and when `context.disableRevalidate` is set.
 * Also skipped for draft saves (autosave while editing with live preview): the published site does
 * not change until "Publish", or until a published document is unpublished.
 */
async function revalidateSite(context: Record<string, unknown>) {
  if (context.disableRevalidate) return;
  try {
    const { revalidatePath } = await import("next/cache");
    revalidatePath("/", "layout");
  } catch {
    // Not running inside a Next.js request (CLI, scripts): nothing to revalidate.
  }
}

type Status = { _status?: string | null } | null | undefined;
/** Documents without drafts always change the site; with drafts only on publish or unpublish. */
const changesPublishedSite = (doc: Status, previousDoc: Status) =>
  !doc?._status || doc._status === "published" || previousDoc?._status === "published";

export const revalidateAfterChange: CollectionAfterChangeHook = async ({ doc, previousDoc, context }) => {
  if (changesPublishedSite(doc, previousDoc)) await revalidateSite(context);
  return doc;
};

export const revalidateAfterDelete: CollectionAfterDeleteHook = async ({ doc, context }) => {
  await revalidateSite(context);
  return doc;
};

export const revalidateGlobalAfterChange: GlobalAfterChangeHook = async ({ doc, previousDoc, context }) => {
  if (changesPublishedSite(doc, previousDoc)) await revalidateSite(context);
  return doc;
};
