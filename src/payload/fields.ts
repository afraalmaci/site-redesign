import type { CollectionBeforeChangeHook, CollectionBeforeValidateHook, Field, TextField, Validate } from "payload";
import { defaultLocale, locales } from "../i18n";
import { rolesOf } from "./access";
import { SECTION_KEYS, loadSectionUrls, sectionHref, sectionOf, storedHref } from "../lib/sections";

/**
 * A field that must be filled in every language: saving or publishing in a language needs it in
 * that language. Not Payload's `required` (which would make the database demand it in all four at
 * once, also for languages not translated yet); a language without its own text shows the English
 * one on the site. The asterisk comes from markRequired below.
 */
export const requiredInEachLanguage: Validate = (value) => {
  const empty =
    value === undefined ||
    value === null ||
    (typeof value === "string" && value.trim() === "") ||
    (typeof value === "object" && "root" in value && !(value as { root: { children?: unknown[] } }).root.children?.length);
  return empty ? "This field is required." : true;
};

const REQUIRED_LABEL = "/payload/components/required-label#RequiredLabel";

/**
 * Fields that use requiredInEachLanguage are not marked `required`, so Payload would show no
 * asterisk on them. This gives each one a label with the asterisk. Applied to every collection
 * and global in payload.config.ts.
 */
export function markRequired<T extends { fields: Field[] }>(config: T): T {
  const walk = (fields: Field[]): Field[] =>
    fields.map((field) => {
      const f = { ...field } as Record<string, unknown> & { admin?: Record<string, unknown> };
      if (f.validate === requiredInEachLanguage) {
        const components = (f.admin?.components ?? {}) as Record<string, unknown>;
        if (!components.Label) f.admin = { ...f.admin, components: { ...components, Label: REQUIRED_LABEL } };
      }
      if (Array.isArray(f.fields)) f.fields = walk(f.fields as Field[]);
      if (Array.isArray(f.tabs)) f.tabs = (f.tabs as { fields: Field[] }[]).map((t) => ({ ...t, fields: walk(t.fields) }));
      if (Array.isArray(f.blocks)) f.blocks = (f.blocks as { fields: Field[] }[]).map((b) => ({ ...b, fields: walk(b.fields) }));
      return f as unknown as Field;
    });
  return { ...config, fields: walk(config.fields) };
}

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
          validate: opts.required ? requiredInEachLanguage : undefined,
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
 * e.g. /fr/actualites/<url>. Filled in from that language's title (autoUrl).
 * Still empty (not yet published in a language) = the English address, then the key (slug).
 */
export const itemUrlField = (collection: "services" | "cases" | "news" | "jobs" | "offices"): Field => ({
  name: "url",
  label: "Web address",
  type: "text",
  localized: true,
  index: true,
  admin: {
    position: "sidebar",
    // Filled in by autoUrl on the first publish in each language.
    description: "Made from the title when you publish. You don't need to fill this in. If you change it, the old address keeps working.",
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

/**
 * The key of a service, case, article…: the page's fixed internal id, used in
 * stored links so they survive a change of URL. Editors never see or type it:
 * autoKey fills it in from the title.
 */
export const itemKeyField = (): Field =>
  ({
    ...slugField(),
    label: "Key",
    admin: { hidden: true },
  }) as Field;

/** "Über uns & Qualität" → "ueber-uns-qualitaet". */
export function slugify(text: string, max = 80) {
  return text
    .replace(/ß/g, "ss")
    .replace(/[äÄ]/g, "ae")
    .replace(/[öÖ]/g, "oe")
    .replace(/[üÜ]/g, "ue")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, max)
    .replace(/-+$/g, "");
}

const TEMP_KEY = "draft-";

/**
 * Before validation: gives a page its key, made from its title. While a page
 * has never been published the key follows the title (autosave runs while the
 * title is still being typed); from the first publish on it stays fixed.
 * Collections without drafts get it on the first save.
 */
export const autoKey =
  (collection: "services" | "cases" | "news" | "jobs" | "offices", titleField: string, hasDrafts: boolean): CollectionBeforeValidateHook =>
  async ({ data, originalDoc, req }) => {
    if (!data) return data;
    const current = (data.slug ?? originalDoc?.slug) as string | undefined;
    if (current && !current.startsWith(TEMP_KEY)) return data;
    const title = (data[titleField] ?? originalDoc?.[titleField]) as unknown;
    const ready = !hasDrafts || data._status === "published";
    const base = ready && typeof title === "string" ? slugify(title) : "";
    if (!base) {
      if (!current) data.slug = TEMP_KEY + Math.random().toString(36).slice(2, 10);
      return data;
    }
    const id = originalDoc?.id;
    for (let n = 1; ; n++) {
      const candidate = n === 1 ? base : `${base}-${n}`;
      const clash = await req.payload.find({
        collection,
        depth: 0,
        limit: 1,
        locale: "all",
        req,
        where: {
          and: [
            { or: [{ slug: { equals: candidate } }, { url: { equals: candidate } }] },
            ...(id ? [{ id: { not_equals: id } }] : []),
          ],
        },
      });
      if (!clash.docs.length) {
        data.slug = candidate;
        return data;
      }
    }
  };

/**
 * Before validation: gives a page its web address in the language being saved, made from the
 * title in that language, but only when it goes online in that language for the first time: its
 * first publish, or the first publish of a new translation. A page that is already online keeps
 * the address it has (also when it has none and uses its key or the English one), so a publish
 * never moves a live page; a changed title does not change the address either.
 */
export const autoUrl =
  (collection: "services" | "cases" | "news" | "jobs" | "offices", titleField: string, hasDrafts: boolean): CollectionBeforeValidateHook =>
  async ({ data, originalDoc, req }) => {
    if (!data) return data;
    // The first publish publishes every language at once (locale "all"); the form still holds the
    // language the editor is working in: the admin's ?locale=, else the default language.
    const queried = (req.query as { locale?: unknown } | undefined)?.locale;
    const pick = req.locale && req.locale !== "all" ? req.locale : typeof queried === "string" ? queried : defaultLocale;
    const locale = (locales as readonly string[]).includes(pick) ? (pick as (typeof locales)[number]) : defaultLocale;
    if (hasDrafts && data._status !== "published") return data;
    const current = data.url ?? originalDoc?.url;
    if (typeof current === "string" && current.trim()) return data;
    const id = originalDoc?.id;
    if (id !== undefined && id !== null) {
      // What visitors see now (the published document), in this language only.
      const live = (await req.payload.findByID({
        collection,
        id: id as number,
        locale,
        fallbackLocale: false,
        draft: false,
        depth: 0,
        req,
        disableErrors: true,
      })) as Record<string, unknown> | null;
      const online = !hasDrafts || live?._status === "published";
      const hasLanguage = typeof live?.[titleField] === "string" && (live[titleField] as string).trim() !== "";
      if (online && hasLanguage) return data;
    }
    const title = (data[titleField] ?? originalDoc?.[titleField]) as unknown;
    const base = typeof title === "string" ? slugify(title) : "";
    if (!base) return data; // no title in this language (yet): the English address is used
    for (let n = 1; ; n++) {
      const candidate = n === 1 ? base : `${base}-${n}`;
      const clash = await req.payload.find({
        collection,
        depth: 0,
        limit: 1,
        locale,
        req,
        where: {
          and: [
            { or: [{ slug: { equals: candidate } }, { url: { equals: candidate } }] },
            ...(id ? [{ id: { not_equals: id } }] : []),
          ],
        },
      });
      if (!clash.docs.length) {
        data.url = candidate;
        return data;
      }
    }
  };

/** Shown to admins only (technical fields editors do not need, e.g. the old dekimo.com address). */
export const adminOnlyField = (_data: unknown, _siblingData: unknown, { user }: { user?: unknown }) => rolesOf(user).includes("admin");

/** Round 6 liquid-glass look, switchable per block. */
export const glassField: Field = {
  name: "glass",
  type: "checkbox",
  defaultValue: true,
  admin: { description: "Apple-style liquid glass panels and rounded photos." },
};
