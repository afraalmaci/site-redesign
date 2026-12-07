/**
 * Texts around the service pages. Editable per language in Payload (global
 * "Services page"); these English defaults fill anything left empty.
 * Texts can include section names (Site → Sections): {name} / {name_lower} for
 * this section, {cases} / {cases_lower} etc. for others (see withSectionNames).
 */
export const servicesPageDefaults = {
  metaTitle: "{name}",
  metaDescription:
    "Product design, development, consultancy, test & certification, PCB assembly, service & maintenance: Dekimo covers the full electronics lifecycle.",
  heading: "Our {name_lower}",
  intro: "Dekimo is a leading independent electronic services supplier. Customer satisfaction is our most important achievement.",
  /** {title} = service name, {title_lower} = lowercase. */
  discover: "Discover {title_lower}",
  capabilitiesHeading: "What we do",
  /** Toggle for a capability's full text. */
  readMore: "Read more",
  showLess: "Show less",
  casesHeading: "Related cases",
  allCases: "All {cases_lower}",
  contactsHeading: "Talk to us",
  /** {title} = service name. */
  contactsIntro: "Your contact for {title}, per location.",
  phone: "Tel.",
  email: "Email",
  otherServices: "Other {name_lower}",
  allServices: "All {name_lower}",
  /** Consultancy page: link to the vision on /about. */
  visionLink: "Read our vision",
} as const;

export type ServicesPageText = { -readonly [K in keyof typeof servicesPageDefaults]: string };

export function servicesPageWithDefaults(doc: Partial<Record<keyof ServicesPageText, string | null | undefined>> | null | undefined) {
  const out = { ...servicesPageDefaults } as ServicesPageText;
  for (const key of Object.keys(servicesPageDefaults) as (keyof ServicesPageText)[]) {
    const v = doc?.[key];
    if (typeof v === "string" && v.trim()) out[key] = v;
  }
  return out;
}

export const servicesPageTranslations: Record<"fr" | "de" | "nl", ServicesPageText> = {
  fr: {
    metaTitle: "{name}",
    metaDescription:
      "Design produit, développement, conseil, test et certification, assemblage de PCB, service et entretien : Dekimo couvre tout le cycle de vie de l'électronique.",
    heading: "Nos {name_lower}",
    intro: "Dekimo est un fournisseur de services pour l'électronique important et indépendant. La satisfaction des clients est notre objectif principal.",
    discover: "Découvrir : {title}",
    capabilitiesHeading: "Ce que nous faisons",
    readMore: "En savoir plus",
    showLess: "Réduire",
    casesHeading: "Réalisations liées",
    allCases: "Toutes les {cases_lower}",
    contactsHeading: "Parlons-en",
    contactsIntro: "Votre contact pour {title}, par site.",
    phone: "Tél.",
    email: "E-mail",
    otherServices: "Autres {name_lower}",
    allServices: "Tous les {name_lower}",
    visionLink: "Lire notre vision",
  },
  de: {
    metaTitle: "{name}",
    metaDescription:
      "Produktdesign, Entwicklung, Consulting, Test und Zertifizierung, PCB-Bestückung, Service und Wartung: Dekimo deckt den gesamten Lebenszyklus der Elektronik ab.",
    heading: "Unsere {name}",
    intro: "Dekimo ist ein führender unabhängiger Anbieter von elektronischen Dienstleistungen. Die Zufriedenheit unserer Kunden ist unser wichtigstes Ziel.",
    discover: "Mehr über {title}",
    capabilitiesHeading: "Was wir tun",
    readMore: "Mehr erfahren",
    showLess: "Weniger anzeigen",
    casesHeading: "Passende Projekte",
    allCases: "Alle {cases}",
    contactsHeading: "Sprechen Sie uns an",
    contactsIntro: "Ihr Ansprechpartner für {title}, pro Standort.",
    phone: "Tel.",
    email: "E-Mail",
    otherServices: "Weitere {name}",
    allServices: "Alle {name}",
    visionLink: "Unsere Vision lesen",
  },
  nl: {
    metaTitle: "{name}",
    metaDescription:
      "Productontwerp, ontwikkeling, consultancy, test en certificering, PCB-assemblage, service en onderhoud: Dekimo dekt de volledige levenscyclus van elektronica.",
    heading: "Onze {name_lower}",
    intro: "Dekimo is een toonaangevende onafhankelijke leverancier van elektronicadiensten. Klanttevredenheid is onze belangrijkste realisatie.",
    discover: "Meer over {title_lower}",
    capabilitiesHeading: "Wat we doen",
    readMore: "Lees meer",
    showLess: "Minder tonen",
    casesHeading: "Gerelateerde cases",
    allCases: "Alle {cases_lower}",
    contactsHeading: "Neem contact op",
    contactsIntro: "Uw contactpersoon voor {title}, per locatie.",
    phone: "Tel.",
    email: "E-mail",
    otherServices: "Andere {name_lower}",
    allServices: "Alle {name_lower}",
    visionLink: "Lees onze visie",
  },
};
