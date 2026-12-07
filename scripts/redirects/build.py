"""
Builds the 301 list from every old dekimo.com address to its new page.

Input:
- dekimo-urls.txt: every path on dekimo.com (sitemaps + WordPress REST, captured 2026-12-06)
- the seed data: news (source URLs), jobs (source URLs), office units (source URLs),
  service details (capability anchors, one per old solution sub-page)

Output: src/redirects.json, read by next.config.ts.
Run from web/: python3 scripts/redirects/build.py
Fails if an old address has no rule, so nothing is left out by accident.
"""
import json
import re
import sys
import unicodedata
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
HERE = Path(__file__).resolve().parent
OLD = "https://www.dekimo.com"


def anchor(name: str) -> str:
    """Same as src/lib/anchor.ts."""
    s = unicodedata.normalize("NFD", name)
    s = "".join(c for c in s if not unicodedata.combining(c)).lower()
    return re.sub(r"[^a-z0-9]+", "-", s).strip("-")


def path_of(url: str) -> str:
    return url.replace(OLD, "") or "/"


SERVICES = {
    "product-design": "product-design",
    "development": "development",
    "consultancy": "consultancy",
    "pcb-assembly": "pcb-assembly",
    "test-and-certification": "test-certification",
    "service-and-maintenance": "service-maintenance",
}
CONTACT = {
    "contact-consultancy": "consultancy",
    "contact-dekimo-product-design": "product-design",
    "contact-dekimo-service-and-maintenance": "service-maintenance",
    "contact-pcb-assembly": "pcb-assembly",
    "contact-projects": "development",
    "contact-test-and-certification": "test-certification",
}
TAG_CITY = {
    "lln": "louvain-la-neuve",
    "expers_cologne": "cologne",
    "dekimo-erpe-mere": "erpe-mere",
    "dekimo-cambridge": "cambridge",
}
# Single pages with no direct counterpart.
FIXED = {
    "/mission/": "/about",
    "/references/": "/about#references",
    "/blue-guide-emc-lab/": "/services/test-certification",
    "/iso9001-2015-certificate-dekimo/": "/quality",
    "/protoweb/": "/services/pcb-assembly#protoweb",
    "/protoweb-2/": "/services/pcb-assembly#protoweb",
    "/page-protoweb141001/": "/services/pcb-assembly#protoweb",
    "/homepage-protoweb141001/": "/services/pcb-assembly#protoweb",
    "/business-profile/": "/services/pcb-assembly#business-profile",
    "/resistor-decade/": "/services/development",
    "/news/": "/news",
    "/news/overview-latest-news/": "/news",
    "/cases/": "/cases",
    "/solutions/": "/services",
    "/jobslist/": "/careers",
    # Removed on dekimo.com (redirects to its homepage); the city still has Dekimo Aachen.
    "/dekimo-experts-aachen/": "/locations/aachen",
    # Old landing pages and leftovers (Elementor drafts, a password form, FAQ).
    "/1264-password-reset/": "/",
    "/1379-2/": "/",
    "/1379-faq/": "/",
}
CHALLENGE = "/news/dekimo-launches-the-dekimo-embedded-challenge"
# Old sub-page slugs that differ from the capability anchor (French slugs, renamed ones).
SUB_ALIAS = {
    "gestion-de-projets-it": "it-project-management",
    "expertise-data-ia": "data-ai-expertise",
    "expertise-cloud-ops": "cloud-ops-expertise",
    "electronics-reparation": "electronics-repair",
    "1285-mechanical-engineering-v1": "mechanical-engineering",
    "1285-mechanical-engineering-v2": "mechanical-engineering",
    "1285-mechanical-engineering-v3": "mechanical-engineering",
}


def capability_keys() -> dict[str, set[str]]:
    """Anchors per service, from src/payload/seed-data/service-details.ts."""
    ts = (ROOT / "src/payload/seed-data/service-details.ts").read_text()
    keys: dict[str, set[str]] = {}
    for block in re.finditer(r'\n  "([\w-]+)": \[(.*?)\n  \],', ts, re.S):
        keys[block.group(1)] = set(re.findall(r'\bkey: "([^"]+)"', block.group(2)))
    return keys


KEYS = capability_keys()


def main() -> None:
    old = [l.strip() for l in (HERE / "dekimo-urls.txt").read_text().splitlines() if l.strip()]

    news = json.loads((ROOT / "src/payload/seed-data/news/news.json").read_text())
    news_map: dict[str, str] = {}
    for n in news:
        news_map[path_of(n["source"])] = f"/{n['language']}/news/{n['slug']}"
        for lang, t in (n.get("translations") or {}).items():
            src = path_of(t.get("source") or "")
            if src and src not in news_map:
                news_map[src] = f"/{lang}/news/{n['slug']}"

    jobs = json.loads((ROOT / "src/payload/seed-data/jobs.json").read_text())["jobs"]
    job_map = {path_of(j["source"]): f"/careers/{j['slug']}" for j in jobs if j.get("source")}

    units_ts = (ROOT / "src/payload/seed-data/office-units.ts").read_text()
    unit_map: dict[str, str] = {}
    for m in re.finditer(r'office: "([^"]+)".*?name: "([^"]+)".*?source: "([^"]+)"', units_ts):
        office, name, source = m.groups()
        unit_map[path_of(source).strip("/")] = f"/locations/{office}#{anchor(name)}"

    out: list[dict] = []
    missing: list[str] = []
    for p in old:
        if p == "/":
            continue
        m = re.match(r"^/(fr|de)(/.*)$", p)
        lang, rest = (m.group(1), m.group(2)) if m else ("en", p)
        dest = resolve(rest, lang, news_map, job_map, unit_map)
        if dest is None:
            missing.append(p)
            continue
        # Destinations that already carry a language (news) are kept; others get one.
        if not re.match(r"^/(en|fr|de|nl)(/|$)", dest):
            dest = f"/{lang}{'' if dest == '/' else dest}"
        out.append({"source": p.rstrip("/"), "destination": dest})

    if missing:
        sys.exit("No rule for:\n  " + "\n  ".join(missing))
    out.sort(key=lambda r: r["source"])
    (ROOT / "src/redirects.json").write_text(json.dumps(out, indent=1, ensure_ascii=False) + "\n")
    print(f"{len(out)} redirects written to src/redirects.json")


def resolve(p: str, lang: str, news_map, job_map, unit_map) -> str | None:
    if p == "/home/":
        # dekimo.com's Dutch homepage (it sends visitors to /fr/home/ today).
        return "/nl" if lang == "en" else "/"
    if p in FIXED:
        return FIXED[p]
    if p in news_map:
        return news_map[p]
    if p in job_map:
        return job_map[p]
    slug = p.strip("/")
    # Location pages: /dekimo-gent/, /location-dekimo-paris/ (also in /fr/, /de/).
    if slug in unit_map:
        return unit_map[slug]
    m = re.match(r"^/solutions/([^/]+)/(?:([^/]+)/)?$", p)
    if m and m.group(1) in SERVICES:
        sub = m.group(2) or ""
        if sub in ("vision", "experts-vision"):
            return "/about#vision"
        service = SERVICES[m.group(1)]
        key = SUB_ALIAS.get(sub, sub)
        if key in KEYS.get(service, set()):
            return f"/services/{service}#{key}"
        return f"/services/{service}"
    m = re.match(r"^/cases/([^/]+)/$", p)
    if m:
        return f"/cases/{m.group(1)}"
    if slug in CONTACT:
        return f"/contact?topic={CONTACT[slug]}"
    m = re.match(r"^/tag/(?:products|experts|expers)?_?(.+)/$", p)
    if m:
        key = m.group(0)[5:-1]
        city = TAG_CITY.get(key) or TAG_CITY.get(m.group(1)) or m.group(1).replace("_", "-")
        return f"/locations/{city}"
    if p.startswith("/jobs/") or "testimonial" in p or p.startswith("/1299-jobs-") or p.startswith("/why-work-for-dekimo/"):
        return "/careers"
    if "challenge" in p or "anagrams" in p or p.startswith("/1363-") or p.startswith("/student-solutions"):
        return CHALLENGE
    return None


if __name__ == "__main__":
    main()
