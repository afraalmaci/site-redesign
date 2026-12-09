import type { GlobalConfig, Validate } from "payload";
import { anyone, hiddenUnlessAdmin, isAdmin } from "../access";
import { revalidateGlobalAfterChange } from "../revalidate";

/** Only images: an SVG (sharpest) or a PNG/WebP with a transparent background. */
const imageOnly: Validate = async (value, { req }) => {
  if (!value) return true;
  const id = typeof value === "object" ? (value as { id: number }).id : value;
  const media = await req.payload.findByID({ collection: "media", id: id as number, depth: 0, req }).catch(() => null);
  return media?.mimeType?.startsWith("image/") ? true : "Choose an image (SVG, or PNG/WebP with a transparent background).";
};

/** The company logo in the header and footer, and the browser tab icon. Empty: the built-in ones. */
export const Logo: GlobalConfig = {
  slug: "logo",
  label: "Logo & tab icon",
  admin: { hidden: hiddenUnlessAdmin,
    group: "Site",
    description:
      "The logo in the header and footer. Upload an SVG (sharpest) or a PNG/WebP with a transparent background, wide rather than tall. Leave both empty to use the built-in Dekimo logo.",
  },
  access: { read: anyone, update: isAdmin },
  hooks: { afterChange: [revalidateGlobalAfterChange] },
  fields: [
    {
      type: "row",
      fields: [
        {
          name: "onLight",
          label: "Logo on light backgrounds",
          type: "upload",
          relationTo: "media",
          validate: imageOnly,
          admin: { width: "50%", description: "Usually the dark (navy or black) version. Shown in the header over light parts of the page." },
        },
        {
          name: "onDark",
          label: "Logo on dark backgrounds",
          type: "upload",
          relationTo: "media",
          validate: imageOnly,
          admin: { width: "50%", description: "Usually the white version. Shown in the header over dark parts of the page, in the footer and on the chip in the home animation." },
        },
      ],
    },
    {
      name: "icon",
      label: "Browser tab icon (favicon)",
      type: "upload",
      relationTo: "media",
      validate: imageOnly,
      admin: {
        description:
          "The small icon in the browser tab, bookmarks and on phone home screens. A square image, at least 512 × 512 (PNG or SVG). Leave empty for the built-in Dekimo icon (the sails from the logo).",
      },
    },
  ],
};
