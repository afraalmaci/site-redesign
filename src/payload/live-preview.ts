import type { CollectionConfig, GlobalConfig, LivePreviewConfig, PayloadRequest, RootLivePreviewConfig } from "payload";

/**
 * Seeing a change before it goes online. Changes are saved as a draft (autosave) and only reach
 * the site with "Publish changes". The "Preview" button (Payload's live preview toggle, labelled in
 * src/app/(payload)/custom.scss) shows the page beside the form, updating while you type. The page
 * comes through /preview, which switches on draft mode for logged-in users
 * (src/app/(frontend)/preview/route.ts).
 */

/** Where each document is shown. Item pages use their key; /preview turns it into the language's address. */
const collectionPaths: Record<string, (slug: string, l: string) => string> = {
  pages: (slug, l) => (slug === "home" ? `/${l}` : `/${l}/${slug}`),
  services: (slug, l) => `/${l}/services/${slug}`,
  cases: (slug, l) => `/${l}/cases/${slug}`,
  news: (slug, l) => `/${l}/news/${slug}`,
  jobs: (slug, l) => `/${l}/careers/${slug}`,
};

/** Page texts are previewed on the page that shows them; site-wide texts on the homepage. */
const globalPaths: Record<string, (l: string) => string> = {
  header: (l) => `/${l}`,
  footer: (l) => `/${l}`,
  labels: (l) => `/${l}`,
  "company-film": (l) => `/${l}`,
  "services-page": (l) => `/${l}/services`,
  "cases-page": (l) => `/${l}/cases`,
  "news-page": (l) => `/${l}/news`,
  careers: (l) => `/${l}/careers`,
  "about-page": (l) => `/${l}/about`,
  "contact-page": (l) => `/${l}/contact`,
  "quality-page": (l) => `/${l}/quality`,
  "privacy-page": (l) => `/${l}/privacy`,
  "location-page": (l) => `/${l}/locations/gent`,
};

/** The /preview address for a document (collection) or a page text (global), or null. */
function previewUrl(req: PayloadRequest, l: string, collection?: string, global?: string, data?: Record<string, unknown>): string | null {
  let path: string | undefined;
  if (collection) {
    const slug = typeof data?.slug === "string" ? data.slug : "";
    // A new document has its key from its first (auto)save, a second after typing starts.
    if (!slug) return null;
    path = collectionPaths[collection]?.(slug, l);
  } else if (global) {
    path = globalPaths[global]?.(l);
  }
  if (!path) return null;
  return `${adminOrigin(req)}/preview?path=${encodeURIComponent(path)}`;
}

const url: LivePreviewConfig["url"] = ({ collectionConfig, globalConfig, data, locale, req }) =>
  previewUrl(req, locale?.code ?? "en", collectionConfig?.slug, globalConfig?.slug, data as Record<string, unknown>);

/** The address the admin is open on, so the preview comes from the same site and shares its login. */
function adminOrigin(req: PayloadRequest): string {
  const host = req.headers?.get("x-forwarded-host") ?? req.headers?.get("host");
  if (host) {
    const proto = req.headers?.get("x-forwarded-proto") ?? (/^(localhost|127\.)/.test(host) ? "http" : "https");
    return `${proto}://${host}`;
  }
  return process.env.NEXT_PUBLIC_SERVER_URL?.replace(/\/+$/, "") || "";
}

const hint = "/payload/components/preview-hint#PreviewHint";

/** Adds the short "how drafts and Preview work" line to the edit screens that have a page. */
export const withPreviewHint = (c: CollectionConfig): CollectionConfig =>
  collectionPaths[c.slug]
    ? { ...c, admin: { ...c.admin, components: { ...c.admin?.components, edit: { ...c.admin?.components?.edit, beforeDocumentControls: [hint] } } } }
    : c;

/** The same for the page texts. */
export const withGlobalPreviewHint = (g: GlobalConfig): GlobalConfig =>
  globalPaths[g.slug]
    ? { ...g, admin: { ...g.admin, components: { ...g.admin?.components, elements: { ...g.admin?.components?.elements, beforeDocumentControls: [hint] } } } }
    : g;

export const livePreview: RootLivePreviewConfig = {
  url,
  // Closed at first: the "Preview" button opens it beside the form.
  openByDefault: false,
  collections: Object.keys(collectionPaths),
  globals: Object.keys(globalPaths),
  breakpoints: [
    { name: "mobile", label: "Mobile", width: 390, height: 844 },
    { name: "tablet", label: "Tablet", width: 820, height: 1180 },
    { name: "desktop", label: "Desktop", width: 1440, height: 900 },
  ],
};
