import type { CollectionConfig } from "payload";
import { isAdmin, isAdminField, isAdminOrSelf } from "../access";

/**
 * CMS users. Two roles:
 * - admin:  full access, manages users and offices.
 * - editor: content editor, scoped to the offices they are assigned to
 *           (enforced per collection once office-owned content exists, e.g. Jobs).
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
        { label: "Admin", value: "admin" },
        { label: "Editor", value: "editor" },
      ],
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
        description: "Editors can only edit content that belongs to these offices.",
        condition: (data) => data?.role === "editor",
      },
      access: { create: isAdminField, update: isAdminField },
    },
  ],
};
