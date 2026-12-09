import { requiredInEachLanguage } from "../fields";
import type { CollectionConfig, Field } from "payload";
import { hiddenForRecruiters, isAdminOrEditor, publishedOrLoggedIn } from "../access";
import { pageBlocks } from "../blocks";
import { slugField } from "../fields";
import { isSectionKey, loadSectionUrls } from "../../lib/sections";
import { revalidateAfterChange, revalidateAfterDelete } from "../revalidate";

/** Pages built from blocks. The page with slug "home" is the homepage. */
export const Pages: CollectionConfig = {
  slug: "pages",
  admin: { hidden: hiddenForRecruiters,
    useAsTitle: "title",
    defaultColumns: ["title", "slug", "_status", "updatedAt"],
    group: "Pages",
  },
  access: {
    read: publishedOrLoggedIn,
    create: isAdminOrEditor,
    update: isAdminOrEditor,
    delete: isAdminOrEditor,
  },
  versions: { drafts: { autosave: { interval: 2000 } }, maxPerDoc: 50 },
  hooks: { afterChange: [revalidateAfterChange], afterDelete: [revalidateAfterDelete] },
  fields: [
    { name: "title", type: "text", localized: true, validate: requiredInEachLanguage },
    {
      ...slugField('Used in the URL. "home" is the homepage.'),
      // A page cannot take the address of a section (Site → Sections).
      validate: (async (value: unknown, { req }: { req: { payload: unknown } }) => {
        if (typeof value !== "string" || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value)) return "Lowercase letters, numbers and dashes only.";
        const urls = await loadSectionUrls(req.payload as never, undefined, 0);
        if (isSectionKey(value) || Object.values(urls).some((byKey) => Object.values(byKey).includes(value))) return `"${value}" is the address of a section of the site (Site → Sections).`;
        return true;
      }) as never,
    } as Field,
    {
      type: "tabs",
      tabs: [
        {
          label: "Content",
          fields: [{ name: "layout", type: "blocks", blocks: pageBlocks, required: true }],
        },
        {
          label: "SEO",
          name: "meta",
          fields: [
            { name: "title", type: "text", localized: true, admin: { description: "Defaults to the page title." } },
            { name: "description", type: "textarea", localized: true },
          ],
        },
      ],
    },
  ],
};
