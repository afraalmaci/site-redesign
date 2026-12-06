/**
 * Texts of /quality (certificates). Editable per language in Payload
 * (global "Quality page"); these English defaults fill anything left empty.
 * Source: dekimo.com/iso9001-2015-certificate-dekimo and the certificates themselves.
 */
export const qualityPageDefaults = {
  metaTitle: "Quality and certificates",
  metaDescription:
    "Dekimo is ISO 9001:2015 certified, and its EMC test lab BGEMC Lab is accredited under BELAC 082-TEST. View the certificates.",
  eyebrow: "Quality",
  heading: "Certified quality, accredited testing.",
  intro:
    "Customer satisfaction is our most important achievement. Our management system is ISO 9001:2015 certified, and our EMC test lab is accredited under BELAC 082-TEST.",
  certificatesHeading: "Our certificates",
  issuedBy: "Issued by",
  number: "Certificate number",
  scope: "Scope",
  sites: "Sites",
  since: "Certified since",
  validUntil: "Valid until",
  /** {n}, {total} */
  page: "Page {n} of {total}",
  /** {title} */
  view: "View the certificate: {title}",
  close: "Close",
  previous: "Previous page",
  next: "Next page",
  openFull: "Open full size",
  belacEyebrow: "Accreditation",
  belacHeading: "BELAC 082-TEST",
  belacBody:
    "BGEMC Lab is a full compliant test lab for EMC, LVD, climate and mechanical tests. All measurements are executed conform the standards, and the lab is accredited (BELAC 082-TEST). This allows you to apply the CE mark to your products and issue an EC declaration of conformity.",
  belacLink: "More about Test & Certification",
} as const;

export type QualityPageText = { -readonly [K in keyof typeof qualityPageDefaults]: string };

export function qualityPageWithDefaults(doc: Partial<Record<keyof QualityPageText, string | null | undefined>> | null | undefined) {
  const out = { ...qualityPageDefaults } as QualityPageText;
  for (const key of Object.keys(qualityPageDefaults) as (keyof QualityPageText)[]) {
    const v = doc?.[key];
    if (typeof v === "string" && v.trim()) out[key] = v;
  }
  return out;
}

export const qualityPageTranslations: Record<"fr" | "de" | "nl", QualityPageText> = {
  fr: {
    metaTitle: "Qualité et certificats",
    metaDescription:
      "Dekimo est certifié ISO 9001:2015, et son laboratoire d'essais CEM BGEMC Lab est accrédité BELAC 082-TEST. Consultez les certificats.",
    eyebrow: "Qualité",
    heading: "Une qualité certifiée, des essais accrédités.",
    intro:
      "La satisfaction des clients est notre objectif principal. Notre système de management est certifié ISO 9001:2015, et notre laboratoire d'essais CEM est accrédité BELAC 082-TEST.",
    certificatesHeading: "Nos certificats",
    issuedBy: "Délivré par",
    number: "Numéro de certificat",
    scope: "Domaine",
    sites: "Sites",
    since: "Certifié depuis",
    validUntil: "Valable jusqu'au",
    page: "Page {n} sur {total}",
    view: "Voir le certificat : {title}",
    close: "Fermer",
    previous: "Page précédente",
    next: "Page suivante",
    openFull: "Ouvrir en taille réelle",
    belacEyebrow: "Accréditation",
    belacHeading: "BELAC 082-TEST",
    belacBody:
      "BGEMC Lab est un laboratoire d'essais agréé pour les essais CEM, basse tension (LVD), climatiques et mécaniques. Les mesures sont effectuées conformément aux normes et le laboratoire est accrédité (BELAC 082-TEST). Vous pouvez ainsi apposer le marquage CE sur vos produits et émettre une déclaration de conformité.",
    belacLink: "En savoir plus : Tests & certification",
  },
  de: {
    metaTitle: "Qualität und Zertifikate",
    metaDescription:
      "Dekimo ist nach ISO 9001:2015 zertifiziert, und das EMV-Prüflabor BGEMC Lab ist nach BELAC 082-TEST akkreditiert. Sehen Sie sich die Zertifikate an.",
    eyebrow: "Qualität",
    heading: "Zertifizierte Qualität, akkreditierte Prüfungen.",
    intro:
      "Die Zufriedenheit unserer Kunden ist unser wichtigstes Ziel. Unser Managementsystem ist nach ISO 9001:2015 zertifiziert, und unser EMV-Prüflabor ist nach BELAC 082-TEST akkreditiert.",
    certificatesHeading: "Unsere Zertifikate",
    issuedBy: "Ausgestellt von",
    number: "Zertifikatsnummer",
    scope: "Geltungsbereich",
    sites: "Standorte",
    since: "Zertifiziert seit",
    validUntil: "Gültig bis",
    page: "Seite {n} von {total}",
    view: "Zertifikat ansehen: {title}",
    close: "Schließen",
    previous: "Vorherige Seite",
    next: "Nächste Seite",
    openFull: "In voller Größe öffnen",
    belacEyebrow: "Akkreditierung",
    belacHeading: "BELAC 082-TEST",
    belacBody:
      "BGEMC Lab ist ein vollständig normkonformes Prüflabor für EMV-, Niederspannungs- (LVD), Klima- und mechanische Prüfungen. Alle Messungen werden normgerecht durchgeführt, und das Labor ist akkreditiert (BELAC 082-TEST). So können Sie Ihre Produkte mit dem CE-Zeichen versehen und eine EG-Konformitätserklärung ausstellen.",
    belacLink: "Mehr über Test & Zertifizierung",
  },
  nl: {
    metaTitle: "Kwaliteit en certificaten",
    metaDescription:
      "Dekimo is ISO 9001:2015-gecertificeerd, en het EMC-testlab BGEMC Lab is geaccrediteerd onder BELAC 082-TEST. Bekijk de certificaten.",
    eyebrow: "Kwaliteit",
    heading: "Gecertificeerde kwaliteit, geaccrediteerd testen.",
    intro:
      "Klanttevredenheid is onze belangrijkste verwezenlijking. Ons managementsysteem is ISO 9001:2015-gecertificeerd, en ons EMC-testlab is geaccrediteerd onder BELAC 082-TEST.",
    certificatesHeading: "Onze certificaten",
    issuedBy: "Uitgereikt door",
    number: "Certificaatnummer",
    scope: "Toepassingsgebied",
    sites: "Vestigingen",
    since: "Gecertificeerd sinds",
    validUntil: "Geldig tot",
    page: "Pagina {n} van {total}",
    view: "Bekijk het certificaat: {title}",
    close: "Sluiten",
    previous: "Vorige pagina",
    next: "Volgende pagina",
    openFull: "Openen op ware grootte",
    belacEyebrow: "Accreditatie",
    belacHeading: "BELAC 082-TEST",
    belacBody:
      "BGEMC Lab is een volledig conform testlab voor EMC-, LVD-, klimaat- en mechanische testen. Alle metingen gebeuren volgens de normen, en het lab is geaccrediteerd (BELAC 082-TEST). Zo kunt u de CE-markering op uw producten aanbrengen en een EG-conformiteitsverklaring opstellen.",
    belacLink: "Meer over Test & certificering",
  },
};

type Lang = "en" | "fr" | "de" | "nl";

/** The certificates as shown on dekimo.com (captured 2026-12-06). Pages are in seed-data/quality. */
export const qualityCertificates: {
  title: Record<Lang, string>;
  scope: Record<Lang, string>;
  standard: string;
  issuer: string;
  number: string;
  sites: string;
  since: string;
  validUntil: string;
  pages: { file: string; alt: string }[];
}[] = [
  {
    title: {
      en: "Dekimo, development and production",
      fr: "Dekimo, développement et production",
      de: "Dekimo, Entwicklung und Produktion",
      nl: "Dekimo, ontwikkeling en productie",
    },
    scope: {
      en: "The development of custom-made software and electronics. Mounting, assembling, maintaining and production of electronics.",
      fr: "Le développement de logiciels et d'électronique sur mesure. Montage, assemblage, maintenance et production d'électronique.",
      de: "Die Entwicklung kundenspezifischer Software und Elektronik. Montage, Bestückung, Wartung und Produktion von Elektronik.",
      nl: "De ontwikkeling van software en elektronica op maat. Montage, assemblage, onderhoud en productie van elektronica.",
    },
    standard: "ISO 9001:2015",
    issuer: "Bureau Veritas Certification Belgium",
    number: "BE013635",
    sites: "Gentbrugge (Gent), Goes, Leuven, Louvain-la-Neuve, Turnhout",
    since: "2001-02-06",
    validUntil: "2027-01-05",
    pages: [
      { file: "iso-9001-dekimo-page-1.jpg", alt: "ISO 9001:2015 certificate of Dekimo, issued by Bureau Veritas, page 1" },
      { file: "iso-9001-dekimo-page-2.jpg", alt: "ISO 9001:2015 certificate of Dekimo, appendix with the certified sites, page 2" },
    ],
  },
  {
    title: {
      en: "Dekimo Erpe-Mere, production plant",
      fr: "Dekimo Erpe-Mere, site de production",
      de: "Dekimo Erpe-Mere, Produktionswerk",
      nl: "Dekimo Erpe-Mere, productievestiging",
    },
    scope: {
      en: "Production, assembly and logistics of electronic boards and devices.",
      fr: "Production, assemblage et logistique de cartes et d'appareils électroniques.",
      de: "Produktion, Montage und Logistik von elektronischen Leiterplatten und Geräten.",
      nl: "Productie, assemblage en logistiek van elektronische borden en toestellen.",
    },
    standard: "ISO 9001:2015",
    issuer: "SGS Belgium",
    number: "BE12/223574931",
    sites: "Erpe-Mere",
    since: "2013-01-10",
    validUntil: "2028-01-09",
    pages: [{ file: "iso-9001-erpe-mere.png", alt: "ISO 9001:2015 certificate of Dekimo Erpe-Mere NV, issued by SGS" }],
  },
];
