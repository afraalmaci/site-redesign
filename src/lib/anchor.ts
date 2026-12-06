/**
 * Stable in-page anchor from a name, e.g. "Dekimo Experts Gent" → "dekimo-experts-gent".
 * Used for the units on /locations/[city]; the 301 list (scripts/redirects) builds the same anchors.
 */
export function anchor(name: string) {
  return name
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}
