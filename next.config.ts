import type { NextConfig } from "next";
import path from "path";
import { withPayload } from "@payloadcms/next/withPayload";
import oldDekimoUrls from "./src/redirects.json";

const nextConfig: NextConfig = {
  // Silence the "inferred workspace root" warning (there is a lockfile higher up the tree).
  turbopack: { root: path.resolve(".") },
  // The dev badge sits bottom-left by default, on top of the admin's own logout button.
  devIndicators: { position: "bottom-right" },
  // Next's own trailing-slash redirect would run first and make old addresses take two hops.
  // It is off here and done at the end of the list below instead.
  skipTrailingSlashRedirect: true,
  // Uploaded images are served from the Vercel Blob CDN (see payload.config.ts).
  images: { remotePatterns: [{ protocol: "https", hostname: "*.public.blob.vercel-storage.com" }] },
  async redirects() {
    return [
      // Old dekimo.com addresses without a language prefix → their new page, in one 301
      // (built by scripts/redirects/build.py). Those with a prefix (/fr/…) are handled in
      // src/proxy.ts, which knows the sections' current addresses (Site → Sections). If a section
      // has been renamed, these lead to its original address and the proxy forwards them.
      ...oldDekimoUrls
        .filter((r) => !/^\/(en|fr|de|nl)\//.test(r.source))
        .map((r) => ({ source: `${r.source}{/}?`, destination: r.destination, statusCode: 301 as const })),
      // Any other address with a trailing slash → the same without it (Next's default behaviour).
      // Language-prefixed pages are done in src/proxy.ts, in the same hop as a section redirect.
      { source: "/:path((?!(?:en|fr|de|nl)/.).+)/", destination: "/:path", permanent: true },
    ];
  },
};

export default withPayload(nextConfig, { devBundleServerPackages: false });
