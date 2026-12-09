import type { Field, GlobalConfig } from "payload";
import { hiddenForRecruiters, isAdminOrEditor, publishedOrLoggedIn } from "../access";
import { aboutDefaults, type AboutText } from "../../lib/about-page";
import { hrefField, requiredInEachLanguage } from "../fields";
import { revalidateGlobalAfterChange } from "../revalidate";

const text = (name: keyof AboutText, opts: { long?: boolean; description?: string } = {}): Field => {
  const admin = { placeholder: aboutDefaults[name], description: opts.description };
  return opts.long ? { name, type: "textarea", localized: true, admin } : { name, type: "text", localized: true, admin };
};
const t = (name: string): Field => ({ name, type: "text", localized: true, validate: requiredInEachLanguage });
const list = (name: string, fields: Field[], description?: string): Field => ({
  name,
  type: "array",
  admin: { description: description ?? "Empty = the default list." },
  fields,
});

/** /about. Empty texts and lists fall back to the English defaults. */
export const AboutPage: GlobalConfig = {
  slug: "about-page",
  label: "About page",
  admin: { hidden: hiddenForRecruiters, group: "Company" },
  // Drafts: changes are saved as a draft (live preview) and go online with "Publish".
  access: { read: publishedOrLoggedIn, update: isAdminOrEditor },
  versions: { drafts: { autosave: { interval: 2000 } }, max: 20 },
  hooks: { afterChange: [revalidateGlobalAfterChange] },
  fields: [
    {
      type: "tabs",
      tabs: [
        {
          label: "Intro",
          fields: [
            text("eyebrow"),
            text("heading"),
            text("intro", { long: true }),
            list("stats", [{ type: "row", fields: [t("value"), t("label")] }], 'Key figures, e.g. "480+" + "Professionals".'),
            text("offeringsHeading"),
            list("offerings", [t("label")]),
            text("sectorsHeading"),
            list("sectors", [t("label")]),
          ],
        },
        {
          label: "Vision & group",
          fields: [
            text("visionHeading"),
            text("visionBody", { long: true, description: "An empty line starts a new paragraph." }),
            text("domainsHeading"),
            list("domains", [t("label")]),
            text("groupHeading"),
            text("groupIntro", { long: true }),
            list("group", [
              { type: "row", fields: [t("name"), t("role")] },
              { name: "body", type: "textarea", localized: true },
              hrefField({ description: "Link, e.g. /services/consultancy" }),
            ]),
            text("valuesHeading"),
            text("valuesLink", { description: "Link to the careers page under the values." }),
            list("values", [t("title"), { name: "body", type: "textarea", localized: true }]),
          ],
        },
        {
          label: "Locations & references",
          fields: [
            text("locationsHeading"),
            text("locationsIntro"),
            text("unitDevelopment"),
            text("unitConsultancy"),
            text("unitLab"),
            text("referencesHeading"),
            text("referencesIntro"),
            list("references", [{ name: "name", type: "text", required: true }], "Client names shown in the moving band."),
            text("referencesAll", { description: "Link under the band to the References page." }),
            {
              type: "collapsible",
              label: "References page",
              admin: { description: "The logos themselves are in Company → References." },
              fields: [
                text("referencesPageHeading"),
                text("referencesPageIntro", { long: true }),
                text("referencesSearch", { description: "Label of the search box." }),
                text("referencesCount", { description: "{count} = number of clients shown." }),
                text("referencesCountOne", { description: "When exactly one client matches." }),
                text("referencesNone", { description: "{query} = what was typed." }),
              ],
            },
            text("certificationsHeading"),
            list("certifications", [{ type: "row", fields: [t("label"), t("detail")] }]),
          ],
        },
        {
          label: "SEO",
          fields: [text("metaTitle"), text("metaDescription", { long: true })],
        },
      ],
    },
  ],
};
