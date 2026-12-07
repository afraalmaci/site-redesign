/**
 * Texts of the location pages (/locations/[city]). Editable per language in
 * Payload (global "Location pages"); these English defaults fill anything left empty.
 * Unit type names and contact labels come from the Contact page texts.
 */
export const locationPageDefaults = {
  /** {city}, {country}. */
  metaTitle: "Dekimo in {city}, {country}",
  /** {city}, {units} = unit names. */
  metaDescription: "Dekimo in {city}: {units}. Address, contact and open positions.",
  eyebrow: "Location",
  unitsOne: "One Dekimo unit",
  /** {count} */
  unitsMany: "{count} Dekimo units",
  allLocations: "All {name_lower}",
  contactHeading: "Contact",
  yourContact: "Your contact",
  /** {city} */
  jobsHeading: "Open positions in {city}",
  /** {city} */
  jobsEmpty: "There are no open positions in {city} right now. Have a look at all vacancies, or send an open application.",
  /** {count}, {city} */
  jobsCity: "All {count} positions in {city}",
  /** {city}, when there is exactly one position. */
  jobsCityOne: "See the position in {city}",
  jobsAll: "All open positions",
  /** {city} */
  newsHeading: "News from {city}",
  previous: "Previous location",
  next: "Next location",
  /** {language} */
  onlyIn: "This text is only available in {language}.",
} as const;

export type LocationPageText = { -readonly [K in keyof typeof locationPageDefaults]: string };

export function locationPageWithDefaults(doc: Partial<Record<keyof LocationPageText, string | null | undefined>> | null | undefined) {
  const out = { ...locationPageDefaults } as LocationPageText;
  for (const key of Object.keys(locationPageDefaults) as (keyof LocationPageText)[]) {
    const v = doc?.[key];
    if (typeof v === "string" && v.trim()) out[key] = v;
  }
  return out;
}

export const locationPageTranslations: Record<"fr" | "de" | "nl", LocationPageText> = {
  fr: {
    metaTitle: "Dekimo à {city}, {country}",
    metaDescription: "Dekimo à {city} : {units}. Adresse, contact et postes ouverts.",
    eyebrow: "Site",
    unitsOne: "Une entité Dekimo",
    unitsMany: "{count} entités Dekimo",
    allLocations: "Tous les {name_lower}",
    contactHeading: "Contact",
    yourContact: "Votre contact",
    jobsHeading: "Postes ouverts à {city}",
    jobsEmpty: "Aucun poste n'est ouvert à {city} pour le moment. Consultez toutes nos offres ou envoyez une candidature spontanée.",
    jobsCity: "Les {count} postes à {city}",
    jobsCityOne: "Voir le poste à {city}",
    jobsAll: "Tous les postes ouverts",
    newsHeading: "Actualités de {city}",
    previous: "Site précédent",
    next: "Site suivant",
    onlyIn: "Ce texte est uniquement disponible en {language}.",
  },
  de: {
    metaTitle: "Dekimo in {city}, {country}",
    metaDescription: "Dekimo in {city}: {units}. Adresse, Kontakt und offene Stellen.",
    eyebrow: "Standort",
    unitsOne: "Eine Dekimo-Einheit",
    unitsMany: "{count} Dekimo-Einheiten",
    allLocations: "Alle {name}",
    contactHeading: "Kontakt",
    yourContact: "Ihr Ansprechpartner",
    jobsHeading: "Offene Stellen in {city}",
    jobsEmpty: "Derzeit gibt es keine offenen Stellen in {city}. Sehen Sie sich alle Stellen an oder senden Sie eine Initiativbewerbung.",
    jobsCity: "Alle {count} Stellen in {city}",
    jobsCityOne: "Die Stelle in {city} ansehen",
    jobsAll: "Alle offenen Stellen",
    newsHeading: "News aus {city}",
    previous: "Vorheriger Standort",
    next: "Nächster Standort",
    onlyIn: "Dieser Text ist nur auf {language} verfügbar.",
  },
  nl: {
    metaTitle: "Dekimo in {city}, {country}",
    metaDescription: "Dekimo in {city}: {units}. Adres, contact en openstaande vacatures.",
    eyebrow: "Locatie",
    unitsOne: "Eén Dekimo-entiteit",
    unitsMany: "{count} Dekimo-entiteiten",
    allLocations: "Alle {name_lower}",
    contactHeading: "Contact",
    yourContact: "Uw contactpersoon",
    jobsHeading: "Vacatures in {city}",
    jobsEmpty: "Er zijn momenteel geen vacatures in {city}. Bekijk al onze vacatures, of stuur een open sollicitatie.",
    jobsCity: "Alle {count} vacatures in {city}",
    jobsCityOne: "Bekijk de vacature in {city}",
    jobsAll: "Alle vacatures",
    newsHeading: "Nieuws uit {city}",
    previous: "Vorige locatie",
    next: "Volgende locatie",
    onlyIn: "Deze tekst is alleen beschikbaar in het {language}.",
  },
};
