import { requiredInEachLanguage } from "../fields";
import type { CollectionConfig } from "payload";
import { hiddenForRecruiters, isAdmin, isAdminOrEditor, publishedOrLoggedIn } from "../access";
import { autoKey, autoUrl, itemKeyField, itemUrlField, itemOldUrlsField, rememberItemUrl } from "../fields";
import { revalidateAfterChange, revalidateAfterDelete } from "../revalidate";

/** What Dekimo offers. Each service gets its own page at /services/[slug]. */
export const Services: CollectionConfig = {
  slug: "services",
  // When a case or a home page block links to a service, only what its card shows comes with it.
  defaultPopulate: { slug: true, title: true, summary: true, capabilities: { label: true }, image: true },
  admin: { hidden: hiddenForRecruiters,
    useAsTitle: "title",
    defaultColumns: ["title", "slug", "order"],
    group: "Services",
  },
  defaultSort: "order",
  access: {
    read: publishedOrLoggedIn,
    create: isAdmin,
    update: isAdminOrEditor,
    delete: isAdmin,
  },
  versions: { drafts: { autosave: { interval: 2000 } }, maxPerDoc: 50 },
  hooks: { beforeValidate: [autoKey("services", "title", true), autoUrl("services", "title", true)], beforeChange: [rememberItemUrl], afterChange: [revalidateAfterChange], afterDelete: [revalidateAfterDelete] },
  fields: [
    {
      type: "tabs",
      tabs: [
        {
          label: "Card",
          description: "How the service appears on the homepage and the services overview.",
          fields: [
            { name: "title", type: "text", localized: true, validate: requiredInEachLanguage },
            { name: "summary", type: "textarea", localized: true, validate: requiredInEachLanguage },
            { name: "image", type: "upload", relationTo: "media" },
          ],
        },
        {
          label: "Page",
          description: "The service's own page.",
          fields: [
            {
              name: "pageImage",
              type: "upload",
              relationTo: "media",
              admin: { description: "Photo on the service page and the overview. Empty = the card photo." },
            },
            { name: "headline", type: "text", localized: true, admin: { description: "Big heading at the top. Empty = the summary." } },
            {
              name: "intro",
              type: "textarea",
              localized: true,
              admin: { description: "Opening text. An empty line starts a new paragraph." },
            },
            {
              name: "facts",
              type: "array",
              maxRows: 4,
              labels: { singular: "Fact", plural: "Facts" },
              admin: { description: 'Key figures, e.g. "140.000" + "components per hour".' },
              fields: [
                {
                  type: "row",
                  fields: [
                    { name: "value", type: "text", localized: true, validate: requiredInEachLanguage },
                    { name: "label", type: "text", localized: true, validate: requiredInEachLanguage },
                  ],
                },
              ],
            },
            {
              name: "capabilities",
              type: "array",
              labels: { singular: "Capability", plural: "Capabilities" },
              fields: [
                { name: "label", type: "text", localized: true, validate: requiredInEachLanguage },
                { name: "description", type: "textarea", localized: true },
                {
                  name: "details",
                  type: "textarea",
                  localized: true,
                  admin: {
                    description:
                      'Longer text behind "Read more". Blank line = new paragraph, "- " = bullet, "## " = small heading.',
                  },
                },
                {
                  name: "key",
                  type: "text",
                  admin: {
                    description: "Anchor for links to this capability (/services/<service>#<key>). Lowercase, dashes, no spaces.",
                  },
                  validate: (v: unknown) =>
                    !v || /^[a-z0-9-]+$/.test(String(v)) || "Use lowercase letters, digits and dashes only.",
                },
                {
                  name: "points",
                  type: "array",
                  labels: { singular: "Point", plural: "Points" },
                  fields: [{ name: "label", type: "text", localized: true, validate: requiredInEachLanguage }],
                },
              ],
            },
            {
              name: "links",
              type: "array",
              labels: { singular: "Link", plural: "Links" },
              admin: { description: "Related websites, e.g. the BGEMC lab or Protoweb." },
              fields: [
                {
                  type: "row",
                  fields: [
                    { name: "label", type: "text", localized: true, validate: requiredInEachLanguage },
                    { name: "href", type: "text", required: true },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: "Contacts",
          description: "Who to contact for this service, per location (as on dekimo.com's contact pages).",
          fields: [
            {
              name: "contacts",
              type: "array",
              labels: { singular: "Contact", plural: "Contacts" },
              fields: [
                {
                  type: "row",
                  fields: [
                    { name: "office", type: "relationship", relationTo: "offices", required: true },
                    { name: "contact", label: "Person", type: "relationship", relationTo: "contacts", required: true },
                  ],
                },
                {
                  type: "row",
                  fields: [
                    { name: "address", type: "textarea", admin: { description: "Address of this unit." } },
                    { name: "phone", label: "Office phone", type: "text" },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
    itemKeyField(),
    itemUrlField("services"),
    itemOldUrlsField(),
    { name: "order", type: "number", defaultValue: 0, admin: { position: "sidebar", description: "Lower comes first." } },
  ],
};
