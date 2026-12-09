"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { RefreshRouteOnSave } from "@payloadcms/live-preview-react";

/**
 * Shown only in draft mode. Inside the admin's live preview it reloads the page data each time
 * the editor's draft is saved (autosave runs every 2 s while typing). Opened on its own, it shows
 * a small bar to leave the preview.
 */
export function LivePreviewListener() {
  const router = useRouter();
  const pathname = usePathname();
  const [standalone, setStandalone] = useState(false);
  useEffect(() => setStandalone(window.self === window.top), []);

  return (
    <>
      <RefreshRouteOnSave refresh={() => router.refresh()} serverURL={typeof window === "undefined" ? "" : window.location.origin} />
      {standalone && (
        <div className="fixed bottom-4 left-4 z-[100] flex items-center gap-3 rounded-full bg-[var(--ink)] px-4 py-2 text-sm text-white shadow-lg">
          <span>Preview: drafts are shown</span>
          <a href={`/preview/exit?path=${encodeURIComponent(pathname)}`} className="font-medium underline underline-offset-4">
            Exit
          </a>
        </div>
      )}
    </>
  );
}
