import type { Field, GlobalConfig } from "payload";
import { hiddenForRecruiters, isAdminOrEditor, publishedOrLoggedIn } from "../access";
import { locationPageDefaults } from "../../lib/location-page";
import { revalidateGlobalAfterChange } from "../revalidate";

type Key = keyof typeof locationPageDefaults;
const text = (name: Key, opts: { long?: boolean; description?: string } = {}): Field => {
  const admin = { placeholder: locationPageDefaults[name], description: opts.description };
  return opts.long ? { name, type: "textarea", localized: true, admin } : { name, type: "text", localized: true, admin };
};

/** Texts shared by the location pages. Units, addresses and stories are edited under Offices. */
export const LocationPage: GlobalConfig = {
  slug: "location-page",
  label: "Location pages",
  admin: { hidden: hiddenForRecruiters, group: "Company", description: "Texts shared by all location pages. Each location's units and stories are edited under Offices." },
  // Drafts: changes are saved as a draft (live preview) and go online with "Publish".
  access: { read: publishedOrLoggedIn, update: isAdminOrEditor },
  versions: { drafts: { autosave: { interval: 2000 } }, max: 20 },
  hooks: { afterChange: [revalidateGlobalAfterChange] },
  fields: [
    {
      type: "collapsible",
      label: "Page",
      fields: [
        text("eyebrow"),
        text("unitsOne"),
        text("unitsMany", { description: "{count} = number of units." }),
        text("allLocations"),
        text("contactHeading"),
        text("yourContact"),
        text("onlyIn", { description: "Shown when a story has no text in this language. {language} = the language it is written in." }),
      ],
    },
    {
      type: "collapsible",
      label: "Jobs and news",
      fields: [
        text("jobsHeading", { description: "{city}" }),
        text("jobsEmpty", { long: true, description: "{city}" }),
        text("jobsCity", { description: "{count}, {city}" }),
        text("jobsCityOne", { description: "{city}; used when there is exactly one position." }),
        text("jobsAll"),
        text("newsHeading", { description: "{city}" }),
        text("previous"),
        text("next"),
      ],
    },
    { type: "collapsible", label: "SEO", fields: [text("metaTitle", { description: "{city}, {country}" }), text("metaDescription", { long: true, description: "{city}, {units}" })] },
  ],
};
