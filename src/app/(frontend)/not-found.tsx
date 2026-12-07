import { NotFoundScreen } from "@/components/site/not-found-screen";
import { SiteChrome } from "@/components/site/site-chrome";
import { defaultLocale } from "@/i18n";

/**
 * 404 for addresses without a valid language (e.g. /tr/services, /abc/x): the
 * normal 404 page with header and footer, in English. The language menu leads to
 * the other languages.
 */
export default function RootNotFound() {
  return (
    <SiteChrome locale={defaultLocale}>
      <NotFoundScreen />
    </SiteChrome>
  );
}
