import type { Field, GlobalConfig } from "payload";
import { hiddenForRecruiters, isAdminOrEditor, publishedOrLoggedIn } from "../access";
import { servicesPageDefaults } from "../../lib/services-page";
import { revalidateGlobalAfterChange } from "../revalidate";

type Key = keyof typeof servicesPageDefaults;
const text = (name: Key, opts: { long?: boolean; description?: string } = {}): Field => {
  const admin = { placeholder: servicesPageDefaults[name], description: opts.description };
  return opts.long ? { name, type: "textarea", localized: true, admin } : { name, type: "text", localized: true, admin };
};

/** Texts of /services and around each service page. Empty = English default. */
export const ServicesPage: GlobalConfig = {
  slug: "services-page",
  label: "Services page",
  admin: { hidden: hiddenForRecruiters,
    group: "Services",
    description: "Texts around the service pages. The services themselves are under Services → Services. The section's name and URL are set in Site → Sections.",
  },
  // Drafts: changes are saved as a draft (live preview) and go online with "Publish".
  access: { read: publishedOrLoggedIn, update: isAdminOrEditor },
  versions: { drafts: { autosave: { interval: 2000 } }, max: 20 },
  hooks: { afterChange: [revalidateGlobalAfterChange] },
  fields: [
    {
      type: "collapsible",
      label: "Overview page",
      fields: [text("heading", { description: "{name} = the section's name (Site → Sections), {name_lower} = in lowercase." }), text("intro", { long: true }), text("discover", { description: "{title} = service, {title_lower} = in lowercase." })],
    },
    {
      type: "collapsible",
      label: "Service page",
      fields: [
        text("capabilitiesHeading"),
        text("readMore", { description: "Opens a capability's full text." }),
        text("showLess"),
        text("casesHeading"),
        text("allCases"),
        text("contactsHeading"),
        text("contactsIntro", { description: "{title} = service." }),
        text("phone"),
        text("email"),
        text("otherServices", { description: "{name} = the section's name (Site → Sections), {name_lower} = in lowercase." }),
        text("allServices", { description: "{name} = the section's name (Site → Sections), {name_lower} = in lowercase." }),
        text("visionLink", { description: "Consultancy page only: link to the vision on the About page." }),
      ],
    },
    { type: "collapsible", label: "SEO", fields: [text("metaTitle", { description: "Browser tab title. {name} = the section's name (Site → Sections)." }), text("metaDescription", { long: true })] },
  ],
};
