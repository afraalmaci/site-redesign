/**
 * Texts around the case pages. Editable per language in Payload (global
 * "Cases page"); these English defaults fill anything left empty.
 */
export const casesPageDefaults = {
  metaTitle: "{name}",
  metaDescription: "How Dekimo helps customers design, develop, test and produce electronics: projects from e-mobility to medical optics and smart grids.",
  heading: "{name}",
  intro: "From a first proof of concept to series production: a selection of projects we did with our customers.",
  filterLabel: "Filter by service",
  filterAll: "All",
  /** {n} = number of cases. */
  count: "{n} {name_lower}",
  readCase: "Read the case",
  allCases: "All {name_lower}",
  client: "Client",
  sector: "Sector",
  /** {services} = name of the services section (Site → Sections). */
  services: "{services}",
  nextCase: "Next case",
  ctaHeading: "Working on something similar?",
  ctaBody: "Tell us about your project. We'll put you in touch with the right team.",
  ctaLabel: "Contact us",
} as const;

export type CasesPageText = { -readonly [K in keyof typeof casesPageDefaults]: string };

export function casesPageWithDefaults(doc: Partial<Record<keyof CasesPageText, string | null | undefined>> | null | undefined) {
  const out = { ...casesPageDefaults } as CasesPageText;
  for (const key of Object.keys(casesPageDefaults) as (keyof CasesPageText)[]) {
    const v = doc?.[key];
    if (typeof v === "string" && v.trim()) out[key] = v;
  }
  return out;
}

export const casesPageTranslations: Record<"fr" | "de" | "nl", CasesPageText> = {
  fr: {
    metaTitle: "{name}",
    metaDescription: "Comment Dekimo aide ses clients à concevoir, développer, tester et produire de l'électronique : des projets de la mobilité électrique à l'optique médicale et aux réseaux intelligents.",
    heading: "{name}",
    intro: "De la première preuve de concept à la production en série : une sélection de projets réalisés avec nos clients.",
    filterLabel: "Filtrer par service",
    filterAll: "Tous",
    count: "{n} {name_lower}",
    readCase: "Lire le cas",
    allCases: "Toutes les {name_lower}",
    client: "Client",
    sector: "Secteur",
    services: "{services}",
    nextCase: "Cas suivant",
    ctaHeading: "Un projet similaire ?",
    ctaBody: "Parlez-nous de votre projet. Nous vous mettrons en contact avec la bonne équipe.",
    ctaLabel: "Nous contacter",
  },
  de: {
    metaTitle: "{name}",
    metaDescription: "Wie Dekimo Kunden hilft, Elektronik zu entwerfen, zu entwickeln, zu prüfen und zu produzieren: Projekte von E-Mobilität bis Medizinoptik und Smart Grid.",
    heading: "{name}",
    intro: "Vom ersten Proof of Concept bis zur Serienfertigung: eine Auswahl von Projekten mit unseren Kunden.",
    filterLabel: "Nach Leistung filtern",
    filterAll: "Alle",
    count: "{n} {name}",
    readCase: "Zum Projekt",
    allCases: "Alle {name}",
    client: "Kunde",
    sector: "Branche",
    services: "{services}",
    nextCase: "Nächstes Projekt",
    ctaHeading: "Arbeiten Sie an etwas Ähnlichem?",
    ctaBody: "Erzählen Sie uns von Ihrem Projekt. Wir bringen Sie mit dem richtigen Team zusammen.",
    ctaLabel: "Kontakt aufnehmen",
  },
  nl: {
    metaTitle: "{name}",
    metaDescription: "Hoe Dekimo klanten helpt elektronica te ontwerpen, ontwikkelen, testen en produceren: projecten van e-mobiliteit tot medische optica en smart grids.",
    heading: "{name}",
    intro: "Van een eerste proof of concept tot serieproductie: een selectie van projecten met onze klanten.",
    filterLabel: "Filter op dienst",
    filterAll: "Alle",
    count: "{n} {name_lower}",
    readCase: "Lees de case",
    allCases: "Alle {name_lower}",
    client: "Klant",
    sector: "Sector",
    services: "{services}",
    nextCase: "Volgende case",
    ctaHeading: "Werkt u aan iets gelijkaardigs?",
    ctaBody: "Vertel ons over uw project. We brengen u in contact met het juiste team.",
    ctaLabel: "Contacteer ons",
  },
};
