import type { GlobalConfig } from "payload";
import { hiddenUnlessAdmin, isAdmin, publishedOrLoggedIn } from "../access";
import { hrefField, linkGroup, requiredInEachLanguage } from "../fields";
import { revalidateGlobalAfterChange } from "../revalidate";

/** Main navigation, shown in the floating glass header on every page. */
export const Header: GlobalConfig = {
  slug: "header",
  admin: { hidden: hiddenUnlessAdmin, group: "Site" },
  // Drafts: changes are saved as a draft (live preview) and go online with "Publish".
  access: { read: publishedOrLoggedIn, update: isAdmin },
  versions: { drafts: { autosave: { interval: 2000 } }, max: 20 },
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
            { name: "label", type: "text", localized: true, validate: requiredInEachLanguage },
            hrefField({ required: true }),
          ],
        },
      ],
    },
    linkGroup("cta", { required: true, label: "Button (right)" }),
  ],
};
