import path from "path";
import { fileURLToPath } from "url";
import type { CollectionConfig } from "payload";
import { adminOrOwnOffice } from "../access";

const dirname = path.dirname(fileURLToPath(import.meta.url));

export const CV_MIME_TYPES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];
export const CV_MAX_BYTES = 10 * 1024 * 1024;

/**
 * CVs uploaded with applications. Stored outside /public and served only through
 * Payload, so the read rule below applies to every download.
 */
export const CvFiles: CollectionConfig = {
  slug: "cv-files",
  labels: { singular: "CV", plural: "CVs" },
  admin: { group: "Careers", hidden: ({ user }) => user?.role !== "admin", useAsTitle: "filename" },
  access: {
    create: () => false,
    read: adminOrOwnOffice("office"),
    update: () => false,
    delete: adminOrOwnOffice("office"),
  },
  upload: {
    staticDir: path.resolve(dirname, "../../../private/cv-files"),
    mimeTypes: CV_MIME_TYPES,
  },
  fields: [{ name: "office", type: "relationship", relationTo: "offices", admin: { readOnly: true } }],
};
