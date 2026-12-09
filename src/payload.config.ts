import path from "path";
import { fileURLToPath } from "url";
import { buildConfig } from "payload";
import { postgresAdapter } from "@payloadcms/db-postgres";
import { vercelBlobStorage } from "@payloadcms/storage-vercel-blob";
import { blobEnabled, serverUrl } from "./payload/storage";
import { markRequired } from "./payload/fields";
import { livePreview, withGlobalPreviewHint, withPreviewHint } from "./payload/live-preview";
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
import { Sections } from "./payload/globals/Sections";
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
import { Logo } from "./payload/globals/Logo";
import { Labels } from "./payload/globals/Labels";
import { defaultLocale, localeLabels, locales } from "./i18n";

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);


export default buildConfig({
  serverURL: serverUrl,
  secret: process.env.PAYLOAD_SECRET || "",
  admin: {
    user: Users.slug,
    meta: { titleSuffix: " — Dekimo CMS" },
    importMap: { baseDir: path.resolve(dirname) },
    livePreview,
    components: {
      // Always visible "Log out" at the top right; Payload's own is at the bottom of the side menu.
      actions: ["/payload/components/logout-link#LogoutLink"],
      // Under the login form: how to get an account (there is no sign-up; admins create accounts).
      afterLogin: ["/payload/components/login-help#LoginHelp"],
    },
  },
  // Order = order in the admin sidebar (groups: Pages, Services, Cases, News, Careers, Company, Media, Site, Settings).
  collections: [Pages, Services, Cases, News, Jobs, Applications, CvFiles, References, Offices, Contacts, Media, Users].map(withPreviewHint).map(markRequired),
  globals: [PrivacyPage, ServicesPage, CasesPage, NewsPage, Careers, AboutPage, LocationPage, QualityPage, CompanyFilm, ContactPage, Sections, Logo, Header, Footer, Labels].map(withGlobalPreviewHint).map(markRequired),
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
  plugins: [
    vercelBlobStorage({
      enabled: blobEnabled,
      token: process.env.BLOB_READ_WRITE_TOKEN || "",
      // Public files: pages link straight to the Blob CDN instead of going through
      // /api/…/file (a function call plus a database lookup per image, ~1 s when cold).
      collections: {
        media: { disablePayloadAccessControl: true },
        references: { disablePayloadAccessControl: true },
      },
    }),
  ],
  sharp,
  typescript: { outputFile: path.resolve(dirname, "payload-types.ts") },
});
