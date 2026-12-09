import type { Field, GlobalAfterChangeHook, GlobalBeforeChangeHook, GlobalConfig, Validate } from "payload";
import { anyone, hiddenUnlessAdmin, isAdmin } from "../access";
import { requiredInDefaultLocale } from "../fields";
import { revalidateGlobalAfterChange } from "../revalidate";
import {
  RESERVED_SEGMENTS,
  isSectionKey,
  SECTION_KEYS,
  SEGMENT_PATTERN,
  sectionNameDefaults,
  loadSectionUrls,
  sectionUrlDefaults,
  storedHref,
  urlsFrom,
  type SectionKey,
} from "../../lib/sections";

const titles: Record<SectionKey, string> = {
  services: "Services",
  cases: "Cases",
  news: "News",
  careers: "Careers",
  about: "About",
  references: "References",
  contact: "Contact",
  privacy: "Privacy statement",
  quality: "Quality",
  locations: "Locations",
};

const validateUrl =
  (key: SectionKey): Validate =>
  async (value, { data, req }) => {
    const v = typeof value === "string" ? value.trim() : "";
    if (!v) return true;
    if (!SEGMENT_PATTERN.test(v)) return "Lowercase letters, digits and dashes only, e.g. about-us.";
    if (RESERVED_SEGMENTS.includes(v)) return `"${v}" cannot be used.`;
    // Keeps old links unambiguous: "/about" always means the About section.
    if (isSectionKey(v) && v !== key) return `"${v}" is the original address of ${titles[v]}. Choose another.`;
    const urls = urlsFrom(data as Record<string, unknown>);
    const other = SECTION_KEYS.find((k) => k !== key && urls[k] === v);
    if (other) return `"${v}" is already the address of ${titles[other]}.`;
    const page = await req.payload.find({ collection: "pages", where: { slug: { equals: v } }, limit: 1, depth: 0, req });
    if (page.docs.length) return `A page with the address "${v}" already exists (Pages).`;
    return true;
  };

const section = (key: SectionKey): Field => ({
  name: key,
  label: titles[key],
  type: "group",
  fields: [
    {
      type: "row",
      fields: [
        {
          name: "name",
          type: "text",
          localized: true,
          validate: requiredInDefaultLocale,
          admin: { placeholder: sectionNameDefaults[key].en, width: "50%" },
        },
        {
          name: "url",
          label: "URL",
          type: "text",
          localized: true,
          validate: validateUrl(key),
          admin: { placeholder: sectionUrlDefaults[key].en, width: "50%" },
        },
      ],
    },
    {
      name: "oldUrls",
      label: "Earlier URLs",
      type: "text",
      hasMany: true,
      localized: true,
      admin: {
        readOnly: true,
        condition: (_, sibling) => Array.isArray(sibling?.oldUrls) && sibling.oldUrls.length > 0,
        description: "Addresses this section had before. They redirect to the current one.",
      },
    },
  ],
});

/** Before a save: a section that moves keeps its previous address as a redirect. */
const rememberOldUrls: GlobalBeforeChangeHook = ({ data, originalDoc, context }) => {
  if (context.resetOldUrls) {
    for (const k of SECTION_KEYS) (data as Record<string, unknown>)[k] = { ...((data as Record<string, object>)[k] ?? {}), oldUrls: [] };
    return data;
  }
  const before = urlsFrom(originalDoc as Record<string, unknown>);
  const after = urlsFrom(data as Record<string, unknown>);
  for (const k of SECTION_KEYS) {
    const group = ((data as Record<string, unknown>)[k] ?? {}) as { oldUrls?: string[] | null };
    const prevOld = ((originalDoc as Record<string, { oldUrls?: string[] | null } | undefined>)?.[k]?.oldUrls ?? []) as string[];
    const set = new Set([...prevOld, ...(group.oldUrls ?? [])]);
    if (before[k] !== after[k] && before[k] !== k) set.add(before[k]);
    set.delete(after[k]);
    // Addresses now used by another section are theirs.
    for (const other of SECTION_KEYS) if (other !== k) set.delete(after[other]);
    (data as Record<string, unknown>)[k] = { ...group, oldUrls: [...set] };
  }
  return data;
};

type Row = { id?: string | null; label?: string | null; href?: string | null };

/**
 * After a save: the new addresses apply at once, and menu items that show a
 * renamed section take its new name (in the language that was saved).
 */
const applyRename: GlobalAfterChangeHook = async ({ doc, previousDoc, req, context }) => {
  await loadSectionUrls(req.payload as never, req, 0);
  if (context.skipSectionSync) return doc;
  const locale = typeof req.locale === "string" && req.locale !== "all" ? req.locale : "en";
  const renamed = new Map<string, string>();
  for (const k of SECTION_KEYS) {
    const name = (doc[k] as { name?: string | null } | undefined)?.name?.trim();
    const before = (previousDoc?.[k] as { name?: string | null } | undefined)?.name?.trim();
    if (name && name !== before) renamed.set(`/${k}`, name);
  }
  if (!renamed.size) return doc;

  for (const [slug, keys] of [
    ["header", ["nav"]],
    ["footer", ["links", "legal"]],
  ] as const) {
    const global = (await req.payload.findGlobal({ slug, locale: locale as "en", depth: 0, req })) as unknown as Record<string, Row[] | undefined>;
    const data: Record<string, Row[]> = {};
    for (const key of keys) {
      const rows = global[key] ?? [];
      let changed = false;
      const updated = rows.map((r) => {
        const name = r.href ? renamed.get(storedHref(r.href, locale)) : undefined;
        if (!name || name === r.label) return r;
        changed = true;
        return { ...r, label: name };
      });
      if (changed) data[key] = updated;
    }
    if (Object.keys(data).length) {
      await req.payload.updateGlobal({ slug, locale: locale as "en", data, req, context: { ...context, skipSectionSync: true } });
    }
  }
  return doc;
};

/** Name and address of every section of the site, in one place. */
export const Sections: GlobalConfig = {
  slug: "sections",
  label: "Sections (names & URLs)",
  admin: { hidden: hiddenUnlessAdmin,
    group: "Site",
    description:
      "To rename a section, e.g. News → Blog or About → About us: change its name and URL, then save. Both are per language (switch the language at the top), e.g. News is at /fr/actualites in French. The menu, the footer, page titles, texts such as \"All news\" and every link follow; old addresses redirect to the new ones. In French, check texts that change with gender (Tous les / Toutes les) on the section's page settings.",
  },
  access: { read: anyone, update: isAdmin },
  hooks: { beforeChange: [rememberOldUrls], afterChange: [applyRename, revalidateGlobalAfterChange] },
  fields: SECTION_KEYS.map(section),
};
