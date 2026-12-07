import { NextResponse, type NextRequest } from "next/server";
import {
  ITEM_COLLECTIONS,
  allUrlsFrom,
  isItemSection,
  itemOf,
  itemUrl,
  oldUrlsFrom,
  sectionHref,
  sectionOf,
  setItemUrls,
  type AllSectionUrls,
  itemMapsFrom,
  type ItemOldUrls,
  type ItemSection,
  type ItemUrls,
} from "@/lib/sections";
import oldDekimoUrls from "@/redirects.json";

/**
 * Serves each section at its address in each language (Site → Sections).
 * The pages live in app/(frontend)/[locale]/<key>; when News is at "actualites" in French:
 * - /fr/actualites/...  → shown from /fr/news/... (rewrite, the address stays)
 * - /fr/news/..., or another language's address (/fr/nieuws/...) → 301 to /fr/actualites/...
 *
 * Old dekimo.com addresses with a language prefix (/fr/solutions/…) are handled
 * here rather than in next.config, so that a section renamed to one of those
 * addresses becomes a live page instead of a redirect loop. They redirect
 * straight to the current address. Addresses with a trailing slash are
 * stripped here too, in the same single redirect.
 */

const oldUrls = new Map(
  oldDekimoUrls.filter((r) => /^\/(en|fr|de|nl)\//.test(r.source)).map((r) => [r.source, r.destination]),
);

const TTL_MS = 10_000;
let cached: { urls: AllSectionUrls; earlier: ReturnType<typeof oldUrlsFrom>; at: number } | null = null;

async function sectionUrls(origin: string) {
  if (cached && Date.now() - cached.at < TTL_MS) return cached;
  try {
    const res = await fetch(`${origin}/api/globals/sections?depth=0&locale=all`, { cache: "no-store" });
    if (!res.ok) throw new Error(String(res.status));
    const doc = (await res.json()) as Record<string, unknown>;
    // Pages inside sections (services, cases, articles…): their address per language.
    const items: ItemUrls = {};
    const old: ItemOldUrls = {};
    await Promise.all(
      Object.entries(ITEM_COLLECTIONS).map(async ([section, collection]) => {
        const r = await fetch(
          `${origin}/api/${collection}?depth=0&locale=all&pagination=false&select[slug]=true&select[url]=true&select[oldUrls]=true`,
          { cache: "no-store" },
        );
        if (!r.ok) return;
        const maps = itemMapsFrom(((await r.json()) as { docs: never[] }).docs);
        items[section as ItemSection] = maps.urls;
        old[section as ItemSection] = maps.old;
      }),
    );
    setItemUrls(items, old);
    cached = { urls: allUrlsFrom(doc), earlier: oldUrlsFrom(doc), at: Date.now() };
  } catch {
    // CMS not reachable: keep the last known addresses (or the defaults).
    cached = { urls: cached?.urls ?? allUrlsFrom(null), earlier: cached?.earlier ?? oldUrlsFrom(null), at: Date.now() };
  }
  return cached;
}

export async function proxy(request: NextRequest) {
  const { search, origin } = request.nextUrl;
  const raw = request.nextUrl.pathname;
  const pathname = raw.replace(/\/+$/, "") || "/";
  const slash = pathname !== raw;
  const [, locale, first, ...rest] = pathname.split("/");
  if (!first) return NextResponse.next();

  const { urls, earlier } = await sectionUrls(origin);
  const tail = rest.length ? `/${rest.join("/")}` : "";
  const redirect = (to: string) => NextResponse.redirect(new URL(`${to}${search}`, request.url), 301);

  const lang = locale as keyof AllSectionUrls;
  const key = sectionOf(first, lang, urls);
  const here = key ? urls[lang][key] : undefined;
  // The right address for a section page: section and item in this language.
  const canonical = () => {
    const [item, ...more] = rest;
    const itemKey = key && item && isItemSection(key) ? itemOf(key, item, lang) : null;
    const tailNow = itemKey ? `/${[itemUrl(key as never, itemKey, lang), ...more].join("/")}` : tail;
    return `/${locale}/${here}${tailNow}`;
  };

  // 1. A section at its address in this language.
  if (key && first === here) {
    const target = canonical();
    if (target !== pathname || slash) return redirect(target);
    if (key === first) return NextResponse.next();
    return NextResponse.rewrite(new URL(`/${locale}/${key}${tail}${search}`, request.url));
  }
  // 2. An old dekimo.com address.
  const old = oldUrls.get(pathname);
  if (old) return redirect(sectionHref(old, undefined, urls));
  // 3. A section at its original address or another language's address.
  if (key) return redirect(canonical());
  // 4. An earlier address of a renamed section.
  const was = earlier[lang]?.get(first);
  if (was) return redirect(`/${locale}/${urls[lang][was]}${tail}`);
  // 5. Trailing slash.
  if (slash) return redirect(pathname);
  return NextResponse.next();
}

export const config = {
  // Only language-prefixed site pages; never the CMS, its API or static files.
  matcher: "/:locale(en|fr|de|nl)/:path+",
};
