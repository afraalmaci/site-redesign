import { requiredInDefaultLocale } from "../fields";
import type { CollectionConfig } from "payload";
import { isLoggedIn, publishedOrLoggedIn } from "../access";
import { pageBlocks } from "../blocks";
import { slugField } from "../fields";
import { revalidateAfterChange, revalidateAfterDelete } from "../revalidate";

/** Pages built from blocks. The page with slug "home" is the homepage. */
export const Pages: CollectionConfig = {
  slug: "pages",
  admin: {
    useAsTitle: "title",
    defaultColumns: ["title", "slug", "_status", "updatedAt"],
    group: "Content",
  },
  access: {
    read: publishedOrLoggedIn,
    create: isLoggedIn,
    update: isLoggedIn,
    delete: isLoggedIn,
  },
  versions: { drafts: true, maxPerDoc: 50 },
  hooks: { afterChange: [revalidateAfterChange], afterDelete: [revalidateAfterDelete] },
  fields: [
    { name: "title", type: "text", localized: true, validate: requiredInDefaultLocale },
    slugField('Used in the URL. "home" is the homepage.'),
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
