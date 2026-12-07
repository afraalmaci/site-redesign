import { NotFoundScreen } from "@/components/site/not-found-screen";

/** 404 inside a language: unknown addresses under /en, /fr, … and pages that call notFound(). Header and footer come from the layout. */
export default function NotFound() {
  return <NotFoundScreen />;
}
