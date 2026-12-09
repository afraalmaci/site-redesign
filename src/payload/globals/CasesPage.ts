import type { Field, GlobalConfig } from "payload";
import { hiddenForRecruiters, isAdminOrEditor, publishedOrLoggedIn } from "../access";
import { casesPageDefaults } from "../../lib/cases-page";
import { revalidateGlobalAfterChange } from "../revalidate";

type Key = keyof typeof casesPageDefaults;
const text = (name: Key, opts: { long?: boolean; description?: string } = {}): Field => {
  const admin = { placeholder: casesPageDefaults[name], description: opts.description };
  return opts.long ? { name, type: "textarea", localized: true, admin } : { name, type: "text", localized: true, admin };
};

/** Texts of /cases and around each case page. Empty = English default. */
export const CasesPage: GlobalConfig = {
  slug: "cases-page",
  label: "Cases page",
  admin: { hidden: hiddenForRecruiters, group: "Cases", description: "Texts around the cases. The cases themselves are under Cases → Cases." },
  // Drafts: changes are saved as a draft (live preview) and go online with "Publish".
  access: { read: publishedOrLoggedIn, update: isAdminOrEditor },
  versions: { drafts: { autosave: { interval: 2000 } }, max: 20 },
  hooks: { afterChange: [revalidateGlobalAfterChange] },
  fields: [
    {
      type: "collapsible",
      label: "Overview page",
      fields: [text("heading"), text("intro", { long: true }), text("filterLabel"), text("filterAll"), text("count", { description: "{n} = number of cases." }), text("readCase")],
    },
    {
      type: "collapsible",
      label: "Case page",
      fields: [
        text("allCases"),
        text("client"),
        text("sector"),
        text("services", { description: "Label before a case's services. {services} = that section's name (Site → Sections)." }),
        text("nextCase"),
        text("ctaHeading"),
        text("ctaBody", { long: true }),
        text("ctaLabel"),
      ],
    },
    { type: "collapsible", label: "SEO", fields: [text("metaTitle"), text("metaDescription", { long: true })] },
  ],
};
