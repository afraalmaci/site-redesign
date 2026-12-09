/**
 * One-off, after migration 20261209_183508_drafts_live_preview: services had no drafts before, so
 * they have no saved version yet, and the live preview (which reads the latest version) cannot see
 * them. Saving each one again as published stores that first version. Changes no content and no
 * address. Safe to run twice.
 *
 *   npx cross-env NODE_OPTIONS=--no-deprecation payload run src/payload/backfill-versions.ts
 */
import { getPayload } from "payload";
import config from "@payload-config";

const payload = await getPayload({ config });
const context = { disableRevalidate: true, skipOldUrls: true };

const { docs } = await payload.find({ collection: "services", depth: 0, pagination: false, select: { title: true, _status: true } });
let saved = 0;
for (const doc of docs) {
  const { totalDocs } = await payload.findVersions({ collection: "services", where: { parent: { equals: doc.id } }, limit: 1, depth: 0 });
  if (totalDocs > 0 || doc._status !== "published") continue;
  await payload.update({ collection: "services", id: doc.id, data: { _status: "published" }, context });
  saved++;
}
console.log(`services: ${docs.length}, first version saved for ${saved}`);
process.exit(0);
