import type { Metadata, Viewport } from "next";
import { allFontVariables } from "@/lib/fonts";
import { getSiteIcon } from "@/lib/cms/queries";
import "./globals.css";

/**
 * The browser tab icon: the one uploaded in Site → Logo & tab icon, or the built-in
 * Dekimo icon (public/icon.png, public/apple-icon.png; /favicon.ico for old browsers).
 */
export async function generateMetadata(): Promise<Metadata> {
  const icon = await getSiteIcon().catch(() => null);
  return {
    metadataBase: new URL(process.env.NEXT_PUBLIC_SERVER_URL || "http://localhost:3000"),
    title: "Dekimo — Redesign",
    description: "Design directions for the Dekimo website redesign.",
    robots: { index: false, follow: false },
    icons: icon
      ? { icon: [{ url: icon.url, type: icon.mimeType ?? undefined }], apple: icon.url }
      : { icon: [{ url: "/favicon.ico", sizes: "any" }, { url: "/icon.png", type: "image/png" }], apple: "/apple-icon.png" },
  };
}

export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={allFontVariables}>
      <body>{children}</body>
    </html>
  );
}
