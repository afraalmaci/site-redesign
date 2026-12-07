"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { StatusScreen, primaryAction } from "@/components/site/status-screen";
import { useSite } from "@/components/site/site-context";

/**
 * The 404 page body, in the language of the surrounding SiteChrome.
 * Texts: Payload "UI labels" → Error pages.
 */
export function NotFoundScreen() {
  const { locale, labels, nav } = useSite();
  return (
    <>
      <title>{`${labels.notFoundTitle} — Dekimo`}</title>
      <StatusScreen
        code="404"
        eyebrow={labels.notFoundEyebrow}
        heading={labels.notFoundHeading}
        body={labels.notFoundBody}
        actions={
          <Link href={`/${locale}`} className={primaryAction}>
            <ArrowLeft aria-hidden className="size-4" />
            {labels.backHome}
          </Link>
        }
        linksLabel={labels.orGoTo}
        links={nav}
      />
    </>
  );
}
