/**
 * /llms.txt (https://llmstxt.org): a short, plain-text guide to the site for AI assistants,
 * so they describe Dekimo correctly and link to the right pages. Built from the CMS
 * (English texts), so it follows what editors change.
 */
import { locales } from "@/i18n";
import { getCases, getFooter, getNewsList, getOfficeUnits, getPage, getPayloadClient, getSectionNames, getServices } from "@/lib/cms/queries";
import { sectionHref } from "@/lib/sections";
import { absoluteUrl } from "@/lib/seo";

export const revalidate = 3600;

const one = (s?: string | null) => (s ?? "").replace(/\s+/g, " ").trim();

export async function GET() {
  await getPayloadClient(); // loads the addresses used by sectionHref/itemUrl
  const l = "en";
  const [home, names, footer, services, cases, news, offices] = await Promise.all([
    getPage("home", l),
    getSectionNames(l),
    getFooter(l),
    getServices(l),
    getCases(l),
    getNewsList(l),
    getOfficeUnits(l),
  ]);
  const link = (title: string, path: string, note?: string | null) => `- [${one(title)}](${absoluteUrl(path)})${one(note) ? `: ${one(note)}` : ""}`;
  // "services" or "services/consultancy" → this language's address, as the CMS names it.
  const section = (path: string) => sectionHref(`/${l}/${path}`);

  const out = [
    "# Dekimo",
    "",
    `> ${one(home?.meta?.description) || "Dekimo develops, tests, produces and maintains electronics and software for smart systems."}`,
    "",
    `Contact: ${footer.email}. The site is available in ${locales.map((x) => x.toUpperCase()).join(", ")} (${locales.map((x) => absoluteUrl(`/${x}`)).join(", ")}).`,
    "",
    "## Main pages",
    link(names.services, section("services")),
    link(names.cases, section("cases")),
    link(names.about, section("about")),
    link(names.quality, section("quality")),
    link(names.careers, section("careers")),
    link(names.news, section("news")),
    link(names.contact, section("contact")),
    "",
    `## ${names.services}`,
    ...services.filter((s) => s.slug).map((s) => link(s.title ?? "", section(`services/${s.slug}`), s.summary)),
    "",
    `## ${names.cases}`,
    ...cases.filter((c) => c.slug).map((c) => link(`${c.client}: ${c.title}`, section(`cases/${c.slug}`), c.summary)),
    "",
    `## ${names.locations}`,
    ...offices
      .filter((o) => o.slug && (o.units ?? []).length)
      .map((o) => link(`${o.city}, ${o.country}`, section(`locations/${o.slug}`), (o.units ?? []).map((u) => u.name).join(", "))),
    "",
    "## Optional",
    ...news.slice(0, 10).filter((n) => n.slug).map((n) => link(n.title ?? "", section(`news/${n.slug}`), n.date?.slice(0, 10))),
    "",
  ];
  return new Response(out.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
