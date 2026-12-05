/**
 * Deletes applications (and their CVs) whose retention period has passed.
 * Run daily on the server, e.g. cron: `npm run purge:applications`.
 */
import { getPayload } from "payload";
import config from "@payload-config";

const payload = await getPayload({ config });
const { docs } = await payload.delete({
  collection: "applications",
  where: { deleteAfter: { less_than: new Date().toISOString() } },
  overrideAccess: true,
});
payload.logger.info(`[purge] deleted ${docs.length} expired application(s)`);
process.exit(0);
