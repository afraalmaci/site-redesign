import { requiredInEachLanguage } from "../fields";
import type { CollectionConfig } from "payload";
import { hiddenForRecruiters, isAdminOrEditor, publishedOrLoggedIn } from "../access";
import { autoKey, autoUrl, itemKeyField, itemUrlField, itemOldUrlsField, rememberItemUrl } from "../fields";
import { revalidateAfterChange, revalidateAfterDelete } from "../revalidate";

/** Customer case studies: a card (homepage, lists) and a story page at /cases/[slug]. */
export const Cases: CollectionConfig = {
  slug: "cases",
  labels: { singular: "Case", plural: "Cases" },
  admin: { hidden: hiddenForRecruiters,
    useAsTitle: "client",
    defaultColumns: ["client", "title", "sector", "order", "_status"],
    group: "Cases",
  },
  defaultSort: "order",
  access: {
    read: publishedOrLoggedIn,
    create: isAdminOrEditor,
    update: isAdminOrEditor,
    delete: isAdminOrEditor,
  },
  versions: { drafts: { autosave: { interval: 2000 } }, maxPerDoc: 50 },
  hooks: { beforeValidate: [autoKey("cases", "title", true), autoUrl("cases", "title", true)], beforeChange: [rememberItemUrl], afterChange: [revalidateAfterChange], afterDelete: [revalidateAfterDelete] },
  fields: [
    {
      type: "tabs",
      tabs: [
        {
          label: "Card",
          description: "How the case appears in lists and on the homepage.",
          fields: [
            { name: "client", type: "text", required: true },
            { name: "title", type: "text", localized: true, validate: requiredInEachLanguage },
            { name: "sector", type: "text", localized: true, validate: requiredInEachLanguage },
            { name: "services", type: "relationship", relationTo: "services", hasMany: true },
            { name: "summary", type: "textarea", localized: true, validate: requiredInEachLanguage },
            {
              name: "highlights",
              type: "array",
              maxRows: 4,
              fields: [{ name: "label", type: "text", localized: true, validate: requiredInEachLanguage }],
            },
            {
              type: "row",
              fields: [
                { name: "image", type: "upload", relationTo: "media", admin: { description: "Product photo, ideally on white. Empty = the logo is shown." } },
                { name: "logo", type: "upload", relationTo: "media", admin: { description: "Client logo." } },
              ],
            },
          ],
        },
        {
          label: "Story",
          description: "The case page, in sections (e.g. The client, The challenge, What we did, The result).",
          fields: [
            {
              name: "sections",
              type: "array",
              labels: { singular: "Section", plural: "Sections" },
              fields: [
                { name: "title", type: "text", localized: true, validate: requiredInEachLanguage },
                { name: "body", type: "richText", localized: true },
              ],
            },
            {
              name: "quote",
              type: "group",
              admin: { description: "Optional quote, shown large." },
              fields: [
                { name: "text", type: "textarea", localized: true },
                { name: "author", type: "text", localized: true },
              ],
            },
            {
              name: "video",
              type: "group",
              admin: { description: "Optional link to a video about the case (opens on the video site)." },
              fields: [
                {
                  type: "row",
                  fields: [
                    { name: "url", type: "text" },
                    { name: "label", type: "text", localized: true },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
    itemKeyField(),
    itemUrlField("cases"),
    itemOldUrlsField(),
    { name: "order", type: "number", defaultValue: 0, admin: { position: "sidebar", description: "Lower comes first. The first case is featured on /cases." } },
  ],
};
