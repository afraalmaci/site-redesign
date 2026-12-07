/**
 * FR / DE / NL translations of the homepage content, written by Claude
 * (2026-12-05) for the pitch; facts follow dekimo.com as of 2026-12-05. NOT reviewed by native speakers yet:
 * Dekimo should have FR and NL (and DE) copy checked before launch.
 *
 * Applied by the seed (src/payload/seed.ts → applyTranslations).
 * English source lives in src/content/site.ts and src/content/v2|v5/home.ts.
 */
import type { UiLabels } from "@/lib/labels";

type Seg = { text: string; strong?: boolean };
const B = (text: string): Seg => ({ text, strong: true });

export type TranslatedLocale = "fr" | "de" | "nl";

type HomeTr = {
  title: string;
  meta: { title: string; description: string };
  hero: {
    heading: string;
    intro: string;
    primaryCta: string;
    secondaryCta: string;
    scrollHint: string;
    /** In order: design, develop, assemble, test. */
    stages: { title: string; body: string; details?: { label: string; body: string }[] }[];
    closing: { heading: string; body: string; cta: string };
    sceneDescription: string;
  };
  statement: { segments: Seg[]; caption: string; footnote: string };
  services: { heading: string; intro: string };
  cases: { heading: string; cta: string };
};

type ServiceTr = { title: string; summary: string; capabilities: string[] };
type CaseTr = { title: string; sector: string; summary: string; highlights: string[] };

type SiteTr = {
  home: HomeTr;
  /** By service slug. */
  services: Record<string, ServiceTr>;
  /** By case slug. */
  cases: Record<string, CaseTr>;
  /** Image alt texts by file name. */
  media: Record<string, string>;
  /** Menu labels by href. */
  nav: Record<string, string>;
  footer: { tagline: string; cta: string; officesLabel: string; copyright: string; certifications: Record<string, string> };
  labels: UiLabels;
  countries: Record<"Belgium" | "Netherlands" | "Germany" | "France" | "United Kingdom", string>;
  /** Local names for cities that have one (others stay as in English). */
  cities: Record<string, string>;
};

export const translations: Record<TranslatedLocale, SiteTr> = {
  /* =============================== FRANÇAIS =============================== */
  fr: {
    home: {
      title: "Accueil",
      meta: {
        title: "Dekimo — De l'idée à la production en série",
        description: "Dekimo développe, teste, produit et entretient l'électronique et les logiciels de systèmes intelligents.",
      },
      hero: {
        heading: "De l'idée à la production en série.",
        intro: "Dekimo développe, teste, produit et entretient l'électronique et les logiciels de systèmes intelligents.",
        primaryCta: "Parlons de votre projet",
        secondaryCta: "Nos réalisations",
        scrollHint: "Faites défiler pour assembler la carte",
        stages: [
          {
            title: "Design produit",
            body: "Design industriel et innovation produit, avec notre partenaire Pars Pro Toto.",
            details: [
              { label: "Analyse", body: "Une analyse approfondie définit un cahier des charges détaillé qui fait réellement la différence." },
              { label: "Du concept à la production", body: "Croquis, prototypes précoces et estimation des coûts façonnent le concept ; la CAO, les prototypes 3D ou la VR en font un produit fabricable." },
            ],
          },
          {
            title: "Développement",
            body: "Logiciel embarqué, FPGA en VHDL, conception électronique analogique et numérique et routage avancé de circuits imprimés.",
            details: [
              { label: "Embarqué & FPGA", body: "Linux embarqué, applications temps réel MCU et DSP, et conception VHDL sur FPGA Xilinx, Intel (Altera) et Lattice." },
              { label: "Conception de PCB", body: "Plus de 30 ans de conception de PCB, du simple couche au multicouche complexe, aussi sur site chez le client." },
            ],
          },
          {
            title: "Assemblage de PCB",
            body: "Prototypes et séries de 100 à 100 000 unités, produits localement pour la qualité et la flexibilité.",
            details: [
              { label: "Tout en interne", body: "De l'achat des composants et du placement CMS jusqu'aux tests, à l'assemblage, à l'emballage et à la logistique." },
              { label: "Prototypes en 5 jours", body: "Assemblage de prototypes en 5 jours ouvrables, avec un retour DFM pendant la présérie." },
            ],
          },
          {
            title: "Tests & certification",
            body: "Essais CEM, basse tension (LVD), climatiques et mécaniques dans notre laboratoire accrédité BGEMC Lab (BELAC 082-TEST).",
            details: [
              { label: "Mesures de pré-conformité", body: "Scans rapides ou mesures d'ingénierie pendant le développement, ou pour vérifier l'effet d'une optimisation." },
              { label: "Debug corner", body: "Si vos produits rencontrent des problèmes, nos spécialistes vous aident à les identifier et à les résoudre." },
            ],
          },
        ],
        closing: {
          heading: "480+ professionnels.\n25 sites.",
          body: "Dans nos propres bureaux ou sur site, au sein de votre équipe. En Belgique, aux Pays-Bas, en Allemagne, en France et au Royaume-Uni.",
          cta: "Trouvez l'équipe la plus proche",
        },
        sceneDescription:
          "Illustration 3D animée : au fil du défilement, une carte électronique est conçue, routée, assemblée et testée. La caméra plonge ensuite dans la puce principale, qui se transforme en carte des sites de Dekimo.",
      },
      statement: {
        segments: [
          B("Dekimo est un fournisseur indépendant de premier plan de services électroniques. "),
          { text: "Nos " },
          B("480+ professionnels"),
          { text: " développent, testent, fabriquent et entretiennent l'électronique et les logiciels depuis " },
          B("25 sites"),
          { text: " en Belgique, aux Pays-Bas, en Allemagne, en France et au Royaume-Uni, au plus près de " },
          B("550+ clients"),
          { text: " dans l'industrie électronique, l'automobile, les télécoms, l'électronique de puissance, la pharma, le médical et les applications internet." },
        ],
        caption: "Atelier de production. Prototypes et séries de 100 à 100 000 unités, produits localement.",
        footnote:
          "Certifié ISO 9001:2015. Notre laboratoire d'essais CEM est accrédité BELAC 082-TEST. La satisfaction de nos clients est notre plus belle réussite.",
      },
      services: {
        heading: "Nos services",
        intro:
          "Du premier design au contrat de maintenance, ou seulement pour la phase où vous avez besoin de nous. Dekimo a de l'expérience et des clients dans l'électronique, l'industrie, l'automobile, les télécoms, l'électronique de puissance, la pharma, le médical et les applications internet.",
      },
      cases: { heading: "Réalisations récentes", cta: "Toutes les réalisations" },
    },
    services: {
      "product-design": {
        title: "Design produit",
        summary:
          "Nous avons récemment noué un partenariat avec Pars Pro Toto, une agence pluridisciplinaire de design industriel et d'innovation.",
        capabilities: ["Conseil stratégique", "Développement de concepts", "Ingénierie", "Analyse", "Production"],
      },
      development: {
        title: "Développement",
        summary:
          "Nous développons des applications pour plateformes PC, des logiciels embarqués, des microcontrôleurs et PIC, des applications FPGA en VHDL, de la conception électronique (numérique et analogique), du routage avancé de circuits imprimés et de la mécatronique.",
        capabilities: [
          "Développement logiciel",
          "Conception et prototypage de cartes PCB",
          "Développement de logiciels embarqués",
          "Développement de code FPGA & CPLD",
          "Ingénierie mécanique",
          "Conception électronique",
          "Conception de PCB sur site",
        ],
      },
      consultancy: {
        title: "Consultance",
        summary:
          "Nous mettons à disposition des consultants en régie, spécialisés dans l'ingénierie high-tech et l'amélioration des processus pour les systèmes intelligents (embarqués).",
        capabilities: [
          "Conception électronique",
          "Gestion de projets IT",
          "Firmware & logiciel embarqué",
          "Layout de PCB",
          "Ingénierie mécanique",
          "Expertise Data & IA",
          "Logiciel applicatif",
          "Support processus & qualité",
          "Expertise Cloud & Ops",
        ],
      },
      "test-certification": {
        title: "Tests & certification",
        summary:
          "BGEMC Lab est un laboratoire d'essais entièrement conforme pour les essais CEM, basse tension (LVD), climatiques et mécaniques. Toutes les mesures sont réalisées conformément aux normes. Notre laboratoire est accrédité (BELAC 082-TEST).",
        capabilities: ["Essais de conformité complets", "Mesures de pré-conformité", "Debug corner", "Conseil et accompagnement"],
      },
      "pcb-assembly": {
        title: "Assemblage de PCB",
        summary:
          "Notre site de production assemble aussi bien des prototypes que des séries de 100 à 100 000 unités. Dekimo privilégie la production locale pour garantir une qualité et une flexibilité optimales.",
        capabilities: [
          "Fabrication électronique",
          "Conception pour la fabrication (DFM)",
          "Commande en ligne de prototypes via Protoweb",
        ],
      },
      "service-maintenance": {
        title: "Service & maintenance",
        summary:
          "Nous proposons des contrats de maintenance préventive et corrective, ainsi qu'un service de réparation pour l'électronique (nos propres développements comme l'électronique de tiers).",
        capabilities: ["Contrats de maintenance", "Réparation électronique", "Suivi de navires"],
      },
    },
    cases: {
      enovates: {
        title: "Un chargeur V2G bidirectionnel et compact, conçu et fabriqué selon les normes",
        sector: "E-mobilité",
        summary:
          "eNovates souhaitait commercialiser un chargeur vehicle-to-grid léger et compact. Dekimo a conçu la borne de recharge V2G conformément aux différentes normes, a renforcé leur équipe sur le logiciel et produit les chargeurs dans sa propre usine d'assemblage.",
        highlights: ["Boîtier IP54", "Résistance aux chocs IK10", "Produit en interne"],
      },
      "lambda-x": {
        title: "Automatisation des builds et des tests pour le logiciel CLE MENTOR de Lambda-X",
        sector: "Optique & médical",
        summary:
          "Les Dekimo Experts ont développé et maintenu un serveur de compilation qui automatise le déploiement, les tests et la mesure de la qualité du code, permettant à Lambda-X de finaliser son nouveau logiciel CLE MENTOR plus rapidement et plus efficacement que d'habitude.",
        highlights: ["Automatisation des builds", "Méthodologie améliorée", "Qualité produit accrue"],
      },
      dalemans: {
        title: "Transformer une centrale de détection de gaz en produit IoT connecté",
        sector: "Sécurité industrielle",
        summary:
          "Les Dekimo Experts ont implémenté le logiciel embarqué de la nouvelle centrale de Dalemans, modernisé les méthodes de développement et créé des modules réutilisables. Le projet a été bouclé plus rapidement que d'habitude.",
        highlights: ["Logiciel embarqué", "Modules réutilisables", "Délai raccourci"],
      },
      lopos: {
        title: "Production prioritaire d'un wearable de distanciation sociale",
        sector: "Wearables",
        summary:
          "Lopos, une spin-off de l'imec et de l'UGent, a créé un capteur qui émet une alarme et vibre lorsque deux appareils se trouvent à moins d'un mètre et demi l'un de l'autre. Dekimo a donné la priorité à sa production pour répondre à la demande.",
        highlights: ["Spin-off de l'imec et de l'UGent", "Alarme à 1,5 m", "Aucune donnée privée stockée"],
      },
    },
    media: {
      "hero-board.jpg": "Gros plan d'une carte électronique avec un dissipateur thermique",
      "plant-floor.jpg": "Rayonnages d'électronique assemblée dans l'atelier de production de Dekimo",
      "boards-rack.jpg": "Cartes électroniques assemblées alignées après la production",
      "emc-chamber.jpg": "Antenne dans la chambre anéchoïque du laboratoire d'essais CEM",
      "technician-rack.jpg": "Un technicien de Dekimo câble un rack 19 pouces",
      "case-enovates.jpg": "Le chargeur V2G d'eNovates, conçu par Dekimo, avec et sans sa porte",
      "case-lambda-x.jpg": "Instruments de contrôle de lentilles NIMOevo de Lambda-X",
      "case-dalemans.jpg": "Centrale de détection de gaz et capteur Dalemans",
      "hero-board-scan.jpg": "Scan en gros plan d'une carte de circuit imprimé",
      "case-mealhero.jpg": "Barquettes de repas Mealhero à côté des bacs du cuiseur vapeur",
      "case-jabbla-vibe.jpg": "Vue éclatée de l'ordinateur de communication Jabbla Vibe",
    },
    nav: { "/services": "Services", "/cases": "Réalisations", "/news": "Actualités", "/careers": "Carrières", "/about": "À propos", "/references": "Références", "/contact": "Contact" },
    footer: {
      tagline: "Ensemble, nous construisons l'avenir.",
      cta: "Prenons contact",
      officesLabel: "Nos sites",
      copyright: "© {year} Dekimo. Tous droits réservés.",
      certifications: { "ISO 9001:2015": "Management de la qualité certifié", "BELAC 082-TEST": "Laboratoire d'essais CEM accrédité" },
    },
    labels: {
      skipToContent: "Aller au contenu",
      home: "Accueil Dekimo",
      mainMenu: "Menu principal",
      footerMenu: "Pied de page",
      openMenu: "Ouvrir le menu",
      closeMenu: "Fermer le menu",
      language: "Langue",
      moreAbout: "En savoir plus : {title}",
      stepCounter: "{n} sur {total}",
      viewCase: "Voir la réalisation",
      notFoundTitle: "Page introuvable",
      notFoundEyebrow: "Erreur 404",
      notFoundHeading: "Nous ne trouvons pas cette page.",
      notFoundBody: "La page a peut-être été déplacée, ou l'adresse contient une faute de frappe.",
      backHome: "Retour à l'accueil",
      orGoTo: "Ou allez directement à",
      errorTitle: "Une erreur est survenue",
      errorEyebrow: "Erreur",
      errorHeading: "Une erreur est survenue de notre côté.",
      errorBody: "Veuillez réessayer dans un instant. Si le problème persiste, écrivez-nous à {email}.",
      tryAgain: "Réessayer",
    },
    countries: { Belgium: "Belgique", Netherlands: "Pays-Bas", Germany: "Allemagne", France: "France", "United Kingdom": "Royaume-Uni" },
    cities: { Gent: "Gand", Leuven: "Louvain", Aachen: "Aix-la-Chapelle" },
  },

  /* =============================== DEUTSCH =============================== */
  de: {
    home: {
      title: "Startseite",
      meta: {
        title: "Dekimo — Von der Idee bis zur Serienproduktion",
        description: "Dekimo entwickelt, testet, produziert und wartet Elektronik und Software für intelligente Systeme.",
      },
      hero: {
        heading: "Von der Idee bis zur Serienproduktion.",
        intro: "Dekimo entwickelt, testet, produziert und wartet Elektronik und Software für intelligente Systeme.",
        primaryCta: "Projekt besprechen",
        secondaryCta: "Unsere Projekte",
        scrollHint: "Scrollen Sie, um die Platine zu bauen",
        stages: [
          {
            title: "Produktdesign",
            body: "Industrielles Produktdesign und Innovation, gemeinsam mit unserem Partner Pars Pro Toto.",
            details: [
              { label: "Analyse", body: "Eine gründliche Analyse definiert ein detailliertes Anforderungspaket, das einen echten Unterschied macht." },
              { label: "Vom Konzept zur Produktion", body: "Skizzen, frühe Prototypen und Preisbewertungen formen das Konzept; CAD, 3D-Prototypen oder VR machen daraus ein herstellbares Produkt." },
            ],
          },
          {
            title: "Entwicklung",
            body: "Embedded Software, FPGA in VHDL, analoges und digitales Elektronikdesign sowie anspruchsvolles Leiterplatten-Routing.",
            details: [
              { label: "Embedded & FPGA", body: "Embedded Linux, Echtzeit-Anwendungen für MCU und DSP sowie VHDL-Design auf FPGAs von Xilinx, Intel (Altera) und Lattice." },
              { label: "PCB-Design", body: "Über 30 Jahre PCB-Design, von einseitigen Leiterplatten bis zu komplexen Multilayer-Designs, auch vor Ort beim Kunden." },
            ],
          },
          {
            title: "Leiterplattenbestückung",
            body: "Prototypen und Serien von 100 bis 100.000 Stück, lokal gefertigt für Qualität und Flexibilität.",
            details: [
              { label: "Alles im Haus", body: "Von der Bauteilbeschaffung und SMD-Bestückung bis zu Prüfung, Montage, Verpackung und Logistik." },
              { label: "Prototypen in 5 Tagen", body: "Prototypenbestückung innerhalb von 5 Arbeitstagen, mit DFM-Feedback während der Pilotserie." },
            ],
          },
          {
            title: "Test & Zertifizierung",
            body: "EMV-, Niederspannungs- (LVD), Klima- und mechanische Prüfungen in unserem akkreditierten BGEMC Lab (BELAC 082-TEST).",
            details: [
              { label: "Pre-Compliance-Messungen", body: "Schnelle Scans oder Engineering-Messungen während der Entwicklung oder um die Wirkung von Optimierungen zu prüfen." },
              { label: "Debug-Corner", body: "Wenn Produkte Probleme haben, helfen Ihnen unsere Spezialisten, sie zu finden und zu lösen." },
            ],
          },
        ],
        closing: {
          heading: "480+ Fachkräfte.\n25 Standorte.",
          body: "In unseren eigenen Büros oder vor Ort in Ihrem Team. In Belgien, den Niederlanden, Deutschland, Frankreich und dem Vereinigten Königreich.",
          cta: "Team in Ihrer Nähe finden",
        },
        sceneDescription:
          "Animierte 3D-Illustration: Beim Scrollen wird eine Leiterplatte entworfen, geroutet, bestückt und getestet. Dann fährt die Kamera in den Hauptchip, der sich in eine Karte der Dekimo-Standorte verwandelt.",
      },
      statement: {
        segments: [
          B("Dekimo ist ein führender unabhängiger Anbieter von Elektronikdienstleistungen. "),
          { text: "Unsere " },
          B("480+ Fachkräfte"),
          { text: " entwickeln, testen, bauen und warten Elektronik und Software an " },
          B("25 Standorten"),
          { text: " in Belgien, den Niederlanden, Deutschland, Frankreich und dem Vereinigten Königreich, nah an " },
          B("550+ Kunden"),
          { text: " aus Elektronikindustrie, Automobilbau, Telekommunikation, Leistungselektronik, Pharma, Medizintechnik und Internetanwendungen." },
        ],
        caption: "Produktionshalle. Prototypen und Serien von 100 bis 100.000 Stück, lokal gefertigt.",
        footnote:
          "Zertifiziert nach ISO 9001:2015. Unser EMV-Prüflabor ist unter BELAC 082-TEST akkreditiert. Die Zufriedenheit unserer Kunden ist unser wichtigster Erfolg.",
      },
      services: {
        heading: "Was wir tun",
        intro:
          "Vom ersten Entwurf bis zum Wartungsvertrag – oder nur für die eine Phase, in der Sie uns brauchen. Dekimo hat Erfahrung und Kunden in Elektronik, Industrie, Automobilbau, Telekommunikation, Leistungselektronik, Pharma, Medizintechnik und Internetanwendungen.",
      },
      cases: { heading: "Aktuelle Projekte", cta: "Alle Projekte" },
    },
    services: {
      "product-design": {
        title: "Produktdesign",
        summary:
          "Wir arbeiten seit Kurzem mit Pars Pro Toto zusammen, einer multidisziplinären Agentur für industrielles Produktdesign und Innovation.",
        capabilities: ["Strategische Beratung", "Konzeptentwicklung", "Engineering", "Analyse", "Produktion"],
      },
      development: {
        title: "Entwicklung",
        summary:
          "Wir entwickeln Anwendungen für PC-Plattformen, Embedded Software, Mikrocontroller und PICs, FPGA-Anwendungen in VHDL, Elektronikdesign (digital und analog), anspruchsvolles Leiterplatten-Routing und Mechatronik.",
        capabilities: [
          "Softwareentwicklung",
          "Leiterplattendesign und Prototyping",
          "Embedded-Software-Entwicklung",
          "FPGA- & CPLD-Codeentwicklung",
          "Maschinenbau",
          "Elektronikdesign",
          "PCB-Design vor Ort",
        ],
      },
      consultancy: {
        title: "Consulting",
        summary:
          "Wir stellen Consultants auf Time-and-Material-Basis bereit, breit spezialisiert auf High-Tech-Engineering und Prozessverbesserung für intelligente (Embedded-)Systeme.",
        capabilities: [
          "Elektronikdesign",
          "IT-Projektmanagement",
          "Firmware & Embedded Software",
          "PCB-Layout",
          "Maschinenbau",
          "Data- & KI-Expertise",
          "Anwendungssoftware",
          "Prozess- & Qualitätsunterstützung",
          "Cloud- & Ops-Expertise",
        ],
      },
      "test-certification": {
        title: "Test & Zertifizierung",
        summary:
          "Das BGEMC Lab ist ein vollständig normkonformes Prüflabor für EMV-, Niederspannungs- (LVD), Klima- und mechanische Prüfungen. Alle Messungen werden normgerecht durchgeführt. Unser Labor ist akkreditiert (BELAC 082-TEST).",
        capabilities: ["Vollständige Konformitätsprüfung", "Pre-Compliance-Messungen", "Debug-Corner", "Beratung und Unterstützung"],
      },
      "pcb-assembly": {
        title: "Leiterplattenbestückung",
        summary:
          "Unser Produktionswerk bestückt sowohl Prototypen als auch Serien von 100 bis 100.000 Stück. Dekimo setzt auf lokale Fertigung, um optimale Qualität und Flexibilität zu gewährleisten.",
        capabilities: ["Elektronikfertigung", "Design for Manufacturing", "Online-Prototypenbestellung über Protoweb"],
      },
      "service-maintenance": {
        title: "Service & Wartung",
        summary:
          "Wir bieten Verträge für vorbeugende und korrektive Wartung sowie einen Reparaturservice für Elektronik – für eigene Entwicklungen ebenso wie für Fremdelektronik.",
        capabilities: ["Wartungsverträge", "Elektronikreparatur", "Schiffsortung"],
      },
    },
    cases: {
      enovates: {
        title: "Ein kompaktes, bidirektionales V2G-Ladegerät, normgerecht entwickelt und gebaut",
        sector: "E-Mobilität",
        summary:
          "eNovates wollte ein leichtes und kompaktes Vehicle-to-Grid-Ladegerät auf den Markt bringen. Dekimo hat die V2G-Ladestation normkonform entwickelt, das Team bei der Software unterstützt und fertigt die Ladegeräte im eigenen Montagewerk.",
        highlights: ["IP54-Gehäuse", "Stoßfestigkeit IK10", "Eigene Fertigung"],
      },
      "lambda-x": {
        title: "Automatisierte Builds und Tests für die CLE-MENTOR-Software von Lambda-X",
        sector: "Optik & Medizin",
        summary:
          "Dekimo Experts haben einen Build-Server entwickelt und betreut, der Deployment, Tests und Codequalitätsmessung automatisiert. So konnte Lambda-X seine erneuerte CLE-MENTOR-Software schneller und effizienter als üblich fertigstellen.",
        highlights: ["Build-Automatisierung", "Verbesserte Methodik", "Höhere Produktqualität"],
      },
      dalemans: {
        title: "Eine Gaswarnzentrale wird zum vernetzten IoT-Produkt",
        sector: "Industrielle Sicherheit",
        summary:
          "Dekimo Experts haben die Embedded Software für die neue Steuereinheit von Dalemans implementiert, die Entwicklungsmethoden modernisiert und wiederverwendbare Module gebaut. Das Projekt wurde schneller als üblich abgeschlossen.",
        highlights: ["Embedded Software", "Wiederverwendbare Module", "Kürzere Durchlaufzeit"],
      },
      lopos: {
        title: "Priorisierte Produktion eines Wearables für Social Distancing",
        sector: "Wearables",
        summary:
          "Lopos, ein Spin-off von imec und UGent, hat einen Sensor entwickelt, der Alarm schlägt und vibriert, sobald sich zwei Geräte auf weniger als anderthalb Meter nähern. Dekimo hat die Produktion priorisiert, um die Nachfrage zu decken.",
        highlights: ["Spin-off von imec & UGent", "Alarm bei 1,5 m Abstand", "Keine privaten Daten gespeichert"],
      },
    },
    media: {
      "hero-board.jpg": "Nahaufnahme einer Leiterplatte mit Kühlkörper",
      "plant-floor.jpg": "Regale mit bestückter Elektronik in der Produktionshalle von Dekimo",
      "boards-rack.jpg": "Bestückte Leiterplatten nach der Produktion aufgereiht",
      "emc-chamber.jpg": "Antenne in der Absorberkammer des EMV-Prüflabors",
      "technician-rack.jpg": "Ein Dekimo-Techniker verkabelt ein 19-Zoll-Racksystem",
      "case-enovates.jpg": "Das von Dekimo entwickelte V2G-Ladegerät von eNovates, mit und ohne Tür",
      "case-lambda-x.jpg": "NIMOevo-Linsenprüfgeräte von Lambda-X",
      "case-dalemans.jpg": "Gaswarnzentrale und Sensor von Dalemans",
      "hero-board-scan.jpg": "Nahaufnahme-Scan einer Leiterplatte",
      "case-mealhero.jpg": "Mealhero-Mahlzeitboxen neben den Schalen des Dampfgarers",
      "case-jabbla-vibe.jpg": "Explosionsansicht des Sprachcomputers Jabbla Vibe",
    },
    nav: { "/services": "Leistungen", "/cases": "Projekte", "/news": "News", "/careers": "Karriere", "/about": "Über uns", "/references": "Referenzen", "/contact": "Kontakt" },
    footer: {
      tagline: "Gemeinsam bauen wir die Zukunft.",
      cta: "Kontakt aufnehmen",
      officesLabel: "Standorte",
      copyright: "© {year} Dekimo. Alle Rechte vorbehalten.",
      certifications: { "ISO 9001:2015": "Zertifiziertes Qualitätsmanagement", "BELAC 082-TEST": "Akkreditiertes EMV-Prüflabor" },
    },
    labels: {
      skipToContent: "Zum Inhalt springen",
      home: "Dekimo Startseite",
      mainMenu: "Hauptmenü",
      footerMenu: "Fußzeile",
      openMenu: "Menü öffnen",
      closeMenu: "Menü schließen",
      language: "Sprache",
      moreAbout: "Mehr über {title}",
      stepCounter: "{n} von {total}",
      viewCase: "Projekt ansehen",
      notFoundTitle: "Seite nicht gefunden",
      notFoundEyebrow: "Fehler 404",
      notFoundHeading: "Diese Seite finden wir nicht.",
      notFoundBody: "Die Seite wurde vielleicht verschoben, oder die Adresse enthält einen Tippfehler.",
      backHome: "Zur Startseite",
      orGoTo: "Oder direkt zu",
      errorTitle: "Etwas ist schiefgelaufen",
      errorEyebrow: "Fehler",
      errorHeading: "Bei uns ist etwas schiefgelaufen.",
      errorBody: "Bitte versuchen Sie es gleich noch einmal. Wenn der Fehler bleibt, schreiben Sie uns an {email}.",
      tryAgain: "Erneut versuchen",
    },
    countries: { Belgium: "Belgien", Netherlands: "Niederlande", Germany: "Deutschland", France: "Frankreich", "United Kingdom": "Vereinigtes Königreich" },
    cities: { Cologne: "Köln" },
  },

  /* ============================== NEDERLANDS ============================== */
  nl: {
    home: {
      title: "Home",
      meta: {
        title: "Dekimo — Van idee tot serieproductie",
        description: "Dekimo ontwikkelt, test, produceert en onderhoudt elektronica en software voor slimme systemen.",
      },
      hero: {
        heading: "Van idee tot serieproductie.",
        intro: "Dekimo ontwikkelt, test, produceert en onderhoudt elektronica en software voor slimme systemen.",
        primaryCta: "Bespreek uw project",
        secondaryCta: "Bekijk ons werk",
        scrollHint: "Scroll om de printplaat te bouwen",
        stages: [
          {
            title: "Productontwerp",
            body: "Industrieel productontwerp en innovatie, samen met onze partner Pars Pro Toto.",
            details: [
              { label: "Analyse", body: "Een grondige analyse levert een gedetailleerd pakket van eisen op dat echt het verschil maakt." },
              { label: "Van concept tot productie", body: "Schetsen, vroege prototypes en kostenramingen vormen het concept; CAD, 3D-prototypes of VR maken er een maakbaar product van." },
            ],
          },
          {
            title: "Ontwikkeling",
            body: "Embedded software, FPGA in VHDL, analoog en digitaal elektronisch ontwerp en geavanceerde PCB-routing.",
            details: [
              { label: "Embedded & FPGA", body: "Embedded Linux, realtime MCU- en DSP-toepassingen en VHDL-ontwerp op FPGA's van Xilinx, Intel (Altera) en Lattice." },
              { label: "PCB-ontwerp", body: "Meer dan 30 jaar PCB-ontwerp, van enkelzijdige printplaten tot complexe meerlaagse ontwerpen, ook bij de klant ter plaatse." },
            ],
          },
          {
            title: "PCB-assemblage",
            body: "Prototypes en series van 100 tot 100.000 stuks, lokaal geproduceerd voor kwaliteit en flexibiliteit.",
            details: [
              { label: "Alles in huis", body: "Van componentenaankoop en SMD-plaatsing tot testen, assemblage, verpakking en logistiek." },
              { label: "Prototypes in 5 dagen", body: "Assemblage van prototypes binnen 5 werkdagen, met DFM-feedback tijdens de pilotrun." },
            ],
          },
          {
            title: "Test & certificering",
            body: "EMC-, LVD-, klimaat- en mechanische testen in ons geaccrediteerde BGEMC Lab (BELAC 082-TEST).",
            details: [
              { label: "Pre-compliance metingen", body: "Snelle scans of engineeringmetingen tijdens de ontwikkeling, of om het effect van optimalisaties te controleren." },
              { label: "Debug corner", body: "Als producten problemen vertonen, helpen onze specialisten ze te vinden en op te lossen." },
            ],
          },
        ],
        closing: {
          heading: "480+ professionals.\n25 locaties.",
          body: "In onze eigen kantoren of on-site in uw team. In België, Nederland, Duitsland, Frankrijk en het Verenigd Koninkrijk.",
          cta: "Vind het team bij u in de buurt",
        },
        sceneDescription:
          "Geanimeerde 3D-illustratie: terwijl u scrolt, wordt een printplaat ontworpen, gerouteerd, geassembleerd en getest. Daarna beweegt de camera de hoofdchip in, die verandert in een kaart van de Dekimo-locaties.",
      },
      statement: {
        segments: [
          B("Dekimo is een toonaangevende onafhankelijke leverancier van elektronische diensten. "),
          { text: "Onze " },
          B("480+ professionals"),
          { text: " ontwikkelen, testen, bouwen en onderhouden elektronica en software vanuit " },
          B("25 locaties"),
          { text: " in België, Nederland, Duitsland, Frankrijk en het Verenigd Koninkrijk, dicht bij " },
          B("550+ klanten"),
          { text: " in de elektronica-industrie, automotive, telecom, vermogenselektronica, farma, medische technologie en internettoepassingen." },
        ],
        caption: "Productievloer. Prototypes en series van 100 tot 100.000 stuks, lokaal geproduceerd.",
        footnote:
          "ISO 9001:2015-gecertificeerd. Ons EMC-testlab is geaccrediteerd onder BELAC 082-TEST. Klanttevredenheid is onze belangrijkste prestatie.",
      },
      services: {
        heading: "Wat we doen",
        intro:
          "Van het eerste ontwerp tot het onderhoudscontract, of alleen die ene fase waarin u ons nodig hebt. Dekimo heeft ervaring en klanten in elektronica, industrie, automotive, telecom, vermogenselektronica, farma, medische technologie en internettoepassingen.",
      },
      cases: { heading: "Recent werk", cta: "Alle cases" },
    },
    services: {
      "product-design": {
        title: "Productontwerp",
        summary: "We werken sinds kort samen met Pars Pro Toto, een multidisciplinair bureau voor industrieel productontwerp en innovatie.",
        capabilities: ["Strategisch advies", "Conceptontwikkeling", "Engineering", "Analyse", "Productie"],
      },
      development: {
        title: "Ontwikkeling",
        summary:
          "We ontwikkelen toepassingen voor pc-platformen, embedded software, microcontrollers en PIC's, FPGA-toepassingen in VHDL, elektronisch ontwerp (digitaal en analoog), geavanceerde PCB-routing en mechatronica.",
        capabilities: [
          "Softwareontwikkeling",
          "PCB-ontwerp en prototyping",
          "Ontwikkeling van embedded software",
          "FPGA- & CPLD-codeontwikkeling",
          "Werktuigbouwkunde",
          "Elektronisch ontwerp",
          "PCB-ontwerp on-site",
        ],
      },
      consultancy: {
        title: "Consultancy",
        summary:
          "We leveren consultants op regiebasis, breed gespecialiseerd in hightech engineering en procesverbetering voor slimme (embedded) systemen.",
        capabilities: [
          "Elektronica-ontwerp",
          "IT-projectmanagement",
          "Firmware & embedded software",
          "PCB-layout",
          "Werktuigbouwkunde",
          "Data- & AI-expertise",
          "Applicatiesoftware",
          "Proces- & kwaliteitsondersteuning",
          "Cloud- & Ops-expertise",
        ],
      },
      "test-certification": {
        title: "Test & certificering",
        summary:
          "BGEMC Lab is een volledig conform testlab voor EMC-, LVD-, klimaat- en mechanische testen. Alle metingen worden uitgevoerd volgens de normen. Ons lab is geaccrediteerd (BELAC 082-TEST).",
        capabilities: ["Volledige conformiteitstesten", "Pre-compliance-metingen", "Debug corner", "Advies en ondersteuning"],
      },
      "pcb-assembly": {
        title: "PCB-assemblage",
        summary:
          "Onze productie-afdeling assembleert zowel prototypes als series van 100 tot 100.000 stuks. Dekimo kiest bewust voor lokale productie om optimale kwaliteit en flexibiliteit te garanderen.",
        capabilities: ["Elektronicaproductie", "Design for manufacturing", "Online prototypes bestellen via Protoweb"],
      },
      "service-maintenance": {
        title: "Service & onderhoud",
        summary:
          "We bieden contracten voor preventief en correctief onderhoud, en een herstellingsdienst voor elektronica (zowel eigen ontwikkelingen als elektronica van derden).",
        capabilities: ["Onderhoudscontracten", "Herstelling van elektronica", "Scheepstracking"],
      },
    },
    cases: {
      enovates: {
        title: "Een compacte, bidirectionele V2G-lader, ontworpen en gebouwd volgens de normen",
        sector: "E-mobility",
        summary:
          "eNovates wilde een lichte en compacte vehicle-to-grid-lader op de markt brengen. Dekimo ontwierp het V2G-laadstation volgens de verschillende normen, versterkte hun team op het vlak van software en produceert de laders in de eigen assemblagefabriek.",
        highlights: ["IP54-behuizing", "IK10-slagvast", "In eigen huis geproduceerd"],
      },
      "lambda-x": {
        title: "Geautomatiseerde builds en tests voor de CLE MENTOR-software van Lambda-X",
        sector: "Optiek & medisch",
        summary:
          "Dekimo Experts ontwikkelden en onderhielden een compilatieserver die deployment, testen en het meten van codekwaliteit automatiseert. Zo kon Lambda-X zijn vernieuwde CLE MENTOR-software sneller en efficiënter dan gewoonlijk afwerken.",
        highlights: ["Build-automatisering", "Verbeterde methodologie", "Hogere productkwaliteit"],
      },
      dalemans: {
        title: "Een gasdetectiecentrale omvormen tot een verbonden IoT-product",
        sector: "Industriële veiligheid",
        summary:
          "Dekimo Experts implementeerden de embedded software voor de nieuwe centrale van Dalemans, moderniseerden de ontwikkelmethodes en bouwden herbruikbare modules. Het project werd sneller dan gewoonlijk afgerond.",
        highlights: ["Embedded software", "Herbruikbare modules", "Kortere doorlooptijd"],
      },
      lopos: {
        title: "Voorrang voor de productie van een social-distancing-wearable",
        sector: "Wearables",
        summary:
          "Lopos, een spin-off van imec en UGent, ontwikkelde een sensor die alarm slaat en trilt wanneer twee toestellen binnen anderhalve meter van elkaar komen. Dekimo gaf de productie voorrang om aan de vraag te voldoen.",
        highlights: ["Spin-off van imec & UGent", "Alarm op 1,5 m", "Geen privégegevens opgeslagen"],
      },
    },
    media: {
      "hero-board.jpg": "Close-up van een printplaat met een koellichaam",
      "plant-floor.jpg": "Rekken met geassembleerde elektronica op de productievloer van Dekimo",
      "boards-rack.jpg": "Geassembleerde printplaten op een rij na de productie",
      "emc-chamber.jpg": "Antenne in de echovrije kamer van het EMC-testlab",
      "technician-rack.jpg": "Een technicus van Dekimo bekabelt een 19-inch racksysteem",
      "case-enovates.jpg": "De V2G-lader van eNovates, ontworpen door Dekimo, met en zonder deur",
      "case-lambda-x.jpg": "NIMOevo-lensinspectie-instrumenten van Lambda-X",
      "case-dalemans.jpg": "Gasdetectiecentrale en sensor van Dalemans",
      "hero-board-scan.jpg": "Close-up scan van een printplaat",
      "case-mealhero.jpg": "Maaltijdboxen van Mealhero naast de bakken van de stomer",
      "case-jabbla-vibe.jpg": "Opengewerkte weergave van de Jabbla Vibe-spraakcomputer",
    },
    nav: { "/services": "Diensten", "/cases": "Cases", "/news": "Nieuws", "/careers": "Werken bij", "/about": "Over ons", "/references": "Referenties", "/contact": "Contact" },
    footer: {
      tagline: "Samen bouwen we aan de toekomst.",
      cta: "Neem contact op",
      officesLabel: "Vestigingen",
      copyright: "© {year} Dekimo. Alle rechten voorbehouden.",
      certifications: { "ISO 9001:2015": "Gecertificeerd kwaliteitsmanagement", "BELAC 082-TEST": "Geaccrediteerd EMC-testlab" },
    },
    labels: {
      skipToContent: "Naar de inhoud",
      home: "Dekimo home",
      mainMenu: "Hoofdmenu",
      footerMenu: "Voettekst",
      openMenu: "Menu openen",
      closeMenu: "Menu sluiten",
      language: "Taal",
      moreAbout: "Meer over {title}",
      stepCounter: "{n} van {total}",
      viewCase: "Bekijk de case",
      notFoundTitle: "Pagina niet gevonden",
      notFoundEyebrow: "Fout 404",
      notFoundHeading: "We vinden deze pagina niet.",
      notFoundBody: "De pagina is misschien verplaatst, of het adres bevat een tikfout.",
      backHome: "Terug naar de homepage",
      orGoTo: "Of ga meteen naar",
      errorTitle: "Er ging iets mis",
      errorEyebrow: "Fout",
      errorHeading: "Er ging bij ons iets mis.",
      errorBody: "Probeer het zo meteen opnieuw. Blijft het gebeuren, mail ons dan op {email}.",
      tryAgain: "Opnieuw proberen",
    },
    countries: { Belgium: "België", Netherlands: "Nederland", Germany: "Duitsland", France: "Frankrijk", "United Kingdom": "Verenigd Koninkrijk" },
    cities: { Cologne: "Keulen", Aachen: "Aken" },
  },
};
