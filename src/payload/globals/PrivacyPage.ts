import type { Field, GlobalConfig } from "payload";
import { hiddenUnlessAdmin, isAdmin, publishedOrLoggedIn } from "../access";
import { privacyPageDefaults } from "../../lib/privacy-page";
import { revalidateGlobalAfterChange } from "../revalidate";

type Key = keyof typeof privacyPageDefaults;
const text = (name: Key, opts: { long?: boolean; description?: string } = {}): Field => {
  const admin = { placeholder: privacyPageDefaults[name], description: opts.description };
  return opts.long ? { name, type: "textarea", localized: true, admin } : { name, type: "text", localized: true, admin };
};

/** /privacy: the privacy statement. Legal text, so only admins may change it. */
export const PrivacyPage: GlobalConfig = {
  slug: "privacy-page",
  label: "Privacy statement",
  admin: { hidden: hiddenUnlessAdmin,
    group: "Pages",
    description: "The /privacy page, linked in the footer and on the application form. Have changes checked by Dekimo's legal contact.",
  },
  // Drafts: changes are saved as a draft (live preview) and go online with "Publish".
  access: { read: publishedOrLoggedIn, update: isAdmin },
  versions: { drafts: { autosave: { interval: 2000 } }, max: 20 },
  hooks: { afterChange: [revalidateGlobalAfterChange] },
  fields: [
    { type: "collapsible", label: "Top", fields: [text("eyebrow"), text("heading"), text("intro", { long: true })] },
    {
      name: "updated",
      label: "Last updated",
      type: "date",
      admin: { date: { pickerAppearance: "dayOnly" }, description: "Change this date whenever the statement changes." },
    },
    {
      name: "sections",
      type: "array",
      admin: {
        description:
          "Blank line = new paragraph. Lines starting with \"- \" become a bullet list. {months} = how long applications are kept, {email} = the footer email.",
      },
      fields: [
        { name: "heading", type: "text", localized: true, required: true },
        { name: "body", type: "textarea", localized: true, required: true, admin: { rows: 10 } },
      ],
    },
    {
      type: "collapsible",
      label: "Labels",
      fields: [text("updatedLabel"), text("tocLabel"), text("questionsHeading"), text("questionsBody", { long: true }), text("close", { description: "Close button of the pop-up on the application form." })],
    },
    { type: "collapsible", label: "SEO", fields: [text("metaTitle"), text("metaDescription", { long: true })] },
  ],
};
