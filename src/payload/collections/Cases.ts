import { requiredInDefaultLocale } from "../fields";
import type { CollectionConfig } from "payload";
import { hiddenForRecruiters, isAdminOrEditor, publishedOrLoggedIn } from "../access";
import { itemKeyField, itemUrlField, itemOldUrlsField, rememberItemUrl } from "../fields";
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
  versions: { drafts: true, maxPerDoc: 50 },
  hooks: { beforeChange: [rememberItemUrl], afterChange: [revalidateAfterChange], afterDelete: [revalidateAfterDelete] },
  fields: [
    {
      type: "tabs",
      tabs: [
        {
          label: "Card",
          description: "How the case appears in lists and on the homepage.",
          fields: [
            { name: "client", type: "text", required: true },
            { name: "title", type: "text", localized: true, validate: requiredInDefaultLocale },
            { name: "sector", type: "text", localized: true, validate: requiredInDefaultLocale },
            { name: "services", type: "relationship", relationTo: "services", hasMany: true },
            { name: "summary", type: "textarea", localized: true, validate: requiredInDefaultLocale },
            {
              name: "highlights",
              type: "array",
              maxRows: 4,
              fields: [{ name: "label", type: "text", localized: true, validate: requiredInDefaultLocale }],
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
                { name: "title", type: "text", localized: true, validate: requiredInDefaultLocale },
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
