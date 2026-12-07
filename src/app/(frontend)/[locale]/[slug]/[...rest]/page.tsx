import { notFound } from "next/navigation";

/**
 * Catch-all for deeper addresses that match no page, e.g. /en/services/development/x
 * or /en/news/2024/x. Without it Next shows its bare 404 (no header, footer or language);
 * with it they get the site's 404 page in their language ([locale]/not-found.tsx).
 * Real pages always win: Next prefers static and single-segment routes over a catch-all.
 */
export default function UnknownDeepPage() {
  notFound();
}
