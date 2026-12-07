"use client";

import { useEffect } from "react";

/**
 * When the URL hash names an element holding a closed <details>, opens it and
 * scrolls there: old dekimo.com sub-page URLs redirect to
 * /services/<service>#<capability>, and the text they want is behind "Read more".
 */
export function OpenOnHash() {
  useEffect(() => {
    const open = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      const target = id ? document.getElementById(id) : null;
      const details = target?.querySelector("details");
      if (!target || !details) return;
      details.open = true;
      target.scrollIntoView({ block: "start" });
    };
    open();
    window.addEventListener("hashchange", open);
    return () => window.removeEventListener("hashchange", open);
  }, []);
  return null;
}
