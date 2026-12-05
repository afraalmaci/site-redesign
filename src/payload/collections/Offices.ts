import { requiredInDefaultLocale } from "../fields";
import type { CollectionConfig } from "payload";
import { anyone, isAdmin } from "../access";

/** Dekimo offices. Used for the locations block and to scope editor permissions. */
export const Offices: CollectionConfig = {
  slug: "offices",
  admin: {
    useAsTitle: "name",
    defaultColumns: ["name", "city", "country", "types"],
    group: "Company",
  },
  defaultSort: "city",
  access: {
    read: anyone,
    create: isAdmin,
    update: isAdmin,
    delete: isAdmin,
  },
  fields: [
    { name: "name", type: "text", localized: true, validate: requiredInDefaultLocale },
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
        { name: "city", type: "text", localized: true, validate: requiredInDefaultLocale },
        { name: "country", type: "text", localized: true, validate: requiredInDefaultLocale },
      ],
    },
    {
      name: "types",
      type: "select",
      hasMany: true,
      required: true,
      options: [
        { label: "Product development & PCB Assembly", value: "development" },
        { label: "On-site Consultancy", value: "consultancy" },
        { label: "Test & Certification Lab", value: "lab" },
      ],
    },
    {
      type: "row",
      fields: [
        {
          name: "lat",
          label: "Latitude",
          type: "number",
          admin: { description: "For the map in the homepage animation, e.g. 51.05 (Gent)." },
        },
        { name: "lon", label: "Longitude", type: "number", admin: { description: "e.g. 3.72 (Gent)." } },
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
