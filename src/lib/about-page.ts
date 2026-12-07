/**
 * /about content. Editable per language in Payload (global "About page");
 * these defaults fill anything left empty. Sources on dekimo.com: /mission
 * (statement, services, sectors), /solutions/consultancy/vision (vision,
 * domains), homepage counters, /references (client logos), footer text.
 * FR / DE / NL were translated by Claude.
 */

type Row<K extends string> = Record<K, string>;

export type AboutText = {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  heading: string;
  intro: string;
  offeringsHeading: string;
  sectorsHeading: string;
  visionHeading: string;
  visionBody: string;
  domainsHeading: string;
  groupHeading: string;
  groupIntro: string;
  valuesHeading: string;
  locationsHeading: string;
  locationsIntro: string;
  unitDevelopment: string;
  unitConsultancy: string;
  unitLab: string;
  referencesHeading: string;
  referencesIntro: string;
  /** Link from the band to /references. */
  referencesAll: string;
  referencesPageHeading: string;
  referencesPageIntro: string;
  referencesSearch: string;
  /** {count} = number of clients shown. */
  referencesCount: string;
  /** When exactly one client matches. */
  referencesCountOne: string;
  /** {query} = what was typed. */
  referencesNone: string;
  certificationsHeading: string;
  valuesLink: string;
};

export type AboutLists = {
  stats: Row<"value" | "label">[];
  offerings: Row<"label">[];
  sectors: Row<"label">[];
  domains: Row<"label">[];
  group: Row<"name" | "role" | "body" | "href">[];
  values: Row<"title" | "body">[];
  certifications: Row<"label" | "detail">[];
};

export type AboutContent = AboutText & AboutLists & { references: { name: string }[] };

/**
 * A selection of well-known clients for the moving band on /about, all among
 * the 519 logos on dekimo.com/references (the full set is the "references"
 * collection, src/payload/seed-data/references.json).
 */
export const referenceNames = [
  "ABB", "Agfa", "Alcatel-Lucent", "Amazon", "AstraZeneca", "Atlas Copco", "Barco", "Baxter", "Boehringer Ingelheim",
  "Bombardier", "Bosch", "Cisco", "Coca-Cola", "Colruyt", "Daikin", "Dräger", "Emerson", "Engie", "Esko", "GSK",
  "Huawei", "imec", "Infineon", "Jabil", "Janssen", "KLA", "Melexis", "Merck", "Nexans", "Nexperia", "Niko", "Nikon",
  "Novartis", "NXP", "onsemi", "Pfizer", "Philips", "Phoenix Contact", "QinetiQ", "Roche", "Rohde & Schwarz",
  "Samsonite", "Samsung", "Sanofi", "Schindler", "Siemens", "Silicon Labs", "STMicroelectronics", "Teledyne",
  "Televic", "Thales", "Thales Alenia Space", "Thyssenkrupp", "Toyota", "Trimble", "u-blox", "UCB", "Volvo",
  "Worldline", "Xsens",
];

export const aboutDefaults: AboutContent = {
  metaTitle: "{name}",
  metaDescription:
    "Dekimo is a leading independent electronic services supplier: 480+ professionals in 25 locations across Belgium, the Netherlands, Germany, France and the UK.",
  eyebrow: "About Dekimo",
  heading: "A leading independent electronic services supplier.",
  intro:
    "Customer satisfaction is our most important achievement. We have more than 480 professionals at your service, with development teams in 19 cities, to be as close as possible to our customers.",
  offeringsHeading: "What we offer",
  sectorsHeading: "Projects in many areas, e.g.",
  visionHeading: "We have a vision…",
  visionBody:
    "…of a world in which billions of smart electronic, software-driven devices improve our comfort, health, safety and general well-being. Today we call it the “Internet of Things”, but the vision has been around for as long as we have been in business. Whether it is called ambient intelligence, cyber-physical systems or simply smart systems, the vision remains the same, and we keep working to make it come true.\n\nFrom embedded software and electronics, over application software that connects people and machines, to secure solutions in the cloud: our engineers contribute to each step along the way. They help architect and develop the solutions, test them and watch over their quality.",
  domainsHeading: "Whatever domain you are active in",
  groupHeading: "The Dekimo group",
  groupIntro: "One group, covering the full lifecycle of electronics, from the first design to series production and service.",
  valuesHeading: "What we stand for",
  locationsHeading: "Where we are",
  locationsIntro: "25 locations in 19 cities and 5 countries.",
  unitDevelopment: "Product development & PCB Assembly",
  unitConsultancy: "On-site Consultancy",
  unitLab: "Test & Certification Lab",
  referencesHeading: "550+ customers",
  referencesIntro: "From start-ups to global brands. Among them:",
  referencesAll: "See all {references_lower}",
  referencesPageHeading: "{references}",
  referencesPageIntro: "From start-ups to global brands: a selection of the companies that work or have worked with Dekimo.",
  referencesSearch: "Search a client",
  referencesCount: "{count} clients",
  referencesCountOne: "1 client",
  referencesNone: "No client matches “{query}”.",
  certificationsHeading: "Certified",
  valuesLink: "Work at Dekimo",
  stats: [
    { value: "480+", label: "Professionals" },
    { value: "550+", label: "Customers" },
    { value: "25", label: "Locations" },
    { value: "5", label: "Countries" },
    { value: "35+", label: "Years of experience" },
  ],
  offerings: [
    { label: "Development of electronics & software" },
    { label: "Consultancy & flexible staffing in electronics & software" },
    { label: "PCB design/layout and EMC measurements" },
    { label: "Series production and assembly of PCBAs" },
    { label: "Mechatronics solutions" },
  ],
  sectors: [
    { label: "Electronics industry" },
    { label: "Automotive" },
    { label: "Telecom" },
    { label: "Power electronics" },
    { label: "Pharma" },
    { label: "Medical" },
    { label: "Internet applications" },
  ],
  domains: [
    { label: "Home automation" },
    { label: "Audio/video devices" },
    { label: "Networks & telecom" },
    { label: "Healthcare" },
    { label: "Automotive" },
    { label: "(Aero)space" },
    { label: "(e)Banking" },
    { label: "Security" },
    { label: "Defence" },
  ],
  group: [
    {
      name: "Dekimo",
      role: "Product development & PCB assembly",
      body: "Development teams for software, embedded software, FPGA, electronics, PCB design and mechanics, and our own production plant in Erpe-Mere.",
      href: "/services/development",
    },
    {
      name: "Dekimo Experts",
      role: "On-site consultancy",
      body: "Engineers on a time and materials basis, in embedded software, electronics, data & AI, cloud and IT project management.",
      href: "/services/consultancy",
    },
    {
      name: "Blue Guide EMC Lab",
      role: "Test & certification",
      body: "Our accredited (BELAC 082-TEST) lab for EMC, LVD, climate and mechanical tests, in Erpe-Mere.",
      href: "/services/test-certification",
    },
    {
      name: "Pars Pro Toto",
      role: "Partner in product design",
      body: "A multidisciplinary industrial product development and innovation agency in Gent, for projects where electronics and product design meet.",
      href: "/services/product-design",
    },
  ],
  values: [
    { title: "Open culture", body: "We encourage people to share ideas and knowledge throughout the company." },
    { title: "Fair business", body: "We highly value fair business practices at all levels. Our employees are our most valuable assets." },
    { title: "Innovation", body: "We build a smarter future with state-of-the-art technology." },
    { title: "Technical excellence", body: "We challenge ourselves to deliver the highest level of quality in what we do, staying up-to-date in our field." },
  ],
  certifications: [
    { label: "ISO 9001:2015", detail: "Certified quality management" },
    { label: "BELAC 082-TEST", detail: "Accredited EMC test lab" },
  ],
  references: referenceNames.map((name) => ({ name })),
};

/** FR / DE / NL. Lists line up by position with the English ones. */
export const aboutTranslations: Record<"fr" | "de" | "nl", AboutText & AboutLists> = {
  fr: {
    metaTitle: "{name}",
    metaDescription:
      "Dekimo est un fournisseur indépendant de premier plan de services en électronique : plus de 480 professionnels sur 25 sites en Belgique, aux Pays-Bas, en Allemagne, en France et au Royaume-Uni.",
    eyebrow: "À propos de Dekimo",
    heading: "Un fournisseur indépendant de premier plan de services en électronique.",
    intro:
      "La satisfaction de nos clients est notre plus belle réussite. Plus de 480 professionnels sont à votre service, avec des équipes de développement dans 19 villes, pour être au plus près de nos clients.",
    offeringsHeading: "Ce que nous proposons",
    sectorsHeading: "Des projets dans de nombreux domaines, par ex.",
    visionHeading: "Nous avons une vision…",
    visionBody:
      "…celle d'un monde où des milliards d'appareils électroniques intelligents, pilotés par logiciel, améliorent notre confort, notre santé, notre sécurité et notre bien-être. Aujourd'hui, on parle d'« Internet des objets », mais cette vision existe depuis que nous existons. Qu'on l'appelle intelligence ambiante, systèmes cyber-physiques ou simplement systèmes intelligents, la vision reste la même, et nous continuons à la concrétiser.\n\nDu logiciel embarqué et de l'électronique aux logiciels d'application qui relient les personnes et les machines, jusqu'aux solutions sécurisées dans le cloud : nos ingénieurs contribuent à chaque étape. Ils aident à concevoir et développer les solutions, à les tester et à veiller à leur qualité.",
    domainsHeading: "Quel que soit votre domaine",
    groupHeading: "Le groupe Dekimo",
    groupIntro: "Un groupe qui couvre tout le cycle de vie de l'électronique, de la première conception à la production en série et au service.",
    valuesHeading: "Nos valeurs",
    locationsHeading: "Où nous trouver",
    locationsIntro: "25 sites dans 19 villes et 5 pays.",
    unitDevelopment: "Développement de produits & assemblage de PCB",
    unitConsultancy: "Conseil sur site",
    unitLab: "Laboratoire de test & certification",
    referencesHeading: "Plus de 550 clients",
    referencesIntro: "Des start-up aux marques mondiales. Parmi eux :",
    referencesAll: "Voir toutes les {references_lower}",
    referencesPageHeading: "{references}",
    referencesPageIntro: "Des start-up aux marques mondiales : une sélection des entreprises qui travaillent ou ont travaillé avec Dekimo.",
    referencesSearch: "Rechercher un client",
    referencesCount: "{count} clients",
    referencesCountOne: "1 client",
    referencesNone: "Aucun client ne correspond à « {query} ».",
    certificationsHeading: "Certifiés",
    valuesLink: "Travailler chez Dekimo",
    stats: [
      { value: "480+", label: "Professionnels" },
      { value: "550+", label: "Clients" },
      { value: "25", label: "Sites" },
      { value: "5", label: "Pays" },
      { value: "35+", label: "Années d'expérience" },
    ],
    offerings: [
      { label: "Développement d'électronique et de logiciels" },
      { label: "Conseil et personnel flexible en électronique et logiciel" },
      { label: "Conception/layout de PCB et mesures CEM" },
      { label: "Production en série et assemblage de PCBA" },
      { label: "Solutions mécatroniques" },
    ],
    sectors: [
      { label: "Industrie électronique" },
      { label: "Automobile" },
      { label: "Télécoms" },
      { label: "Électronique de puissance" },
      { label: "Pharma" },
      { label: "Médical" },
      { label: "Applications internet" },
    ],
    domains: [
      { label: "Domotique" },
      { label: "Appareils audio/vidéo" },
      { label: "Réseaux et télécoms" },
      { label: "Santé" },
      { label: "Automobile" },
      { label: "(Aéro)spatial" },
      { label: "Banque (en ligne)" },
      { label: "Sécurité" },
      { label: "Défense" },
    ],
    group: [
      { name: "Dekimo", role: "Développement de produits & assemblage de PCB", body: "Des équipes de développement en logiciel, logiciel embarqué, FPGA, électronique, conception de PCB et mécanique, et notre propre usine de production à Erpe-Mere.", href: "/services/development" },
      { name: "Dekimo Experts", role: "Conseil sur site", body: "Des ingénieurs en régie, en logiciel embarqué, électronique, data & IA, cloud et gestion de projets IT.", href: "/services/consultancy" },
      { name: "Blue Guide EMC Lab", role: "Test & certification", body: "Notre laboratoire accrédité (BELAC 082-TEST) pour les essais CEM, LVD, climatiques et mécaniques, à Erpe-Mere.", href: "/services/test-certification" },
      { name: "Pars Pro Toto", role: "Partenaire en design produit", body: "Une agence pluridisciplinaire de développement de produits industriels et d'innovation à Gand, pour les projets où l'électronique rencontre le design produit.", href: "/services/product-design" },
    ],
    values: [
      { title: "Culture ouverte", body: "Nous encourageons chacun à partager ses idées et ses connaissances dans toute l'entreprise." },
      { title: "Commerce équitable", body: "Nous accordons une grande importance à des pratiques commerciales équitables à tous les niveaux. Nos collaborateurs sont notre atout le plus précieux." },
      { title: "Innovation", body: "Nous construisons un avenir plus intelligent avec des technologies de pointe." },
      { title: "Excellence technique", body: "Nous nous efforçons d'offrir le plus haut niveau de qualité dans ce que nous faisons, en restant à jour dans notre domaine." },
    ],
    certifications: [
      { label: "ISO 9001:2015", detail: "Management de la qualité certifié" },
      { label: "BELAC 082-TEST", detail: "Laboratoire d'essais CEM accrédité" },
    ],
  },
  de: {
    metaTitle: "{name}",
    metaDescription:
      "Dekimo ist ein führender unabhängiger Anbieter elektronischer Dienstleistungen: mehr als 480 Fachleute an 25 Standorten in Belgien, den Niederlanden, Deutschland, Frankreich und Großbritannien.",
    eyebrow: "Über Dekimo",
    heading: "Ein führender unabhängiger Anbieter elektronischer Dienstleistungen.",
    intro:
      "Die Zufriedenheit unserer Kunden ist unser wichtigstes Ziel. Mehr als 480 Fachleute stehen Ihnen zur Verfügung, mit Entwicklungsteams in 19 Städten, um so nah wie möglich bei unseren Kunden zu sein.",
    offeringsHeading: "Was wir bieten",
    sectorsHeading: "Projekte in vielen Bereichen, z. B.",
    visionHeading: "Wir haben eine Vision…",
    visionBody:
      "…von einer Welt, in der Milliarden intelligenter, softwaregesteuerter elektronischer Geräte unseren Komfort, unsere Gesundheit, Sicherheit und unser Wohlbefinden verbessern. Heute sprechen wir vom „Internet der Dinge“, doch die Vision gibt es, seit es uns gibt. Ob man sie Ambient Intelligence, cyber-physische Systeme oder einfach intelligente Systeme nennt: Die Vision bleibt dieselbe, und wir arbeiten weiter daran, sie wahr zu machen.\n\nVon Embedded Software und Elektronik über Anwendungssoftware, die Mensch und Maschine verbindet, bis zu sicheren Lösungen in der Cloud: Unsere Ingenieure tragen zu jedem Schritt bei. Sie helfen, Lösungen zu entwerfen und zu entwickeln, sie zu testen und ihre Qualität zu sichern.",
    domainsHeading: "In welchem Bereich Sie auch tätig sind",
    groupHeading: "Die Dekimo-Gruppe",
    groupIntro: "Eine Gruppe, die den gesamten Lebenszyklus der Elektronik abdeckt, vom ersten Entwurf bis zur Serienfertigung und zum Service.",
    valuesHeading: "Wofür wir stehen",
    locationsHeading: "Wo wir sind",
    locationsIntro: "25 Standorte in 19 Städten und 5 Ländern.",
    unitDevelopment: "Produktentwicklung & PCB-Bestückung",
    unitConsultancy: "Consulting vor Ort",
    unitLab: "Test- & Zertifizierungslabor",
    referencesHeading: "Über 550 Kunden",
    referencesIntro: "Von Start-ups bis zu globalen Marken. Darunter:",
    referencesAll: "Alle {references} ansehen",
    referencesPageHeading: "{references}",
    referencesPageIntro: "Von Start-ups bis zu globalen Marken: eine Auswahl der Unternehmen, die mit Dekimo zusammenarbeiten oder zusammengearbeitet haben.",
    referencesSearch: "Kunden suchen",
    referencesCount: "{count} Kunden",
    referencesCountOne: "1 Kunde",
    referencesNone: "Kein Kunde passt zu „{query}“.",
    certificationsHeading: "Zertifiziert",
    valuesLink: "Bei Dekimo arbeiten",
    stats: [
      { value: "480+", label: "Fachleute" },
      { value: "550+", label: "Kunden" },
      { value: "25", label: "Standorte" },
      { value: "5", label: "Länder" },
      { value: "35+", label: "Jahre Erfahrung" },
    ],
    offerings: [
      { label: "Entwicklung von Elektronik & Software" },
      { label: "Consulting & flexible Personalbereitstellung in Elektronik & Software" },
      { label: "PCB-Design/Layout und EMV-Messungen" },
      { label: "Serienfertigung und Bestückung von PCBAs" },
      { label: "Mechatronik-Lösungen" },
    ],
    sectors: [
      { label: "Elektronikindustrie" },
      { label: "Automobil" },
      { label: "Telekommunikation" },
      { label: "Leistungselektronik" },
      { label: "Pharma" },
      { label: "Medizin" },
      { label: "Internetanwendungen" },
    ],
    domains: [
      { label: "Heimautomatisierung" },
      { label: "Audio-/Videogeräte" },
      { label: "Netzwerke & Telekommunikation" },
      { label: "Gesundheitswesen" },
      { label: "Automobil" },
      { label: "(Luft-)Raumfahrt" },
      { label: "(e)Banking" },
      { label: "Sicherheit" },
      { label: "Verteidigung" },
    ],
    group: [
      { name: "Dekimo", role: "Produktentwicklung & PCB-Bestückung", body: "Entwicklungsteams für Software, Embedded Software, FPGA, Elektronik, PCB-Design und Mechanik, und unser eigenes Produktionswerk in Erpe-Mere.", href: "/services/development" },
      { name: "Dekimo Experts", role: "Consulting vor Ort", body: "Ingenieure auf Zeit- und Materialbasis, in Embedded Software, Elektronik, Data & KI, Cloud und IT-Projektmanagement.", href: "/services/consultancy" },
      { name: "Blue Guide EMC Lab", role: "Test & Zertifizierung", body: "Unser akkreditiertes Labor (BELAC 082-TEST) für EMV-, LVD-, Klima- und mechanische Prüfungen in Erpe-Mere.", href: "/services/test-certification" },
      { name: "Pars Pro Toto", role: "Partner für Produktdesign", body: "Eine multidisziplinäre Agentur für industrielle Produktentwicklung und Innovation in Gent, für Projekte, bei denen Elektronik und Produktdesign aufeinandertreffen.", href: "/services/product-design" },
    ],
    values: [
      { title: "Offene Kultur", body: "Wir ermutigen alle, Ideen und Wissen im ganzen Unternehmen zu teilen." },
      { title: "Faires Handeln", body: "Faire Geschäftspraktiken auf allen Ebenen sind uns sehr wichtig. Unsere Mitarbeitenden sind unser wertvollstes Gut." },
      { title: "Innovation", body: "Wir bauen mit modernster Technologie an einer intelligenteren Zukunft." },
      { title: "Technische Exzellenz", body: "Wir fordern uns heraus, höchste Qualität zu liefern, und bleiben in unserem Fachgebiet auf dem neuesten Stand." },
    ],
    certifications: [
      { label: "ISO 9001:2015", detail: "Zertifiziertes Qualitätsmanagement" },
      { label: "BELAC 082-TEST", detail: "Akkreditiertes EMV-Prüflabor" },
    ],
  },
  nl: {
    metaTitle: "{name}",
    metaDescription:
      "Dekimo is een toonaangevende onafhankelijke leverancier van elektronicadiensten: meer dan 480 professionals op 25 locaties in België, Nederland, Duitsland, Frankrijk en het Verenigd Koninkrijk.",
    eyebrow: "Over Dekimo",
    heading: "Een toonaangevende onafhankelijke leverancier van elektronicadiensten.",
    intro:
      "Klanttevredenheid is onze belangrijkste realisatie. Meer dan 480 professionals staan voor u klaar, met ontwikkelteams in 19 steden, om zo dicht mogelijk bij onze klanten te zijn.",
    offeringsHeading: "Wat we bieden",
    sectorsHeading: "Projecten in heel wat domeinen, bv.",
    visionHeading: "We hebben een visie…",
    visionBody:
      "…van een wereld waarin miljarden slimme, softwaregestuurde elektronische toestellen ons comfort, onze gezondheid, veiligheid en ons welzijn verbeteren. Vandaag spreken we van het “Internet of Things”, maar de visie bestaat al zo lang als wij. Of het nu ambient intelligence, cyber-fysieke systemen of gewoon slimme systemen heet: de visie blijft dezelfde, en we blijven eraan werken om ze waar te maken.\n\nVan embedded software en elektronica, over applicatiesoftware die mensen en machines verbindt, tot veilige oplossingen in de cloud: onze engineers dragen bij aan elke stap. Ze helpen de oplossingen ontwerpen en ontwikkelen, testen ze en bewaken hun kwaliteit.",
    domainsHeading: "In welk domein u ook actief bent",
    groupHeading: "De Dekimo-groep",
    groupIntro: "Eén groep die de volledige levenscyclus van elektronica dekt, van het eerste ontwerp tot serieproductie en service.",
    valuesHeading: "Waar we voor staan",
    locationsHeading: "Waar we zijn",
    locationsIntro: "25 locaties in 19 steden en 5 landen.",
    unitDevelopment: "Productontwikkeling & PCB-assemblage",
    unitConsultancy: "Consultancy on-site",
    unitLab: "Test- & certificeringslab",
    referencesHeading: "Meer dan 550 klanten",
    referencesIntro: "Van start-ups tot wereldmerken. Onder hen:",
    referencesAll: "Alle {references_lower} bekijken",
    referencesPageHeading: "{references}",
    referencesPageIntro: "Van start-ups tot wereldmerken: een selectie van de bedrijven die met Dekimo samenwerken of samenwerkten.",
    referencesSearch: "Zoek een klant",
    referencesCount: "{count} klanten",
    referencesCountOne: "1 klant",
    referencesNone: "Geen klant gevonden voor ‘{query}’.",
    certificationsHeading: "Gecertificeerd",
    valuesLink: "Werken bij Dekimo",
    stats: [
      { value: "480+", label: "Professionals" },
      { value: "550+", label: "Klanten" },
      { value: "25", label: "Locaties" },
      { value: "5", label: "Landen" },
      { value: "35+", label: "Jaar ervaring" },
    ],
    offerings: [
      { label: "Ontwikkeling van elektronica & software" },
      { label: "Consultancy & flexibele inzet in elektronica & software" },
      { label: "PCB-ontwerp/layout en EMC-metingen" },
      { label: "Serieproductie en assemblage van PCBA's" },
      { label: "Mechatronische oplossingen" },
    ],
    sectors: [
      { label: "Elektronica-industrie" },
      { label: "Automotive" },
      { label: "Telecom" },
      { label: "Vermogenselektronica" },
      { label: "Farma" },
      { label: "Medisch" },
      { label: "Internettoepassingen" },
    ],
    domains: [
      { label: "Domotica" },
      { label: "Audio-/videotoestellen" },
      { label: "Netwerken & telecom" },
      { label: "Gezondheidszorg" },
      { label: "Automotive" },
      { label: "Lucht- en ruimtevaart" },
      { label: "(e-)Banking" },
      { label: "Beveiliging" },
      { label: "Defensie" },
    ],
    group: [
      { name: "Dekimo", role: "Productontwikkeling & PCB-assemblage", body: "Ontwikkelteams voor software, embedded software, FPGA, elektronica, PCB-ontwerp en mechanica, en onze eigen productiefabriek in Erpe-Mere.", href: "/services/development" },
      { name: "Dekimo Experts", role: "Consultancy on-site", body: "Engineers op regiebasis, in embedded software, elektronica, data & AI, cloud en IT-projectmanagement.", href: "/services/consultancy" },
      { name: "Blue Guide EMC Lab", role: "Test & certificering", body: "Ons geaccrediteerd lab (BELAC 082-TEST) voor EMC-, LVD-, klimaat- en mechanische testen, in Erpe-Mere.", href: "/services/test-certification" },
      { name: "Pars Pro Toto", role: "Partner in productontwerp", body: "Een multidisciplinair bureau voor industriële productontwikkeling en innovatie in Gent, voor projecten waar elektronica en productontwerp samenkomen.", href: "/services/product-design" },
    ],
    values: [
      { title: "Open cultuur", body: "We moedigen iedereen aan om ideeën en kennis in het hele bedrijf te delen." },
      { title: "Eerlijk zakendoen", body: "Eerlijke bedrijfspraktijken op alle niveaus vinden we heel belangrijk. Onze medewerkers zijn ons waardevolste bezit." },
      { title: "Innovatie", body: "We bouwen aan een slimmere toekomst met de nieuwste technologie." },
      { title: "Technische excellentie", body: "We dagen onszelf uit om de hoogste kwaliteit te leveren en blijven bij in ons vakgebied." },
    ],
    certifications: [
      { label: "ISO 9001:2015", detail: "Gecertificeerd kwaliteitsmanagement" },
      { label: "BELAC 082-TEST", detail: "Geaccrediteerd EMC-testlab" },
    ],
  },
};

const textKeys = Object.keys(aboutDefaults).filter((k) => typeof aboutDefaults[k as keyof AboutContent] === "string") as (keyof AboutText)[];
const listKeys = ["stats", "offerings", "sectors", "domains", "group", "values", "certifications", "references"] as const;

/** Global doc → content; empty texts and empty lists fall back to the English defaults. */
export function aboutWithDefaults(doc: Record<string, unknown> | null | undefined): AboutContent {
  const out = { ...aboutDefaults };
  for (const key of textKeys) {
    const v = doc?.[key];
    if (typeof v === "string" && v.trim()) out[key] = v;
  }
  for (const key of listKeys) {
    const v = doc?.[key];
    if (Array.isArray(v) && v.length) (out as Record<string, unknown>)[key] = v;
  }
  return out;
}

export { textKeys as aboutTextKeys };
