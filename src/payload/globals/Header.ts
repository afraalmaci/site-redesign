import type { GlobalConfig } from "payload";
import { anyone, hiddenUnlessAdmin, isAdmin } from "../access";
import { hrefField, linkGroup, requiredInDefaultLocale } from "../fields";
import { revalidateGlobalAfterChange } from "../revalidate";

/** Main navigation, shown in the floating glass header on every page. */
export const Header: GlobalConfig = {
  slug: "header",
  admin: { hidden: hiddenUnlessAdmin, group: "Site" },
  access: { read: anyone, update: isAdmin },
  hooks: { afterChange: [revalidateGlobalAfterChange] },
  fields: [
    {
      name: "nav",
      label: "Menu",
      type: "array",
      maxRows: 7,
      admin: {
        description: "Addresses without the language, e.g. /cases. To rename a section (name and address), use Site → Sections.",
      },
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
    linkGroup("cta", { required: true, label: "Button (right)" }),
  ],
};
