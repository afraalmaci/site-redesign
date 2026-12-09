import type { Field, GlobalConfig } from "payload";
import { hiddenForRecruiters, isAdminOrEditor, publishedOrLoggedIn } from "../access";
import { careersDefaults, defaultTracks } from "../../lib/careers";
import { jobTracks } from "../collections/Jobs";
import { revalidateGlobalAfterChange } from "../revalidate";

type Key = keyof typeof careersDefaults;

const text = (name: Key, opts: { long?: boolean; description?: string } = {}): Field => {
  const admin = { placeholder: careersDefaults[name], description: opts.description };
  return opts.long ? { name, type: "textarea", localized: true, admin } : { name, type: "text", localized: true, admin };
};
const group = (label: string, fields: Field[]): Field => ({ type: "collapsible", label, fields });

/** Texts of /careers, the vacancy pages and the application form. Empty = English default. */
export const Careers: GlobalConfig = {
  slug: "careers",
  label: "Careers page",
  admin: { hidden: hiddenForRecruiters, group: "Careers", description: "Texts around the vacancies. Leave a field empty to use the English default." },
  // Drafts: changes are saved as a draft (live preview) and go online with "Publish".
  access: { read: publishedOrLoggedIn, update: isAdminOrEditor },
  versions: { drafts: { autosave: { interval: 2000 } }, max: 20 },
  hooks: { afterChange: [revalidateGlobalAfterChange] },
  fields: [
    {
      type: "tabs",
      tabs: [
        {
          label: "Overview page",
          fields: [
            group("Top", [
              text("heading"),
              text("intro", { long: true }),
              text("ctaLabel"),
              text("positionsCount", { description: "{n} = number of open positions." }),
            ]),
            group("Areas", [
              text("tracksHeading"),
              {
                name: "tracks",
                type: "array",
                maxRows: 4,
                admin: { description: "One row per area; the order on the page is fixed." },
                fields: [
                  {
                    name: "track",
                    type: "select",
                    required: true,
                    options: [...jobTracks],
                    defaultValue: defaultTracks[0].track,
                  },
                  { name: "title", type: "text", localized: true },
                  { name: "body", type: "textarea", localized: true },
                  { name: "points", type: "array", fields: [{ name: "label", type: "text", localized: true }] },
                ],
              },
            ]),
            group("Vacancy list", [
              text("jobsHeading"),
              text("filterTrack"),
              text("filterLocation"),
              text("allTracks"),
              text("allLocations"),
              text("noResults", { long: true }),
            ]),
            group("Values", [
              text("valuesHeading"),
              {
                name: "values",
                type: "array",
                fields: [
                  { name: "title", type: "text", localized: true },
                  { name: "body", type: "textarea", localized: true },
                ],
              },
            ]),
            group("Open application", [text("openHeading"), text("openBody", { long: true })]),
            group("SEO", [text("metaTitle"), text("metaDescription", { long: true })]),
          ],
        },
        {
          label: "Vacancy page",
          fields: [
            text("backToJobs"),
            text("postedOn", { description: "{date} = posting date." }),
            text("writtenIn", { description: "Shown when the vacancy is in another language than the site. {language} = its language." }),
            text("applyHeading"),
            text("contactHeading"),
            text("contactLinkedIn", { description: "Screen-reader text of the LinkedIn icon. {name} = contact person." }),
            text("shareHeading"),
            text("shareLinkedIn"),
            text("shareEmail"),
            text("copyLink"),
            text("linkCopied"),
          ],
        },
        {
          label: "Application form",
          fields: [
            text("formName"),
            text("formEmail"),
            text("formMessage"),
            text("formCv"),
            text("formCvHint"),
            text("formTrack"),
            text("formOffice"),
            text("formAny"),
            text("formConsent", { long: true, description: "{months} = how long applications are kept." }),
            text("formPrivacyLink", { description: "Link to /privacy after the consent text." }),
            text("formSubmit"),
            text("formSending"),
            text("formSuccessHeading"),
            text("formSuccessBody", { long: true }),
            group("Error messages", [
              text("errorRequired"),
              text("errorEmail"),
              text("errorCvType"),
              text("errorCvSize"),
              text("errorConsent"),
              text("errorGeneric"),
            ]),
          ],
        },
      ],
    },
  ],
};
