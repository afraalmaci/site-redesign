import type { Field, Validate } from "payload";
import { defaultLocale } from "../i18n";

/**
 * "Required" for localized fields, enforced in the default language (English) only.
 * Payload's built-in `required` applies per language, which would block publishing a
 * partial translation. Empty translations fall back to English instead.
 */
export const requiredInDefaultLocale: Validate = (value, { req }) => {
  const locale = req.locale ?? defaultLocale;
  if (locale !== defaultLocale && locale !== "all") return true;
  const empty =
    value === undefined ||
    value === null ||
    (typeof value === "string" && value.trim() === "") ||
    (typeof value === "object" && "root" in value && !(value as { root: { children?: unknown[] } }).root.children?.length);
  return empty ? "This field is required in English." : true;
};

/** A call-to-action link. `href` is site-relative ("/contact"); the locale prefix is added on render. */
export const linkGroup = (name: string, opts: { required?: boolean; label?: string } = {}): Field => ({
  name,
  label: opts.label,
  type: "group",
  fields: [
    {
      type: "row",
      fields: [
        {
          name: "label",
          type: "text",
          localized: true,
          validate: opts.required ? requiredInDefaultLocale : undefined,
        },
        {
          name: "href",
          type: "text",
          required: opts.required,
          admin: { description: 'Site path like "/contact" (language is added automatically) or a full URL.' },
        },
      ],
    },
  ],
});

/** URL-safe, unique id. Not localized: every language shares the same slug. */
export const slugField = (description = 'Used in the URL, e.g. "pcb-assembly".'): Field => ({
  name: "slug",
  type: "text",
  required: true,
  unique: true,
  index: true,
  admin: { position: "sidebar", description },
  validate: (value: unknown) =>
    typeof value === "string" && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value)
      ? true
      : "Lowercase letters, numbers and dashes only.",
});

/** Round 6 liquid-glass look, switchable per block. */
export const glassField: Field = {
  name: "glass",
  type: "checkbox",
  defaultValue: true,
  admin: { description: "Apple-style liquid glass panels and rounded photos." },
};
