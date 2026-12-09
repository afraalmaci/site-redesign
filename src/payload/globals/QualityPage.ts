import type { Field, GlobalConfig } from "payload";
import { hiddenForRecruiters, isAdminOrEditor, publishedOrLoggedIn } from "../access";
import { qualityPageDefaults } from "../../lib/quality-page";
import { revalidateGlobalAfterChange } from "../revalidate";

type Key = keyof typeof qualityPageDefaults;
const text = (name: Key, opts: { long?: boolean; description?: string } = {}): Field => {
  const admin = { placeholder: qualityPageDefaults[name], description: opts.description };
  return opts.long ? { name, type: "textarea", localized: true, admin } : { name, type: "text", localized: true, admin };
};

/** /quality: ISO certificates and the BELAC accreditation. */
export const QualityPage: GlobalConfig = {
  slug: "quality-page",
  label: "Quality page",
  admin: { hidden: hiddenForRecruiters, group: "Company", description: "The /quality page: certificates (with their scanned pages) and the BELAC accreditation." },
  // Drafts: changes are saved as a draft (live preview) and go online with "Publish".
  access: { read: publishedOrLoggedIn, update: isAdminOrEditor },
  versions: { drafts: { autosave: { interval: 2000 } }, max: 20 },
  hooks: { afterChange: [revalidateGlobalAfterChange] },
  fields: [
    { type: "collapsible", label: "Top", fields: [text("eyebrow"), text("heading"), text("intro", { long: true })] },
    {
      name: "certificates",
      type: "array",
      admin: { description: "One row per certificate. Replace the pages when a certificate is renewed." },
      fields: [
        { name: "title", type: "text", localized: true, required: true },
        {
          type: "row",
          fields: [
            { name: "standard", type: "text", required: true, defaultValue: "ISO 9001:2015" },
            { name: "number", label: "Certificate number", type: "text" },
          ],
        },
        { name: "issuer", label: "Issued by", type: "text" },
        { name: "scope", type: "textarea", localized: true },
        { name: "sites", type: "text", admin: { description: "Certified sites, as on the certificate." } },
        {
          type: "row",
          fields: [
            { name: "since", label: "Certified since", type: "date", admin: { date: { pickerAppearance: "dayOnly" } } },
            { name: "validUntil", label: "Valid until", type: "date", admin: { date: { pickerAppearance: "dayOnly" } } },
          ],
        },
        { name: "pages", type: "upload", relationTo: "media", hasMany: true, admin: { description: "Scans of the certificate, in page order." } },
      ],
    },
    {
      type: "collapsible",
      label: "Labels",
      fields: [
        text("certificatesHeading"),
        text("issuedBy"),
        text("number"),
        text("scope"),
        text("sites"),
        text("since"),
        text("validUntil"),
        text("page", { description: "{n}, {total}" }),
        text("view", { description: "{title}; for screen readers on the page thumbnails." }),
        text("close"),
        text("previous"),
        text("next"),
        text("openFull"),
      ],
    },
    {
      type: "collapsible",
      label: "BELAC accreditation",
      fields: [text("belacEyebrow"), text("belacHeading"), text("belacBody", { long: true }), text("belacLink")],
    },
    { type: "collapsible", label: "SEO", fields: [text("metaTitle"), text("metaDescription", { long: true })] },
  ],
};
