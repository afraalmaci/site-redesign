import type { CollectionConfig } from "payload";
import { isAdmin, isAdminField, isAdminOrSelf, rolesOf } from "../access";

/**
 * CMS users. Three roles, which can be combined (rules in access.ts):
 * - admin:     everything; manages users, offices and site structure.
 * - editor:    all website content; no job applications.
 * - recruiter: vacancies, applications and CVs of the offices assigned to them.
 * E.g. editor + recruiter: all website content, plus the applications of their offices.
 */
export const Users: CollectionConfig = {
  slug: "users",
  auth: true,
  admin: {
    useAsTitle: "email",
    defaultColumns: ["name", "email", "roles", "offices"],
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
          if (totalDocs === 0) return { ...data, roles: ["admin"] };
        }
        return data;
      },
    ],
  },
  fields: [
    { name: "name", type: "text", required: true },
    {
      name: "roles",
      label: "Roles",
      type: "select",
      hasMany: true,
      required: true,
      defaultValue: ["editor"],
      options: [
        { label: "Admin", value: "admin" },
        { label: "Editor", value: "editor" },
        { label: "Recruiter", value: "recruiter" },
      ],
      admin: {
        description:
          "Admin: everything, including users and site structure. Editor: all website content (pages, news, cases, services, vacancies). Recruiter: the vacancies and applications of the offices chosen below. Roles can be combined, e.g. Editor + Recruiter.",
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
        condition: (data) => rolesOf(data).includes("recruiter"),
      },
      access: { create: isAdminField, update: isAdminField },
    },
  ],
};
