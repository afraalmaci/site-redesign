import { requiredInDefaultLocale } from "../fields";
import type { CollectionConfig } from "payload";
import { anyone, isLoggedIn } from "../access";

/**
 * Images and files. Stored on local disk (./media) during development;
 * swap to S3-compatible storage (e.g. Cloudflare R2) when deploying.
 */
export const Media: CollectionConfig = {
  slug: "media",
  admin: { group: "Content" },
  access: {
    read: anyone,
    create: isLoggedIn,
    update: isLoggedIn,
    delete: isLoggedIn,
  },
  upload: {
    staticDir: "media",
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
