import type { Metadata, Viewport } from "next";
import { allFontVariables } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dekimo — Redesign",
  description: "Design directions for the Dekimo website redesign.",
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={allFontVariables}>
      <body>{children}</body>
    </html>
  );
}
