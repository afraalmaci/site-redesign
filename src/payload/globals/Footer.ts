import type { GlobalConfig } from "payload";
import { anyone, hiddenUnlessAdmin, isAdmin } from "../access";
import { linkGroup, requiredInDefaultLocale, hrefField } from "../fields";
import { revalidateGlobalAfterChange } from "../revalidate";

/** Footer on every page. Office cities come from the Offices collection. */
export const Footer: GlobalConfig = {
  slug: "footer",
  admin: { hidden: hiddenUnlessAdmin, group: "Site" },
  access: { read: anyone, update: isAdmin },
  hooks: { afterChange: [revalidateGlobalAfterChange] },
  fields: [
    {
      name: "tagline",
      type: "text",
      localized: true,
      validate: requiredInDefaultLocale,
      admin: { description: "Large closing line at the top of the footer." },
    },
    linkGroup("cta", { required: true, label: "Button" }),
    { name: "email", type: "email", required: true },
    {
      name: "links",
      type: "array",
      admin: { description: "Footer menu." },
      fields: [
        {
          type: "row",
          fields: [
            { name: "label", type: "text", localized: true, validate: requiredInDefaultLocale },
            hrefField({ required: true }),
          ],
        },
      ],
    },
    {
      name: "social",
      type: "array",
      fields: [
        {
          type: "row",
          fields: [
            { name: "label", type: "text", required: true },
            { name: "url", type: "text", required: true },
          ],
        },
      ],
    },
    {
      name: "officesLabel",
      type: "text",
      localized: true,
      validate: requiredInDefaultLocale,
      defaultValue: "Offices",
    },
    {
      name: "certifications",
      type: "array",
      fields: [
        {
          type: "row",
          fields: [
            { name: "label", type: "text", required: true, admin: { description: 'e.g. "ISO 9001:2015"' } },
            { name: "detail", type: "text", localized: true },
          ],
        },
        hrefField({ label: "Link", description: 'Optional, e.g. "/quality".' }),
      ],
    },
    {
      name: "legal",
      label: "Legal links",
      type: "array",
      admin: { description: "Small links next to the copyright line, e.g. the privacy statement." },
      fields: [
        {
          type: "row",
          fields: [
            { name: "label", type: "text", localized: true, validate: requiredInDefaultLocale },
            hrefField({ required: true }),
          ],
        },
      ],
    },
    {
      name: "copyright",
      type: "text",
      localized: true,
      validate: requiredInDefaultLocale,
      admin: { description: "{year} is replaced with the current year." },
    },
  ],
};
