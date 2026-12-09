import type { CollectionConfig } from "payload";
import { contentOrOwnOffice, createInOwnOffice, keepInOwnOffice, officeBound, ownOfficeByDefault, publishedOrLoggedIn, userOfficeIds } from "../access";
import { adminOnlyField, autoKey, autoUrl, itemKeyField, itemUrlField, itemOldUrlsField, rememberItemUrl, requiredInEachLanguage } from "../fields";
import { revalidateAfterChange, revalidateAfterDelete } from "../revalidate";

export const jobTracks = [
  { label: "Development", value: "development" },
  { label: "Consultancy", value: "consultancy" },
  { label: "Test and Certification", value: "test-and-certification" },
  { label: "Other", value: "other" },
] as const;
export type JobTrack = (typeof jobTracks)[number]["value"];

/**
 * Vacancies. Each one is written once, in the language of the office that posts it
 * (as on dekimo.com), so the text fields are not translated per site language.
 * Editors can only manage vacancies of their own offices.
 */
export const Jobs: CollectionConfig = {
  slug: "jobs",
  labels: { singular: "Vacancy", plural: "Vacancies" },
  admin: {
    useAsTitle: "title",
    defaultColumns: ["title", "office", "track", "language", "publishedAt", "_status"],
    group: "Careers",
    listSearchableFields: ["title"],
  },
  defaultSort: "-publishedAt",
  access: {
    read: publishedOrLoggedIn,
    create: createInOwnOffice,
    update: contentOrOwnOffice("office"),
    delete: contentOrOwnOffice("office"),
  },
  versions: { drafts: { autosave: { interval: 2000 } }, maxPerDoc: 20 },
  hooks: { beforeValidate: [autoKey("jobs", "title", true), autoUrl("jobs", "title", true)], beforeChange: [keepInOwnOffice, rememberItemUrl], afterChange: [revalidateAfterChange], afterDelete: [revalidateAfterDelete] },
  fields: [
    { name: "title", type: "text", localized: true, validate: requiredInEachLanguage },
    itemKeyField(),
    itemUrlField("jobs"),
    itemOldUrlsField(),
    {
      type: "row",
      fields: [
        {
          name: "office",
          type: "relationship",
          relationTo: "offices",
          required: true,
          // Recruiters pick one of their own offices (and start in it); admins and editors any office.
          // The keepInOwnOffice hook enforces it on every save.
          filterOptions: ({ req }) => (officeBound(req) ? { id: { in: userOfficeIds(req) } } : true),
          defaultValue: ownOfficeByDefault,
        },
        { name: "track", type: "select", required: true, options: [...jobTracks] },
        {
          name: "language",
          label: "Language of the vacancy",
          type: "select",
          required: true,
          defaultValue: "en",
          options: [
            { label: "English", value: "en" },
            { label: "Français", value: "fr" },
            { label: "Deutsch", value: "de" },
            { label: "Nederlands", value: "nl" },
          ],
          admin: { description: "The language the vacancy was written in. Other languages show their translation, or this text with a note." },
        },
      ],
    },
    {
      name: "contact",
      label: "Contact person",
      type: "relationship",
      relationTo: "contacts",
      admin: { description: "Shown next to the application form, with email and LinkedIn." },
    },
    {
      name: "contactEmail",
      label: "Email for this vacancy",
      type: "email",
      admin: { description: "Optional. Replaces the person's own email on this vacancy, e.g. a shared HR mailbox." },
    },
    {
      name: "intro",
      type: "textarea",
      localized: true,
      admin: { description: "One or two sentences shown at the top of the vacancy and in search results." },
    },
    { name: "description", type: "richText", localized: true, validate: requiredInEachLanguage },
    {
      name: "publishedAt",
      label: "Posted on",
      type: "date",
      required: true,
      defaultValue: () => new Date().toISOString(),
      admin: { position: "sidebar", date: { pickerAppearance: "dayOnly" } },
    },
    {
      name: "source",
      type: "text",
      admin: { position: "sidebar", readOnly: true, condition: adminOnlyField, description: "Original vacancy on the current dekimo.com." },
    },
  ],
};
