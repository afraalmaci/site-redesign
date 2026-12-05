import type { CollectionAfterChangeHook, CollectionAfterDeleteHook, GlobalAfterChangeHook } from "payload";

/**
 * Pages are statically generated. When content changes, regenerate the site
 * on next request. The site is small and content is cross-linked (a case shows
 * up on the homepage), so we revalidate everything instead of guessing paths.
 *
 * Skipped outside Next.js (e.g. the seed script) and when `context.disableRevalidate` is set.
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

export const revalidateAfterChange: CollectionAfterChangeHook = async ({ doc, context }) => {
  await revalidateSite(context);
  return doc;
};

export const revalidateAfterDelete: CollectionAfterDeleteHook = async ({ doc, context }) => {
  await revalidateSite(context);
  return doc;
};

export const revalidateGlobalAfterChange: GlobalAfterChangeHook = async ({ doc, context }) => {
  await revalidateSite(context);
  return doc;
};
