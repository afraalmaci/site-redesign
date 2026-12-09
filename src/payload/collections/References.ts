import type { CollectionConfig } from "payload";
import { anyone, hiddenForRecruiters, isAdminOrEditor } from "../access";
import { uploadDir } from "../storage";

/**
 * Client logos for /references (from dekimo.com/references). One row per
 * client: upload the logo (ideally 400 × 200 on white) and type the name.
 * The page lists them alphabetically with a search box.
 */
export const References: CollectionConfig = {
  slug: "references",
  labels: { singular: "Reference", plural: "References" },
  admin: { hidden: hiddenForRecruiters,
    group: "Company",
    useAsTitle: "name",
    defaultColumns: ["name", "filename", "updatedAt"],
    listSearchableFields: ["name"],
    description: "Client logos shown on the References page. Logos look best at 400 × 200 px on a white background.",
  },
  defaultSort: "name",
  access: {
    read: anyone,
    create: isAdminOrEditor,
    update: isAdminOrEditor,
    delete: isAdminOrEditor,
  },
  upload: {
    staticDir: uploadDir("media/references"),
    mimeTypes: ["image/*"],
    adminThumbnail: ({ doc }) => (typeof doc.url === "string" ? doc.url : null),
  },
  fields: [{ name: "name", type: "text", required: true, admin: { description: "Client name, as shown under search and to screen readers." } }],
};
