import { getPayload } from "payload";
import config from "@payload-config";

const payload = await getPayload({ config });
const { docs } = await payload.find({ collection: "media", limit: 1000 });
console.log(`Deleting ${docs.length} media records...`);
for (const doc of docs) {
  await payload.delete({ collection: "media", id: doc.id });
}
console.log("Done.");
process.exit(0);
