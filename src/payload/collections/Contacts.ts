import type { CollectionConfig } from "payload";
import { anyone, isAdminOrEditor, isLoggedIn } from "../access";
import { revalidateAfterChange, revalidateAfterDelete } from "../revalidate";

/**
 * People candidates can contact about a vacancy (HR, office managers).
 * Edited once here; every vacancy that links to the person updates with it.
 */
export const Contacts: CollectionConfig = {
  slug: "contacts",
  labels: { singular: "Contact person", plural: "Contact persons" },
  admin: {
    useAsTitle: "name",
    defaultColumns: ["name", "email", "offices"],
    group: "Company",
  },
  defaultSort: "name",
  access: { read: anyone, create: isLoggedIn, update: isLoggedIn, delete: isAdminOrEditor },
  hooks: { afterChange: [revalidateAfterChange], afterDelete: [revalidateAfterDelete] },
  fields: [
    {
      type: "row",
      fields: [
        { name: "name", type: "text", required: true },
        { name: "role", type: "text", localized: true, admin: { description: 'Optional, e.g. "HR manager".' } },
      ],
    },
    {
      type: "row",
      fields: [
        { name: "email", type: "email", required: true },
        { name: "phone", type: "text" },
      ],
    },
    {
      name: "linkedin",
      label: "LinkedIn profile",
      type: "text",
      admin: { description: "Full URL, e.g. https://www.linkedin.com/in/…" },
      validate: (v: unknown) =>
        !v || (typeof v === "string" && /^https:\/\/([a-z]+\.)?linkedin\.com\//.test(v)) ? true : "Use a https://linkedin.com/… URL.",
    },
    { name: "photo", type: "upload", relationTo: "media" },
    { name: "offices", type: "relationship", relationTo: "offices", hasMany: true },
  ],
};
