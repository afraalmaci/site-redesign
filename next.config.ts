import type { NextConfig } from "next";
import path from "path";
import { withPayload } from "@payloadcms/next/withPayload";
import oldDekimoUrls from "./src/redirects.json";

const nextConfig: NextConfig = {
  // Silence the "inferred workspace root" warning (there is a lockfile higher up the tree).
  turbopack: { root: path.resolve(".") },
  // Next's own trailing-slash redirect would run first and make old addresses take two hops.
  // It is off here and done at the end of the list below instead.
  skipTrailingSlashRedirect: true,
  async redirects() {
    return [
      // Every old dekimo.com address → its new page, in one 301 (built by scripts/redirects/build.py).
      ...oldDekimoUrls.map((r) => ({ source: `${r.source}{/}?`, destination: r.destination, statusCode: 301 as const })),
      // Any other address with a trailing slash → the same without it (Next's default behaviour).
      { source: "/:path+/", destination: "/:path+", permanent: true },
    ];
  },
};

export default withPayload(nextConfig, { devBundleServerPackages: false });
