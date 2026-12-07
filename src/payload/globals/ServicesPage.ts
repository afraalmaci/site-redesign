import type { Field, GlobalConfig } from "payload";
import { anyone, isLoggedIn } from "../access";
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
  admin: { group: "Content", description: "Texts around the services. The services themselves are under Content → Services." },
  access: { read: anyone, update: isLoggedIn },
  hooks: { afterChange: [revalidateGlobalAfterChange] },
  fields: [
    {
      type: "collapsible",
      label: "Overview page",
      fields: [text("heading"), text("intro", { long: true }), text("discover", { description: "{title} = service, {title_lower} = in lowercase." })],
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
        text("otherServices"),
        text("allServices"),
        text("visionLink", { description: "Consultancy page only: link to the vision on the About page." }),
      ],
    },
    { type: "collapsible", label: "SEO", fields: [text("metaTitle"), text("metaDescription", { long: true })] },
  ],
};
