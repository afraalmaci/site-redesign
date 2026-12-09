import { draftMode } from "next/headers";
import { redirect } from "next/navigation";
import { getPayloadClient } from "@/lib/cms/queries";
import { sectionHref } from "@/lib/sections";

/**
 * /preview?path=/en/news/<key>: switches on draft mode, then opens the page.
 * Used by the admin's live preview (see src/payload/live-preview.ts). Only for people
 * logged in to the admin; in draft mode pages show the latest saved drafts.
 */
export async function GET(request: Request) {
  const payload = await getPayloadClient();
  const { user } = await payload.auth({ headers: request.headers });
  if (!user) return new Response("Log in to the admin to preview drafts.", { status: 401 });

  const path = new URL(request.url).searchParams.get("path") ?? "/";
  // Only addresses on this site ("/…", not "//other.site").
  if (!path.startsWith("/") || path.startsWith("//")) return new Response("Invalid path", { status: 400 });

  (await draftMode()).enable();
  // "/fr/news/<key>" → this language's address as named in the CMS.
  redirect(sectionHref(path));
}
