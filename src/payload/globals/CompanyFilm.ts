import type { Field, GlobalConfig } from "payload";
import { hiddenForRecruiters, isAdminOrEditor, publishedOrLoggedIn } from "../access";
import { companyFilmDefaults } from "../../lib/company-film";
import { revalidateGlobalAfterChange } from "../revalidate";

type Key = keyof typeof companyFilmDefaults;
const text = (name: Key, opts: { long?: boolean; description?: string } = {}): Field => {
  const admin = { placeholder: companyFilmDefaults[name], description: opts.description };
  return opts.long ? { name, type: "textarea", localized: true, admin } : { name, type: "text", localized: true, admin };
};

/** The company film: one video, shown on the homepage, on /about and from the header. */
export const CompanyFilm: GlobalConfig = {
  slug: "company-film",
  label: "Company film",
  admin: { hidden: hiddenForRecruiters,
    group: "Company",
    description: "The film shown on the homepage, on the About page and behind the header's Film button. Leave the video empty to hide it everywhere.",
  },
  // Drafts: changes are saved as a draft (live preview) and go online with "Publish".
  access: { read: publishedOrLoggedIn, update: isAdminOrEditor },
  versions: { drafts: { autosave: { interval: 2000 } }, max: 20 },
  hooks: { afterChange: [revalidateGlobalAfterChange] },
  fields: [
    {
      type: "row",
      fields: [
        { name: "video", type: "upload", relationTo: "media", filterOptions: { mimeType: { contains: "video" } }, admin: { description: "MP4 or WebM. Loads only when someone presses play." } },
        { name: "poster", type: "upload", relationTo: "media", filterOptions: { mimeType: { contains: "image" } }, admin: { description: "Shown before the film plays." } },
      ],
    },
    text("eyebrow"),
    text("heading"),
    text("body", { long: true }),
    text("play"),
    text("headerLabel", { description: "Short label of the button in the header." }),
    text("close"),
    text("title", { description: "Name of the video for screen readers." }),
  ],
};
