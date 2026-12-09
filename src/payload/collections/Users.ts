import type { CollectionConfig } from "payload";
import { isAdmin, isAdminField, isAdminOrSelf } from "../access";

/**
 * CMS users. Three roles (rules in access.ts):
 * - admin:     everything; manages users, offices and site structure.
 * - editor:    all website content; no job applications.
 * - recruiter: vacancies, applications and CVs of the offices assigned to them.
 */
export const Users: CollectionConfig = {
  slug: "users",
  auth: true,
  admin: {
    useAsTitle: "email",
    defaultColumns: ["name", "email", "role", "offices"],
    group: "Settings",
  },
  access: {
    read: isAdminOrSelf,
    create: isAdmin,
    update: isAdminOrSelf,
    delete: isAdmin,
    admin: ({ req }) => Boolean(req.user),
  },
  hooks: {
    beforeChange: [
      // The very first account (created on the /admin "create first user" screen) becomes admin.
      async ({ data, operation, req }) => {
        if (operation === "create") {
          const { totalDocs } = await req.payload.count({ collection: "users", req });
          if (totalDocs === 0) return { ...data, role: "admin" };
        }
        return data;
      },
    ],
  },
  fields: [
    { name: "name", type: "text", required: true },
    {
      name: "role",
      type: "select",
      required: true,
      defaultValue: "editor",
      options: [
        { label: "Admin: everything, including users and site structure", value: "admin" },
        { label: "Editor: all website content, no job applications", value: "editor" },
        { label: "Recruiter: vacancies and applications of their offices", value: "recruiter" },
      ],
      admin: {
        description:
          "Editor: pages, news, cases, services, references and vacancies. Recruiter: only the vacancies and applications of the offices chosen below; nothing else.",
      },
      saveToJWT: true,
      access: { create: isAdminField, update: isAdminField },
    },
    {
      name: "offices",
      type: "relationship",
      relationTo: "offices",
      hasMany: true,
      saveToJWT: true,
      admin: {
        description: "The offices whose vacancies and applications this recruiter manages.",
        condition: (data) => data?.role === "recruiter",
      },
      access: { create: isAdminField, update: isAdminField },
    },
  ],
};
