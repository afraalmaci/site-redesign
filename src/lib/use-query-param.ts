"use client";

import { useSyncExternalStore } from "react";

const EVENT = "querychange";

function subscribe(onChange: () => void) {
  window.addEventListener("popstate", onChange);
  window.addEventListener(EVENT, onChange);
  return () => {
    window.removeEventListener("popstate", onChange);
    window.removeEventListener(EVENT, onChange);
  };
}

/**
 * Filters kept in the URL query. Unlike useSearchParams this needs no Suspense
 * boundary, so the full, unfiltered list is in the server HTML (good for SEO)
 * and the filter applies after hydration.
 */
export function useQueryParams() {
  const search = useSyncExternalStore(subscribe, () => window.location.search, () => "");
  const params = new URLSearchParams(search);
  const set = (updates: Record<string, string>, hash = "") => {
    const next = new URLSearchParams(window.location.search);
    for (const [k, v] of Object.entries(updates)) {
      if (v) next.set(k, v);
      else next.delete(k);
    }
    const qs = next.toString();
    window.history.replaceState(window.history.state, "", `${window.location.pathname}${qs ? `?${qs}` : ""}${hash}`);
    window.dispatchEvent(new Event(EVENT));
  };
  return { get: (key: string) => params.get(key) ?? "", set };
}
