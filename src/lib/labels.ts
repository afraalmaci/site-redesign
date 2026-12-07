/**
 * Small interface texts (buttons, counters, screen-reader labels).
 * Editable per language in Payload (global "UI labels"); these English
 * defaults are used when a text is empty and on the design-review pages.
 */
export const defaultLabels = {
  skipToContent: "Skip to content",
  home: "Dekimo home",
  mainMenu: "Main",
  footerMenu: "Footer",
  openMenu: "Open menu",
  closeMenu: "Close menu",
  language: "Language",
  /** {title} = name as written, {title_lower} = lowercase (for English). */
  moreAbout: "More about {title_lower}",
  /** {n} = current step, {total} = number of steps. */
  stepCounter: "{n} of {total}",
  viewCase: "View case",
  /* Error pages */
  notFoundTitle: "Page not found",
  notFoundEyebrow: "Error 404",
  notFoundHeading: "We can't find this page.",
  notFoundBody: "The page may have moved, or the address may be mistyped.",
  backHome: "Back to the homepage",
  orGoTo: "Or go straight to",
  errorTitle: "Something went wrong",
  errorEyebrow: "Error",
  errorHeading: "Something went wrong on our side.",
  /** {email} = the footer email. */
  errorBody: "Please try again in a moment. If it keeps happening, email us at {email}.",
  tryAgain: "Try again",
} as const;

export type UiLabels = { -readonly [K in keyof typeof defaultLabels]: string };

/** Fill {tokens} in a label. */
export function fmt(template: string, vars: Record<string, string | number>) {
  return template.replace(/\{(\w+)\}/g, (m, k: string) => (k in vars ? String(vars[k]) : m));
}

/** "More about …" for a service or stage title. */
export const moreAbout = (labels: Pick<UiLabels, "moreAbout">, title: string) =>
  fmt(labels.moreAbout, { title, title_lower: title.toLowerCase() });

/** Merge CMS values over the defaults (empty values keep the default). */
export function withDefaults(values: Partial<Record<keyof UiLabels, string | null | undefined>> | null | undefined): UiLabels {
  const out = { ...defaultLabels } as UiLabels;
  for (const key of Object.keys(defaultLabels) as (keyof UiLabels)[]) {
    const v = values?.[key];
    if (typeof v === "string" && v.trim()) out[key] = v;
  }
  return out;
}
