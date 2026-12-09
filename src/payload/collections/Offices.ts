import { itemUrlField, requiredInDefaultLocale, itemOldUrlsField, rememberItemUrl } from "../fields";
import type { CollectionConfig } from "payload";
import { anyone, hiddenUnlessAdmin, isAdmin } from "../access";

/** Dekimo offices. Used for the locations block and to scope editor permissions. */
export const Offices: CollectionConfig = {
  slug: "offices",
  // When a news item, job, contact or service links to an office, only these fields come with it.
  // Not the units: their stories are long and only the location page needs them (it reads them itself).
  defaultPopulate: { slug: true, name: true, city: true, country: true, lat: true, lon: true, types: true },
  hooks: { beforeChange: [rememberItemUrl] },
  admin: { hidden: hiddenUnlessAdmin,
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
      label: "Key",
      admin: { description: 'Internal key, set once, e.g. "gent". Links in the CMS use it (e.g. "/locations/gent").' },
    },
    itemUrlField("offices"),
    itemOldUrlsField(),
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
    {
      name: "units",
      type: "array",
      labels: { singular: "Unit", plural: "Units" },
      admin: { description: "The Dekimo units in this city (e.g. Dekimo Gent, Dekimo Experts Gent), shown on the contact page." },
      fields: [
        {
          type: "row",
          fields: [
            { name: "name", type: "text", required: true },
            {
              name: "type",
              type: "select",
              required: true,
              options: [
                { label: "Product development & PCB Assembly", value: "development" },
                { label: "On-site Consultancy", value: "consultancy" },
                { label: "Test & Certification Lab", value: "lab" },
                { label: "Partner", value: "partner" },
              ],
            },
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
        { name: "contact", label: "Contact person", type: "relationship", relationTo: "contacts" },
        {
          name: "story",
          type: "richText",
          localized: true,
          admin: { description: "About this unit, shown on the location page (/locations/[city])." },
        },
        { name: "source", type: "text", admin: { description: "Page on dekimo.com this came from." } },
      ],
    },
  ],
};
