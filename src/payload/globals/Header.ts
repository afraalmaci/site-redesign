import type { GlobalConfig } from "payload";
import { anyone, isAdmin } from "../access";
import { linkGroup, requiredInDefaultLocale } from "../fields";
import { revalidateGlobalAfterChange } from "../revalidate";

/** Main navigation, shown in the floating glass header on every page. */
export const Header: GlobalConfig = {
  slug: "header",
  admin: { group: "Site" },
  access: { read: anyone, update: isAdmin },
  hooks: { afterChange: [revalidateGlobalAfterChange] },
  fields: [
    {
      name: "nav",
      label: "Menu",
      type: "array",
      maxRows: 7,
      fields: [
        {
          type: "row",
          fields: [
            { name: "label", type: "text", localized: true, validate: requiredInDefaultLocale },
            { name: "href", type: "text", required: true, admin: { description: 'e.g. "/services"' } },
          ],
        },
      ],
    },
    linkGroup("cta", { required: true, label: "Button (right)" }),
  ],
};
