import path from "path";
import { fileURLToPath } from "url";
import { buildConfig } from "payload";
import { postgresAdapter } from "@payloadcms/db-postgres";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import sharp from "sharp";
import { Users } from "./payload/collections/Users";
import { Offices } from "./payload/collections/Offices";
import { Media } from "./payload/collections/Media";
import { References } from "./payload/collections/References";
import { Pages } from "./payload/collections/Pages";
import { Services } from "./payload/collections/Services";
import { News } from "./payload/collections/News";
import { Cases } from "./payload/collections/Cases";
import { Jobs } from "./payload/collections/Jobs";
import { Applications } from "./payload/collections/Applications";
import { CvFiles } from "./payload/collections/CvFiles";
import { Contacts } from "./payload/collections/Contacts";
import { Careers } from "./payload/globals/Careers";
import { ServicesPage } from "./payload/globals/ServicesPage";
import { CasesPage } from "./payload/globals/CasesPage";
import { AboutPage } from "./payload/globals/AboutPage";
import { ContactPage } from "./payload/globals/ContactPage";
import { NewsPage } from "./payload/globals/NewsPage";
import { LocationPage } from "./payload/globals/LocationPage";
import { QualityPage } from "./payload/globals/QualityPage";
import { PrivacyPage } from "./payload/globals/PrivacyPage";
import { CompanyFilm } from "./payload/globals/CompanyFilm";
import { Header } from "./payload/globals/Header";
import { Footer } from "./payload/globals/Footer";
import { Labels } from "./payload/globals/Labels";
import { defaultLocale, localeLabels, locales } from "./i18n";

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);


export default buildConfig({
  serverURL: process.env.NEXT_PUBLIC_SERVER_URL,
  secret: process.env.PAYLOAD_SECRET || "",
  admin: {
    user: Users.slug,
    meta: { titleSuffix: " — Dekimo CMS" },
    importMap: { baseDir: path.resolve(dirname) },
  },
  collections: [Pages, Services, Cases, News, Jobs, Contacts, Applications, CvFiles, Media, References, Offices, Users],
  globals: [Header, Footer, Labels, ServicesPage, CasesPage, Careers, AboutPage, ContactPage, NewsPage, LocationPage, QualityPage, PrivacyPage, CompanyFilm],
  localization: {
    locales: locales.map((code) => ({ code, label: localeLabels[code] })),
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
