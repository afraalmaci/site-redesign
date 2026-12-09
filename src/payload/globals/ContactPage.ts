import type { Field, GlobalConfig } from "payload";
import { hiddenForRecruiters, isAdminOrEditor, publishedOrLoggedIn } from "../access";
import { contactPageDefaults } from "../../lib/contact-page";
import { revalidateGlobalAfterChange } from "../revalidate";

type Key = keyof typeof contactPageDefaults;
const text = (name: Key, opts: { long?: boolean; description?: string } = {}): Field => {
  const admin = { placeholder: contactPageDefaults[name], description: opts.description };
  return opts.long ? { name, type: "textarea", localized: true, admin } : { name, type: "text", localized: true, admin };
};

/** Texts of /contact. Contact persons come from each service; addresses from Offices → Units. */
export const ContactPage: GlobalConfig = {
  slug: "contact-page",
  label: "Contact page",
  admin: { hidden: hiddenForRecruiters,
    group: "Company",
    description: "Contact persons per topic are edited on each service (Contacts tab). Addresses are edited under Offices → Units.",
  },
  // Drafts: changes are saved as a draft (live preview) and go online with "Publish".
  access: { read: publishedOrLoggedIn, update: isAdminOrEditor },
  versions: { drafts: { autosave: { interval: 2000 } }, max: 20 },
  hooks: { afterChange: [revalidateGlobalAfterChange] },
  fields: [
    {
      type: "collapsible",
      label: "Top",
      fields: [text("eyebrow"), text("heading"), text("intro", { long: true }), text("generalLabel"), text("copy"), text("copied"), { name: "generalEmail", type: "email", admin: { placeholder: contactPageDefaults.generalEmail } }],
    },
    {
      type: "collapsible",
      label: "Topics",
      fields: [
        text("routerHeading"),
        text("routerIntro", { description: "{title} = service." }),
        text("serviceLink"),
        text("showAll", { description: "{count} = number of contacts." }),
        text("showLess"),
        text("jobsTab"),
        text("jobsHeading"),
        text("jobsBody", { long: true }),
        text("jobsCta"),
      ],
    },
    {
      type: "collapsible",
      label: "Locations",
      fields: [
        text("locationsHeading"),
        text("locationsIntro"),
        text("locationsHint"),
        text("filterAll"),
        text("unitDevelopment"),
        text("unitConsultancy"),
        text("unitLab"),
        text("unitPartner"),
        text("directions"),
        text("cityPage", { description: "{city}" }),
        text("addressSoon"),
        text("phone"),
        text("email"),
      ],
    },
    { type: "collapsible", label: "SEO", fields: [text("metaTitle"), text("metaDescription", { long: true })] },
  ],
};
