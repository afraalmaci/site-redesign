/**
 * Texts of /news and the article pages. Editable per language in Payload
 * (global "News page"); these English defaults fill anything left empty.
 */
export const newsPageDefaults = {
  metaTitle: "{name}",
  metaDescription: "The latest news from the Dekimo group: new offices, fairs and events, projects and partnerships.",
  eyebrow: "{name}",
  heading: "News from the Dekimo group.",
  intro: "New offices, fairs and events, projects and partnerships.",
  latest: "Latest",
  filterAll: "All",
  filterOlder: "Older",
  /** {count} = number of articles. */
  count: "{count} articles",
  readMore: "Read more",
  back: "All {name_lower}",
  moreHeading: "More {name_lower}",
  previous: "Previous",
  next: "Next",
  shareHeading: "Share this article",
  shareLinkedIn: "LinkedIn",
  shareEmail: "Email",
  copyLink: "Copy link",
  linkCopied: "Link copied",
  /** {language} = the language the article is written in. */
  onlyIn: "This article is only available in {language}.",
} as const;

export type NewsPageText = { -readonly [K in keyof typeof newsPageDefaults]: string };

export function newsPageWithDefaults(doc: Partial<Record<keyof NewsPageText, string | null | undefined>> | null | undefined) {
  const out = { ...newsPageDefaults } as NewsPageText;
  for (const key of Object.keys(newsPageDefaults) as (keyof NewsPageText)[]) {
    const v = doc?.[key];
    if (typeof v === "string" && v.trim()) out[key] = v;
  }
  return out;
}

export const newsPageTranslations: Record<"fr" | "de" | "nl", NewsPageText> = {
  fr: {
    metaTitle: "{name}",
    metaDescription: "Les dernières actualités du groupe Dekimo : nouveaux bureaux, salons et événements, projets et partenariats.",
    eyebrow: "{name}",
    heading: "Les actualités du groupe Dekimo.",
    intro: "Nouveaux bureaux, salons et événements, projets et partenariats.",
    latest: "À la une",
    filterAll: "Toutes",
    filterOlder: "Plus anciennes",
    count: "{count} articles",
    readMore: "Lire la suite",
    back: "Toutes les {name_lower}",
    moreHeading: "Autres {name_lower}",
    previous: "Précédent",
    next: "Suivant",
    shareHeading: "Partager cet article",
    shareLinkedIn: "LinkedIn",
    shareEmail: "E-mail",
    copyLink: "Copier le lien",
    linkCopied: "Lien copié",
    onlyIn: "Cet article est uniquement disponible en {language}.",
  },
  de: {
    metaTitle: "{name}",
    metaDescription: "Die neuesten Nachrichten der Dekimo-Gruppe: neue Standorte, Messen und Events, Projekte und Partnerschaften.",
    eyebrow: "{name}",
    heading: "Neues aus der Dekimo-Gruppe.",
    intro: "Neue Standorte, Messen und Events, Projekte und Partnerschaften.",
    latest: "Neueste",
    filterAll: "Alle",
    filterOlder: "Älter",
    count: "{count} Artikel",
    readMore: "Weiterlesen",
    back: "Alle {name}",
    moreHeading: "Weitere {name}",
    previous: "Vorheriger",
    next: "Nächster",
    shareHeading: "Artikel teilen",
    shareLinkedIn: "LinkedIn",
    shareEmail: "E-Mail",
    copyLink: "Link kopieren",
    linkCopied: "Link kopiert",
    onlyIn: "Dieser Artikel ist nur auf {language} verfügbar.",
  },
  nl: {
    metaTitle: "{name}",
    metaDescription: "Het laatste nieuws van de Dekimo-groep: nieuwe kantoren, beurzen en events, projecten en partnerschappen.",
    eyebrow: "{name}",
    heading: "Nieuws uit de Dekimo-groep.",
    intro: "Nieuwe kantoren, beurzen en events, projecten en partnerschappen.",
    latest: "Laatste",
    filterAll: "Alle",
    filterOlder: "Ouder",
    count: "{count} artikels",
    readMore: "Lees meer",
    back: "Al het {name_lower}",
    moreHeading: "Meer {name_lower}",
    previous: "Vorige",
    next: "Volgende",
    shareHeading: "Deel dit artikel",
    shareLinkedIn: "LinkedIn",
    shareEmail: "E-mail",
    copyLink: "Link kopiëren",
    linkCopied: "Link gekopieerd",
    onlyIn: "Dit artikel is alleen beschikbaar in het {language}.",
  },
};
