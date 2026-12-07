"use client";

import { useEffect } from "react";
import Link from "next/link";
import { RotateCw } from "lucide-react";
import { StatusScreen, primaryAction, secondaryAction } from "@/components/site/status-screen";
import { useSite } from "@/components/site/site-context";

/**
 * "Something went wrong" for errors while rendering a page (e.g. the database is
 * briefly unreachable). Header and footer stay; "Try again" reloads the page's data.
 * Errors in the layout itself are handled by app/global-error.tsx.
 */
export default function PageError({ error, retry }: { error: Error & { digest?: string }; retry: () => void }) {
  const { locale, labels, email } = useSite();

  useEffect(() => {
    console.error(error);
  }, [error]);

  const [before, after = ""] = labels.errorBody.split("{email}");
  return (
    <>
      <title>{`${labels.errorTitle} — Dekimo`}</title>
      <StatusScreen
        eyebrow={labels.errorEyebrow}
        heading={labels.errorHeading}
        body={
          <>
            {before}
            {labels.errorBody.includes("{email}") && (
              <a href={`mailto:${email}`} className="text-white underline decoration-white/40 underline-offset-4 hover:decoration-white">
                {email}
              </a>
            )}
            {after}
          </>
        }
        actions={
          <>
            <button type="button" onClick={() => retry()} className={primaryAction}>
              <RotateCw aria-hidden className="size-4" />
              {labels.tryAgain}
            </button>
            <Link href={`/${locale}`} className={secondaryAction}>
              {labels.backHome}
            </Link>
          </>
        }
      />
    </>
  );
}
