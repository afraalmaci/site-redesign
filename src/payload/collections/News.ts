import type { CollectionConfig } from "payload";
import { hiddenForRecruiters, isAdminOrEditor, publishedOrLoggedIn } from "../access";
import { adminOnlyField, autoKey, autoUrl, itemKeyField, itemUrlField, requiredInEachLanguage, itemOldUrlsField, rememberItemUrl } from "../fields";
import { revalidateAfterChange, revalidateAfterDelete } from "../revalidate";

/** News articles: /news (overview) and /news/[slug]. */
export const News: CollectionConfig = {
  slug: "news",
  labels: { singular: "News article", plural: "News" },
  admin: { hidden: hiddenForRecruiters,
    useAsTitle: "title",
    defaultColumns: ["title", "date", "_status"],
    group: "News",
  },
  defaultSort: "-date",
  access: {
    read: publishedOrLoggedIn,
    create: isAdminOrEditor,
    update: isAdminOrEditor,
    delete: isAdminOrEditor,
  },
  versions: { drafts: { autosave: { interval: 2000 } }, maxPerDoc: 50 },
  hooks: { beforeValidate: [autoKey("news", "title", true), autoUrl("news", "title", true)], beforeChange: [rememberItemUrl], afterChange: [revalidateAfterChange], afterDelete: [revalidateAfterDelete] },
  fields: [
    { name: "title", type: "text", localized: true, validate: requiredInEachLanguage },
    {
      name: "excerpt",
      type: "textarea",
      localized: true,
      admin: { description: "One or two sentences for the news overview and search engines." },
    },
    {
      name: "lead",
      type: "textarea",
      localized: true,
      admin: { description: "Optional intro paragraph, shown larger above the article." },
    },
    { name: "image", type: "upload", relationTo: "media", admin: { description: "Cover image. Without one, a Dekimo visual is shown." } },
    { name: "body", type: "richText", localized: true },
    {
      name: "date",
      type: "date",
      required: true,
      index: true,
      defaultValue: () => new Date().toISOString(),
      admin: { position: "sidebar", date: { pickerAppearance: "dayOnly", displayFormat: "d MMM yyyy" } },
    },
    itemKeyField(),
    itemUrlField("news"),
    itemOldUrlsField(),
    {
      name: "offices",
      label: "Locations",
      type: "relationship",
      relationTo: "offices",
      hasMany: true,
      admin: { position: "sidebar", description: "Shown under \"News from …\" on these location pages." },
    },
    {
      name: "language",
      type: "select",
      required: true,
      defaultValue: "en",
      options: [
        { label: "English", value: "en" },
        { label: "French", value: "fr" },
        { label: "German", value: "de" },
        { label: "Dutch", value: "nl" },
      ],
      admin: {
        position: "sidebar",
        description: "Language the article is written in. Languages without their own text show it with a note.",
      },
    },
    {
      name: "source",
      type: "text",
      admin: { position: "sidebar", condition: adminOnlyField, description: "Original address on dekimo.com (for redirects)." },
    },
  ],
};
