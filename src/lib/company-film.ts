/**
 * Texts of the company film (shown on the homepage, on /about and from the header).
 * Editable per language in Payload (global "Company film"); English defaults fill gaps.
 * Source: the video section on the dekimo.com homepage (film from November 2024).
 */
export const companyFilmDefaults = {
  eyebrow: "Company film",
  heading: "A short introduction to the Dekimo Group",
  body: "In this video you will get a better understanding of the Dekimo Group. You will see in which sectors we're active, what we can do for you in development or how our experts can help you on-site.",
  play: "Play the film",
  headerLabel: "Film",
  close: "Close",
  /** Accessible name of the video. */
  title: "Dekimo company film",
} as const;

export type CompanyFilmText = { -readonly [K in keyof typeof companyFilmDefaults]: string };

export function companyFilmWithDefaults(doc: Partial<Record<keyof CompanyFilmText, string | null | undefined>> | null | undefined) {
  const out = { ...companyFilmDefaults } as CompanyFilmText;
  for (const key of Object.keys(companyFilmDefaults) as (keyof CompanyFilmText)[]) {
    const v = doc?.[key];
    if (typeof v === "string" && v.trim()) out[key] = v;
  }
  return out;
}

export const companyFilmTranslations: Record<"fr" | "de" | "nl", CompanyFilmText> = {
  fr: {
    eyebrow: "Film d'entreprise",
    heading: "Une brève présentation du groupe Dekimo",
    body: "Dans cette vidéo, vous découvrirez mieux le groupe Dekimo : les secteurs dans lesquels nous sommes actifs, ce que nous pouvons faire pour vous en développement, et comment nos experts peuvent vous aider sur site.",
    play: "Lancer le film",
    headerLabel: "Film",
    close: "Fermer",
    title: "Film d'entreprise de Dekimo",
  },
  de: {
    eyebrow: "Unternehmensfilm",
    heading: "Eine kurze Vorstellung der Dekimo-Gruppe",
    body: "In diesem Video lernen Sie die Dekimo-Gruppe besser kennen: in welchen Branchen wir tätig sind, was wir in der Entwicklung für Sie tun können und wie unsere Experten Sie vor Ort unterstützen.",
    play: "Film abspielen",
    headerLabel: "Film",
    close: "Schließen",
    title: "Unternehmensfilm von Dekimo",
  },
  nl: {
    eyebrow: "Bedrijfsfilm",
    heading: "Een korte kennismaking met de Dekimo Group",
    body: "In deze video leert u de Dekimo Group beter kennen: in welke sectoren we actief zijn, wat we voor u kunnen doen in ontwikkeling, en hoe onze experts u ter plaatse helpen.",
    play: "Film afspelen",
    headerLabel: "Film",
    close: "Sluiten",
    title: "Bedrijfsfilm van Dekimo",
  },
};
