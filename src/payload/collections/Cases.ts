import { requiredInDefaultLocale } from "../fields";
import type { CollectionConfig } from "payload";
import { isLoggedIn, publishedOrLoggedIn } from "../access";
import { slugField } from "../fields";
import { revalidateAfterChange, revalidateAfterDelete } from "../revalidate";

/** Customer case studies. The full case page design comes later; these fields cover the cards. */
export const Cases: CollectionConfig = {
  slug: "cases",
  labels: { singular: "Case", plural: "Cases" },
  admin: {
    useAsTitle: "client",
    defaultColumns: ["client", "title", "sector", "_status"],
    group: "Content",
  },
  access: {
    read: publishedOrLoggedIn,
    create: isLoggedIn,
    update: isLoggedIn,
    delete: isLoggedIn,
  },
  versions: { drafts: true, maxPerDoc: 50 },
  hooks: { afterChange: [revalidateAfterChange], afterDelete: [revalidateAfterDelete] },
  fields: [
    { name: "client", type: "text", required: true },
    slugField(),
    { name: "title", type: "text", localized: true, validate: requiredInDefaultLocale },
    { name: "sector", type: "text", localized: true, validate: requiredInDefaultLocale },
    { name: "services", type: "relationship", relationTo: "services", hasMany: true },
    { name: "summary", type: "textarea", localized: true, validate: requiredInDefaultLocale },
    {
      name: "highlights",
      type: "array",
      maxRows: 4,
      fields: [{ name: "label", type: "text", localized: true, validate: requiredInDefaultLocale }],
    },
    { name: "image", type: "upload", relationTo: "media", required: true },
  ],
};
