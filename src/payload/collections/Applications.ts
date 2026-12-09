import type { CollectionConfig } from "payload";
import { adminOrOwnOffice, hiddenForEditors, isAdminField } from "../access";

/** How long applications and CVs are kept (GDPR storage limitation). Shown on the form. */
export const RETENTION_MONTHS = 6;

/**
 * Applications sent through the vacancy and open-application forms.
 * Only the website (server action) creates them; editors see those of their own offices.
 */
export const Applications: CollectionConfig = {
  slug: "applications",
  admin: { hidden: hiddenForEditors,
    useAsTitle: "name",
    defaultColumns: ["name", "job", "office", "status", "createdAt"],
    group: "Careers",
    description: `Personal data: deleted automatically ${RETENTION_MONTHS} months after arrival (npm run purge:applications).`,
  },
  defaultSort: "-createdAt",
  access: {
    create: () => false,
    read: adminOrOwnOffice("office"),
    update: adminOrOwnOffice("office"),
    delete: adminOrOwnOffice("office"),
  },
  hooks: {
    afterDelete: [
      // Remove the CV together with the application.
      async ({ doc, req }) => {
        const cv = typeof doc.cv === "object" && doc.cv ? doc.cv.id : doc.cv;
        if (cv) await req.payload.delete({ collection: "cv-files", id: cv, req, overrideAccess: true });
      },
    ],
  },
  fields: [
    {
      name: "status",
      type: "select",
      defaultValue: "new",
      options: [
        { label: "New", value: "new" },
        { label: "In review", value: "review" },
        { label: "Contacted", value: "contacted" },
        { label: "Closed", value: "closed" },
      ],
      admin: { position: "sidebar" },
    },
    { name: "job", label: "Vacancy", type: "relationship", relationTo: "jobs", admin: { readOnly: true, description: "Empty = open application." } },
    {
      name: "office",
      type: "relationship",
      relationTo: "offices",
      admin: { readOnly: true, description: "Office of the vacancy, or chosen in an open application." },
      // Only admins can move an application to another office (recruiters see only their own).
      access: { update: isAdminField },
    },
    { name: "track", type: "text", admin: { readOnly: true } },
    {
      type: "row",
      fields: [
        { name: "name", type: "text", required: true, admin: { readOnly: true } },
        { name: "email", type: "email", required: true, admin: { readOnly: true } },
      ],
    },
    { name: "message", type: "textarea", admin: { readOnly: true } },
    { name: "cv", label: "CV", type: "upload", relationTo: "cv-files", admin: { readOnly: true } },
    { name: "locale", label: "Site language", type: "text", admin: { readOnly: true, position: "sidebar" } },
    { name: "consentAt", label: "Privacy consent given", type: "date", admin: { readOnly: true, position: "sidebar" } },
    {
      name: "deleteAfter",
      type: "date",
      index: true,
      admin: { readOnly: true, position: "sidebar", description: "Deleted automatically after this date." },
    },
    { name: "notes", label: "Internal notes", type: "textarea" },
  ],
};
