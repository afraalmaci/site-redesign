import type { CollectionConfig } from "payload";
import { anyone, isAdmin } from "../access";

/** Dekimo offices. Used for the locations block and to scope editor permissions. */
export const Offices: CollectionConfig = {
  slug: "offices",
  admin: {
    useAsTitle: "name",
    defaultColumns: ["name", "country", "city"],
    group: "Company",
  },
  access: {
    read: anyone,
    create: isAdmin,
    update: isAdmin,
    delete: isAdmin,
  },
  fields: [
    { name: "name", type: "text", required: true, localized: true },
    {
      name: "slug",
      type: "text",
      required: true,
      unique: true,
      index: true,
      admin: { description: "URL-safe id, e.g. \"ghent\"." },
    },
    {
      type: "row",
      fields: [
        { name: "city", type: "text", required: true, localized: true },
        { name: "country", type: "text", required: true, localized: true },
      ],
    },
    { name: "address", type: "textarea" },
    {
      type: "row",
      fields: [
        { name: "phone", type: "text" },
        { name: "email", type: "email" },
      ],
    },
  ],
};
