import type { CollectionBeforeChangeHook, Field, TextField, Validate } from "payload";
import { defaultLocale, locales } from "../i18n";
import { SECTION_KEYS, loadSectionUrls, sectionHref, sectionOf, storedHref } from "../lib/sections";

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

/**
 * A link typed by an editor must lead somewhere: a section of this site, a CMS
 * page, or a full URL. Stops a menu item from quietly pointing at a page that
 * does not exist (e.g. "/solutions").
 */
export const validateHref: Validate = async (value, { req }) => {
  if (value === undefined || value === null || value === "") return true;
  const v = String(value).trim();
  if (/^(https?:\/\/|mailto:|tel:|#)/.test(v)) return true;
  if (!v.startsWith("/")) return 'Start with "/" for a page on this site (e.g. "/contact"), or give a full address (https://…).';
  const path = v.split(/[?#]/)[0].replace(/\/+$/, "");
  if (path === "") return true;
  const parts = path.slice(1).split("/");
  if ((locales as readonly string[]).includes(parts[0])) {
    return `Leave out the language: "/${parts.slice(1).join("/")}", not "${v}". The language is added automatically.`;
  }
  // A section, by its current address (Site → Sections) or its original one.
  const urls = await loadSectionUrls(req.payload as never, undefined);
  if (sectionOf(parts[0], req.locale, urls)) return true;
  if (parts.length === 1) {
    const page = await req.payload.find({ collection: "pages", where: { slug: { equals: parts[0] } }, limit: 1, depth: 0, req });
    if (page.docs.length) return true;
  }
  return `There is no page at "${v}". Use an existing address, e.g. /${SECTION_KEYS.slice(0, 6).map((k) => urls[(req.locale as "en") in urls ? (req.locale as "en") : "en"][k]).join(", /")}, or a full URL.`;
};

/**
 * Links are stored with a section's original key ("/news/…") so they survive
 * renames; editors see and type the current address ("/blog/…").
 */
export const hrefHooks: TextField["hooks"] = {
  afterRead: [
    async ({ value, req }) => {
      if (typeof value !== "string" || !value.startsWith("/")) return value;
      return sectionHref(value, req.locale, await loadSectionUrls(req.payload as never, undefined));
    },
  ],
  beforeChange: [
    async ({ value, req }) => {
      if (typeof value !== "string" || !value.startsWith("/")) return value;
      return storedHref(value.trim(), req.locale, await loadSectionUrls(req.payload as never, undefined));
    },
  ],
};

/** A site link field: validated, and kept working when a section is renamed. */
export const hrefField = (opts: { name?: string; label?: string; required?: boolean; description?: string } = {}): Field => ({
  name: opts.name ?? "href",
  label: opts.label,
  type: "text",
  required: opts.required,
  validate: validateHref,
  hooks: hrefHooks,
  admin: opts.description ? { description: opts.description } : undefined,
});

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
        hrefField({ required: opts.required, description: 'Site path like "/contact" (language is added automatically) or a full URL.' }),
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

/**
 * The address of a service, case, article, vacancy or location in one language,
 * e.g. /fr/actualites/<url>. Empty = the English address, then the key (slug).
 */
export const itemUrlField = (collection: "services" | "cases" | "news" | "jobs" | "offices"): Field => ({
  name: "url",
  label: "URL",
  type: "text",
  localized: true,
  index: true,
  admin: {
    position: "sidebar",
    description: "Address of this page in the language selected above. Empty = the English one.",
  },
  validate: (async (value: unknown, { req, id }: { req: { locale?: string; payload: { find: (a: unknown) => Promise<{ docs: { id: unknown }[] }> } }; id?: unknown }) => {
    if (value === undefined || value === null || value === "") return true;
    const v = String(value);
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(v)) return "Lowercase letters, numbers and dashes only.";
    const notMe = id ? [{ id: { not_equals: id } }] : [];
    const clash = await req.payload.find({
      collection,
      locale: req.locale,
      depth: 0,
      limit: 1,
      where: { and: [{ or: [{ url: { equals: v } }, { slug: { equals: v } }] }, ...notMe] },
    });
    return clash.docs.length ? `"${v}" is already used by another page here.` : true;
  }) as never,
});

/** Addresses a page had before in this language; they redirect to the current one. */
export const itemOldUrlsField = (): Field => ({
  name: "oldUrls",
  label: "Earlier URLs",
  type: "text",
  hasMany: true,
  localized: true,
  admin: {
    position: "sidebar",
    readOnly: true,
    condition: (data) => Array.isArray(data?.oldUrls) && data.oldUrls.length > 0,
    description: "They redirect to the current URL.",
  },
});

/** Before a save: a page whose URL changes keeps the previous one as a redirect. */
export const rememberItemUrl: CollectionBeforeChangeHook = ({ data, originalDoc, context }) => {
  if (context.skipOldUrls || !originalDoc) return data;
  const prev = typeof originalDoc.url === "string" ? originalDoc.url : null;
  const next = typeof data.url === "string" && data.url ? data.url : null;
  if (!prev || prev === next || prev === originalDoc.slug) return data;
  const old = new Set<string>([...((originalDoc.oldUrls as string[] | null) ?? []), prev]);
  if (next) old.delete(next);
  return { ...data, oldUrls: [...old] };
};

/** The key of a service, case, article…: links typed in the CMS use it (e.g. /services/consultancy). */
export const itemKeyField = (): Field =>
  ({
    ...slugField('Internal key, set once. Links in the CMS use it (e.g. "/services/consultancy"); the visitor sees the URL below.'),
    label: "Key",
  }) as Field;

/** Round 6 liquid-glass look, switchable per block. */
export const glassField: Field = {
  name: "glass",
  type: "checkbox",
  defaultValue: true,
  admin: { description: "Apple-style liquid glass panels and rounded photos." },
};
