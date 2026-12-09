import type { MetadataRoute } from "next";
import { indexable, siteUrl } from "@/lib/seo";

/** /robots.txt: everything closed until SITE_INDEXABLE=true (see src/lib/seo.ts). */
export default function robots(): MetadataRoute.Robots {
  if (!indexable) return { rules: { userAgent: "*", disallow: "/" } };
  return {
    // Open to all crawlers, AI assistants' included (GPTBot, ClaudeBot, PerplexityBot…), so the
    // site can be found and quoted in AI answers. Only the admin and the API are closed.
    rules: { userAgent: "*", allow: "/", disallow: ["/admin", "/api/"] },
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}
