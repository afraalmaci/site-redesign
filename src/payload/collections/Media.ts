import { requiredInDefaultLocale } from "../fields";
import type { CollectionConfig } from "payload";
import { anyone, isAdminOrEditor, isLoggedIn } from "../access";
import { uploadDir } from "../storage";

/**
 * Images and files. Stored on local disk (./media) during development and in
 * Vercel Blob when BLOB_READ_WRITE_TOKEN is set (see payload.config.ts).
 */
export const Media: CollectionConfig = {
  slug: "media",
  admin: { group: "Media" },
  access: {
    read: anyone,
    create: isLoggedIn,
    update: isAdminOrEditor,
    delete: isAdminOrEditor,
  },
  upload: {
    staticDir: uploadDir("media"),
    mimeTypes: ["image/*", "video/mp4", "video/webm", "application/pdf"],
    focalPoint: true,
    imageSizes: [
      { name: "thumbnail", width: 400 },
      { name: "card", width: 960 },
      { name: "hero", width: 1920 },
    ],
    adminThumbnail: "thumbnail",
  },
  fields: [
    {
      name: "alt",
      type: "text",
      localized: true,
      validate: requiredInDefaultLocale,
      admin: { description: "Describe the image for screen readers and SEO." },
    },
    { name: "caption", type: "text", localized: true },
  ],
};
