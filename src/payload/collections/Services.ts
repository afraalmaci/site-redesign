import { requiredInDefaultLocale } from "../fields";
import type { CollectionConfig } from "payload";
import { anyone, isAdmin, isLoggedIn } from "../access";
import { slugField } from "../fields";
import { revalidateAfterChange, revalidateAfterDelete } from "../revalidate";

/** What Dekimo offers. Each service gets its own page at /services/[slug]. */
export const Services: CollectionConfig = {
  slug: "services",
  admin: {
    useAsTitle: "title",
    defaultColumns: ["title", "slug", "order"],
    group: "Content",
  },
  defaultSort: "order",
  access: {
    read: anyone,
    create: isAdmin,
    update: isLoggedIn,
    delete: isAdmin,
  },
  hooks: { afterChange: [revalidateAfterChange], afterDelete: [revalidateAfterDelete] },
  fields: [
    { name: "title", type: "text", localized: true, validate: requiredInDefaultLocale },
    slugField(),
    { name: "summary", type: "textarea", localized: true, validate: requiredInDefaultLocale },
    {
      name: "capabilities",
      type: "array",
      labels: { singular: "Capability", plural: "Capabilities" },
      fields: [{ name: "label", type: "text", localized: true, validate: requiredInDefaultLocale }],
    },
    { name: "image", type: "upload", relationTo: "media" },
    { name: "order", type: "number", defaultValue: 0, admin: { position: "sidebar", description: "Lower comes first." } },
  ],
};
