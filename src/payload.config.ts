import path from "path";
import { fileURLToPath } from "url";
import { buildConfig } from "payload";
import { postgresAdapter } from "@payloadcms/db-postgres";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import sharp from "sharp";
import { Users } from "./payload/collections/Users";
import { Offices } from "./payload/collections/Offices";
import { Media } from "./payload/collections/Media";

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

export const locales = ["en", "fr", "de", "nl"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export default buildConfig({
  serverURL: process.env.NEXT_PUBLIC_SERVER_URL,
  secret: process.env.PAYLOAD_SECRET || "",
  admin: {
    user: Users.slug,
    meta: { titleSuffix: " — Dekimo CMS" },
    importMap: { baseDir: path.resolve(dirname) },
  },
  collections: [Users, Offices, Media],
  localization: {
    locales: [
      { label: "English", code: "en" },
      { label: "Français", code: "fr" },
      { label: "Deutsch", code: "de" },
      { label: "Nederlands", code: "nl" },
    ],
    defaultLocale,
    // Missing translations fall back to English instead of showing empty fields.
    fallback: true,
  },
  editor: lexicalEditor(),
  db: postgresAdapter({
    pool: { connectionString: process.env.DATABASE_URL || "" },
  }),
  sharp,
  typescript: { outputFile: path.resolve(dirname, "payload-types.ts") },
});
