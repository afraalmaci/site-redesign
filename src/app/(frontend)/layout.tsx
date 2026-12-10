import type { Metadata, Viewport } from "next";
import { allFontVariables } from "@/lib/fonts";
import { getSiteIcon } from "@/lib/cms/queries";
import { Analytics } from "@vercel/analytics/next";
import { indexable, siteUrl } from "@/lib/seo";
import { PressRipple } from "@/components/shared/press-ripple";
import "./globals.css";

/**
 * The browser tab icon: the one uploaded in Site → Logo & tab icon, or the built-in
 * Dekimo icon (public/icon.png, public/apple-icon.png; /favicon.ico for old browsers).
 */
export async function generateMetadata(): Promise<Metadata> {
  const icon = await getSiteIcon().catch(() => null);
  return {
    metadataBase: new URL(siteUrl),
    // Fallbacks; every page sets its own title and description.
    title: "Dekimo",
    description: "Dekimo develops, tests, produces and maintains electronics and software for smart systems.",
    // Hidden from search engines until SITE_INDEXABLE=true (src/lib/seo.ts).
    robots: indexable ? { index: true, follow: true } : { index: false, follow: false },
    icons: icon
      ? { icon: [{ url: icon.url, type: icon.mimeType ?? undefined }], apple: icon.url }
      : { icon: [{ url: "/favicon.ico", sizes: "any" }, { url: "/icon.png", type: "image/png" }], apple: "/apple-icon.png" },
  };
}

export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={allFontVariables}>
      <body>
        {children}
        <PressRipple />
        {/* Visitor statistics (pages, countries, referrers, devices), shown in the Vercel dashboard
            under Analytics. No cookies, no stored IP addresses. Only on Vercel: elsewhere the
            script would not exist. The admin has its own layout and is not counted. */}
        {process.env.VERCEL === "1" && <Analytics />}
      </body>
    </html>
  );
}
