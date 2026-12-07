/**
 * Case stories, from dekimo.com/cases (captured 2026-12-05), plus Jabbla from
 * dekimo.com/solutions/product-design (captured 2026-12-07; EN and DE there). dekimo.com has
 * them in English only: the EN text follows dekimo.com, split into sections
 * (section headings are ours). FR / DE / NL were translated by Claude and need
 * review by Dekimo. Sections line up by position across languages.
 *
 * Blocks: ["p", text] = paragraph, ["li", text] = bullet (consecutive bullets form one list).
 */

type Lang = "en" | "fr" | "de" | "nl";
export type CaseBlock = ["p" | "li", string];
export type CaseSection = { title: string; body: CaseBlock[] };
type Card = { title: string; sector: string; summary: string; highlights: string[] };

export type CaseContent = {
  client: string;
  order: number;
  /** In /public/images/dekimo. Without one, the case shows its product image (or the client's name). */
  logo?: string;
  image?: string;
  imageAlt?: string;
  services: string[];
  video?: string;
  /** Card fields for cases not in src/content/site.ts (the original four are seeded from there). */
  card?: Record<Lang, Card>;
  quote?: Record<Lang, { text: string; author: string }>;
  videoLabel?: Record<Lang, string>;
  sections: Record<Lang, CaseSection[]>;
};

const H = {
  client: { en: "The client", fr: "Le client", de: "Der Kunde", nl: "De klant" },
  challenge: { en: "The challenge", fr: "Le défi", de: "Die Herausforderung", nl: "De uitdaging" },
  did: { en: "What we did", fr: "Notre contribution", de: "Was wir getan haben", nl: "Wat we deden" },
  result: { en: "The result", fr: "Le résultat", de: "Das Ergebnis", nl: "Het resultaat" },
  product: { en: "The product", fr: "Le produit", de: "Das Produkt", nl: "Het product" },
  technology: { en: "The technology", fr: "La technologie", de: "Die Technologie", nl: "De technologie" },
} as const;

export const caseContent: Record<string, CaseContent> = {
  enovates: {
    client: "eNovates",
    order: 0,
    logo: "case-logo-enovates.png",
    services: ["Development", "PCB Assembly"],
    sections: {
      en: [
        { title: H.client.en, body: [
          ["p", "eNovates was founded in 2010 to meet the increasing demand for developing and producing (smart) charging systems, and to maintain software that supports the electric mobility ecosystem. Their portfolio ranges from fully modular AC charging stations for every need, to DC home chargers and a full suite of smart charging software."],
        ] },
        { title: H.challenge.en, body: [
          ["p", "Their latest innovation is the V2G charger. V2G stands for ‘vehicle to grid’: a bidirectional charger that converts AC to DC and DC to AC power. It can charge the battery of an electric vehicle and transfer power from the battery back to the grid."],
          ["p", "Energy is generated more and more locally, which creates a new challenge for grid operators. Initiatives like V2G help to improve the stability of the grid and make it smarter and more efficient. The V2G isn’t the first bidirectional EV charger, but the existing ones were huge. eNovates wanted to market a light and compact model."],
          ["p", "Charging stations are subject to many different laws, rules and standards, to guarantee the safety of the end user in all circumstances."],
        ] },
        { title: H.did.en, body: [
          ["p", "Dekimo designed the V2G charging station for eNovates to comply with the different norms. The most important hardware and mechanical requirements:"],
          ["li", "A custom mounting plate for the electrical components."],
          ["li", "A housing for the converter module, with a locked door to access the converter and electronics."],
          ["li", "An IP54 certified casing: it withstands dust and is spray proof."],
          ["li", "A ventilation system in the casing, with a dedicated flow of clean air through a replaceable filter and a dedicated flow to discharge warm air from the converter."],
          ["li", "An IK10 impact rating, which means the charger is tested for impacts up to 20 J and is vandal resistant."],
          ["li", "A security switch that turns the power off when the door is opened."],
          ["li", "A button that works as an emergency stop."],
          ["p", "The casing is made of steel plates with an anti-corrosion primer and a mat black finish. The charger can be mounted on any wall and locked in place with two strong screws. We also created an elegant stand for the charger, in which the energy cables and the charging plug can be stored neatly."],
          ["p", "Next to the hardware, we joined the eNovates team to develop software for the new charger."],
        ] },
        { title: H.result.en, body: [
          ["p", "Working as one team decreased the total lead time on the code for the communication between the vehicle and the charger, which in turn communicates with the grid."],
          ["p", "The chargers are produced in our own assembly plant."],
        ] },
      ],
      fr: [
        { title: H.client.fr, body: [
          ["p", "eNovates a été fondée en 2010 pour répondre à la demande croissante en développement et en production de systèmes de recharge (intelligents), et pour maintenir des logiciels au service de l'écosystème de la mobilité électrique. Sa gamme va des bornes de recharge AC entièrement modulaires aux chargeurs DC domestiques, en passant par une suite complète de logiciels de recharge intelligente."],
        ] },
        { title: H.challenge.fr, body: [
          ["p", "Sa dernière innovation est le chargeur V2G. V2G signifie « vehicle to grid » : un chargeur bidirectionnel qui convertit le courant AC en DC et le DC en AC. Il peut charger la batterie d'un véhicule électrique et renvoyer l'énergie de la batterie vers le réseau."],
          ["p", "L'énergie est de plus en plus produite localement, ce qui pose un nouveau défi aux gestionnaires de réseau. Des initiatives comme le V2G améliorent la stabilité du réseau et le rendent plus intelligent et plus efficace. Le V2G n'est pas le premier chargeur bidirectionnel, mais les modèles existants étaient énormes. eNovates voulait commercialiser un modèle léger et compact."],
          ["p", "Les bornes de recharge sont soumises à de nombreuses lois, règles et normes, afin de garantir la sécurité de l'utilisateur en toutes circonstances."],
        ] },
        { title: H.did.fr, body: [
          ["p", "Dekimo a conçu la borne V2G d'eNovates pour qu'elle réponde aux différentes normes. Les principales exigences matérielles et mécaniques :"],
          ["li", "Une plaque de montage sur mesure pour les composants électriques."],
          ["li", "Un boîtier pour le module convertisseur, avec une porte verrouillée donnant accès au convertisseur et à l'électronique."],
          ["li", "Un boîtier certifié IP54 : il résiste à la poussière et aux projections d'eau."],
          ["li", "Un système de ventilation intégré, avec un flux d'air propre passant par un filtre remplaçable et un flux dédié à l'évacuation de l'air chaud du convertisseur."],
          ["li", "Une résistance aux chocs IK10 : le chargeur est testé pour des impacts jusqu'à 20 J et résiste au vandalisme."],
          ["li", "Un interrupteur de sécurité qui coupe le courant à l'ouverture de la porte."],
          ["li", "Un bouton d'arrêt d'urgence."],
          ["p", "Le boîtier est en tôles d'acier avec un primaire anticorrosion et une finition noir mat. Le chargeur se fixe sur n'importe quel mur à l'aide de deux vis robustes. Nous avons aussi créé un pied élégant, dans lequel les câbles et la prise de recharge se rangent proprement."],
          ["p", "Outre le matériel, nous avons rejoint l'équipe d'eNovates pour développer le logiciel du nouveau chargeur."],
        ] },
        { title: H.result.fr, body: [
          ["p", "Ce travail en équipe a réduit le délai total de développement du code de communication entre le véhicule et le chargeur, lui-même en communication avec le réseau."],
          ["p", "Les chargeurs sont produits dans notre propre usine d'assemblage."],
        ] },
      ],
      de: [
        { title: H.client.de, body: [
          ["p", "eNovates wurde 2010 gegründet, um der wachsenden Nachfrage nach Entwicklung und Produktion (intelligenter) Ladesysteme gerecht zu werden und Software für das Ökosystem der Elektromobilität zu pflegen. Das Portfolio reicht von vollständig modularen AC-Ladestationen über DC-Heimladegeräte bis zu einer kompletten Suite für intelligentes Laden."],
        ] },
        { title: H.challenge.de, body: [
          ["p", "Die neueste Innovation ist das V2G-Ladegerät. V2G steht für „Vehicle to Grid“: ein bidirektionales Ladegerät, das Wechselstrom in Gleichstrom und Gleichstrom in Wechselstrom umwandelt. Es kann die Batterie eines Elektrofahrzeugs laden und Energie aus der Batterie zurück ins Netz speisen."],
          ["p", "Energie wird immer häufiger lokal erzeugt, was Netzbetreiber vor neue Herausforderungen stellt. Initiativen wie V2G verbessern die Netzstabilität und machen das Netz intelligenter und effizienter. Das V2G ist nicht das erste bidirektionale Ladegerät, aber die bisherigen Modelle waren riesig. eNovates wollte ein leichtes und kompaktes Modell auf den Markt bringen."],
          ["p", "Ladestationen unterliegen vielen Gesetzen, Regeln und Normen, um die Sicherheit des Nutzers unter allen Umständen zu gewährleisten."],
        ] },
        { title: H.did.de, body: [
          ["p", "Dekimo hat die V2G-Ladestation für eNovates normgerecht entwickelt. Die wichtigsten Anforderungen an Hardware und Mechanik:"],
          ["li", "Eine maßgeschneiderte Montageplatte für die elektrischen Komponenten."],
          ["li", "Ein Gehäuse für das Wandlermodul mit abschließbarer Tür für den Zugang zu Wandler und Elektronik."],
          ["li", "Ein nach IP54 zertifiziertes Gehäuse: staubgeschützt und spritzwassergeschützt."],
          ["li", "Ein Belüftungssystem im Gehäuse, mit einem eigenen Strom sauberer Luft durch einen austauschbaren Filter und einem eigenen Strom zur Abfuhr der warmen Luft des Wandlers."],
          ["li", "Schlagfestigkeit nach IK10: das Ladegerät ist für Stöße bis 20 J geprüft und vandalismussicher."],
          ["li", "Ein Sicherheitsschalter, der beim Öffnen der Tür den Strom abschaltet."],
          ["li", "Ein Not-Aus-Taster."],
          ["p", "Das Gehäuse besteht aus Stahlblech mit Korrosionsschutzgrundierung und mattschwarzer Oberfläche. Das Ladegerät lässt sich an jeder Wand montieren und mit zwei kräftigen Schrauben sichern. Außerdem haben wir einen eleganten Ständer entworfen, in dem Kabel und Ladestecker ordentlich verstaut werden."],
          ["p", "Neben der Hardware sind wir dem eNovates-Team beigetreten, um die Software des neuen Ladegeräts zu entwickeln."],
        ] },
        { title: H.result.de, body: [
          ["p", "Die enge Zusammenarbeit hat die gesamte Entwicklungszeit für den Code der Kommunikation zwischen Fahrzeug und Ladegerät, das wiederum mit dem Netz kommuniziert, verkürzt."],
          ["p", "Die Ladegeräte werden in unserem eigenen Montagewerk produziert."],
        ] },
      ],
      nl: [
        { title: H.client.nl, body: [
          ["p", "eNovates werd in 2010 opgericht om te voldoen aan de groeiende vraag naar de ontwikkeling en productie van (slimme) laadsystemen, en om software te onderhouden die het ecosysteem van elektrische mobiliteit ondersteunt. Het gamma loopt van volledig modulaire AC-laadpalen tot DC-thuisladers en een complete suite voor slim laden."],
        ] },
        { title: H.challenge.nl, body: [
          ["p", "Hun nieuwste innovatie is de V2G-lader. V2G staat voor ‘vehicle to grid’: een bidirectionele lader die AC naar DC en DC naar AC omzet. Hij kan de batterij van een elektrisch voertuig opladen en energie uit de batterij terugleveren aan het net."],
          ["p", "Energie wordt steeds vaker lokaal opgewekt, wat netbeheerders voor een nieuwe uitdaging stelt. Initiatieven zoals V2G verbeteren de stabiliteit van het net en maken het slimmer en efficiënter. De V2G is niet de eerste bidirectionele lader, maar de bestaande modellen waren enorm. eNovates wilde een licht en compact model op de markt brengen."],
          ["p", "Laadpalen zijn onderworpen aan heel wat wetten, regels en normen, om de veiligheid van de gebruiker in alle omstandigheden te garanderen."],
        ] },
        { title: H.did.nl, body: [
          ["p", "Dekimo ontwierp de V2G-laadpaal voor eNovates volgens de verschillende normen. De belangrijkste hardware- en mechanische eisen:"],
          ["li", "Een montageplaat op maat voor de elektrische componenten."],
          ["li", "Een behuizing voor de convertermodule, met een afgesloten deur voor toegang tot converter en elektronica."],
          ["li", "Een IP54-gecertificeerde behuizing: stofbestendig en spatwaterdicht."],
          ["li", "Een ventilatiesysteem in de behuizing, met een aparte stroom schone lucht via een vervangbare filter en een aparte stroom om de warme lucht van de converter af te voeren."],
          ["li", "Een IK10-schokbestendigheid: de lader is getest op impact tot 20 J en is vandaalbestendig."],
          ["li", "Een veiligheidsschakelaar die de stroom uitschakelt wanneer de deur opengaat."],
          ["li", "Een noodstopknop."],
          ["p", "De behuizing is gemaakt van staalplaat met een anticorrosieprimer en een matzwarte afwerking. De lader kan op elke muur worden gemonteerd en met twee stevige schroeven worden vastgezet. We ontwierpen ook een elegante staander waarin de kabels en de laadstekker netjes worden opgeborgen."],
          ["p", "Naast de hardware vervoegden we het team van eNovates om de software van de nieuwe lader te ontwikkelen."],
        ] },
        { title: H.result.nl, body: [
          ["p", "Door als één team te werken, daalde de totale doorlooptijd van de code voor de communicatie tussen het voertuig en de lader, die op zijn beurt met het net communiceert."],
          ["p", "De laders worden geproduceerd in onze eigen assemblagefabriek."],
        ] },
      ],
    },
  },

  "lambda-x": {
    client: "Lambda-X",
    order: 1,
    logo: "case-logo-lambda-x.png",
    services: ["Consultancy"],
    sections: {
      en: [
        { title: H.client.en, body: [
          ["p", "Lambda-X creates and manufactures optical systems: combinations of an optical device with mechanical, electronic and software components. Lambda-X develops custom optical systems on demand where no commercial off-the-shelf solution exists, and is mainly active in ophthalmology, medical, industry, security and aerospace."],
          ["p", "Its quality control equipment for the ophthalmic sector is built on several patented technologies, invented by its technical directors. For a space project, Lambda-X created optical equipment for a sounding rocket that had to withstand speeds up to 6,500 km/h, different atmospheres and temperatures. Many of these innovations were then used for the inspection of intraocular and contact lenses, taking Lambda-X from outsider to market leader."],
        ] },
        { title: H.challenge.en, body: [
          ["p", "After more than a decade of small improvements to both hardware and software, it was time to revisit the product and software range. Lambda-X planned a new version of its NIMOevo equipment and the associated CLE MENTOR software: more compact, with more functionality, performance and speed, better data security, and the possibility for users to automate processes."],
        ] },
        { title: H.did.en, body: [
          ["p", "Dekimo Experts developed and maintained a compilation server. It automates recurring tasks for Lambda-X, such as deployment, testing and measuring the quality of the code."],
        ] },
        { title: H.result.en, body: [
          ["p", "Lambda-X finished the project faster and more efficiently than usual. Next to the renewed CLE MENTOR software, Lambda-X improved its software development methodology with the help of Dekimo Experts, further increasing product quality."],
        ] },
      ],
      fr: [
        { title: H.client.fr, body: [
          ["p", "Lambda-X conçoit et fabrique des systèmes optiques : l'association d'un dispositif optique avec des composants mécaniques, électroniques et logiciels. Lambda-X développe sur demande des systèmes optiques sur mesure là où aucune solution standard n'existe, principalement en ophtalmologie, dans le médical, l'industrie, la sécurité et l'aérospatial."],
          ["p", "Ses équipements de contrôle qualité pour le secteur ophtalmique reposent sur plusieurs technologies brevetées, inventées par ses directeurs techniques. Pour un projet spatial, Lambda-X a conçu un équipement optique pour une fusée-sonde, capable de résister à des vitesses jusqu'à 6 500 km/h, à différentes atmosphères et températures. Nombre de ces innovations ont ensuite servi à l'inspection des lentilles intraoculaires et de contact, faisant passer Lambda-X du statut d'outsider à celui de leader du marché."],
        ] },
        { title: H.challenge.fr, body: [
          ["p", "Après plus de dix ans de petites améliorations matérielles et logicielles, il était temps de revoir la gamme. Lambda-X prévoyait une nouvelle version de son équipement NIMOevo et du logiciel associé CLE MENTOR : plus compacte, avec plus de fonctionnalités, de performances et de vitesse, une meilleure sécurité des données et la possibilité pour l'utilisateur d'automatiser des processus."],
        ] },
        { title: H.did.fr, body: [
          ["p", "Dekimo Experts a développé et maintenu un serveur de compilation. Il automatise pour Lambda-X des tâches récurrentes comme le déploiement, les tests et la mesure de la qualité du code."],
        ] },
        { title: H.result.fr, body: [
          ["p", "Lambda-X a terminé le projet plus rapidement et plus efficacement que d'habitude. Outre le logiciel CLE MENTOR renouvelé, Lambda-X a amélioré sa méthodologie de développement logiciel avec l'aide de Dekimo Experts, augmentant encore la qualité de ses produits."],
        ] },
      ],
      de: [
        { title: H.client.de, body: [
          ["p", "Lambda-X entwickelt und fertigt optische Systeme: Kombinationen aus einem optischen Gerät mit mechanischen, elektronischen und Softwarekomponenten. Lambda-X entwickelt kundenspezifische optische Systeme, wo es keine Standardlösung gibt, vor allem für Augenheilkunde, Medizin, Industrie, Sicherheit sowie Luft- und Raumfahrt."],
          ["p", "Die Qualitätskontrollgeräte für die Augenheilkunde beruhen auf mehreren patentierten Technologien, die von den technischen Direktoren erfunden wurden. Für ein Raumfahrtprojekt baute Lambda-X optische Ausrüstung für eine Höhenforschungsrakete, die Geschwindigkeiten bis 6.500 km/h, unterschiedlichen Atmosphären und Temperaturen standhalten musste. Viele dieser Innovationen flossen später in die Prüfung von Intraokular- und Kontaktlinsen ein und machten Lambda-X vom Außenseiter zum Marktführer."],
        ] },
        { title: H.challenge.de, body: [
          ["p", "Nach mehr als zehn Jahren kleiner Verbesserungen an Hard- und Software war es Zeit, die Produktpalette zu überarbeiten. Lambda-X plante eine neue Version der NIMOevo-Geräte und der zugehörigen Software CLE MENTOR: kompakter, mit mehr Funktionen, Leistung und Geschwindigkeit, besserer Datensicherheit und der Möglichkeit, Abläufe zu automatisieren."],
        ] },
        { title: H.did.de, body: [
          ["p", "Dekimo Experts hat einen Build-Server entwickelt und betreut. Er automatisiert für Lambda-X wiederkehrende Aufgaben wie Deployment, Tests und die Messung der Codequalität."],
        ] },
        { title: H.result.de, body: [
          ["p", "Lambda-X hat das Projekt schneller und effizienter als üblich abgeschlossen. Neben der erneuerten Software CLE MENTOR hat Lambda-X mit Hilfe von Dekimo Experts seine Softwareentwicklungsmethodik verbessert und so die Produktqualität weiter gesteigert."],
        ] },
      ],
      nl: [
        { title: H.client.nl, body: [
          ["p", "Lambda-X ontwerpt en produceert optische systemen: combinaties van een optisch toestel met mechanische, elektronische en softwarecomponenten. Lambda-X ontwikkelt op maat optische systemen waar geen standaardoplossing bestaat, vooral voor oftalmologie, de medische sector, industrie, beveiliging en lucht- en ruimtevaart."],
          ["p", "De kwaliteitscontroletoestellen voor de oftalmologie steunen op verschillende gepatenteerde technologieën, uitgevonden door de technische directeurs. Voor een ruimtevaartproject bouwde Lambda-X optische apparatuur voor een sondeerraket die snelheden tot 6.500 km/u, verschillende atmosferen en temperaturen moest doorstaan. Veel van die innovaties werden later gebruikt voor de inspectie van intraoculaire en contactlenzen, waardoor Lambda-X van buitenstaander uitgroeide tot marktleider."],
        ] },
        { title: H.challenge.nl, body: [
          ["p", "Na meer dan tien jaar kleine verbeteringen aan hardware en software was het tijd om het gamma te herzien. Lambda-X plande een nieuwe versie van de NIMOevo-toestellen en de bijbehorende software CLE MENTOR: compacter, met meer functies, prestaties en snelheid, betere gegevensbeveiliging en de mogelijkheid voor gebruikers om processen te automatiseren."],
        ] },
        { title: H.did.nl, body: [
          ["p", "Dekimo Experts ontwikkelde en onderhield een compilatieserver. Die automatiseert voor Lambda-X terugkerende taken zoals deployment, testen en het meten van de codekwaliteit."],
        ] },
        { title: H.result.nl, body: [
          ["p", "Lambda-X rondde het project sneller en efficiënter af dan gewoonlijk. Naast de vernieuwde CLE MENTOR-software verbeterde Lambda-X met de hulp van Dekimo Experts zijn softwareontwikkelingsmethode, wat de productkwaliteit nog verhoogde."],
        ] },
      ],
    },
  },

  dalemans: {
    client: "Dalemans",
    order: 2,
    logo: "case-logo-dalemans.png",
    services: ["Consultancy"],
    sections: {
      en: [
        { title: H.client.en, body: [
          ["p", "Dalemans is a Belgian company active in the gas detection market. Its products detect abnormal concentrations of gases to prevent dramatic consequences for property and people, in the industrial and tertiary sectors. Next to the products, Dalemans offers installation, maintenance and repair services."],
          ["p", "Dalemans has its own R&D department that continuously looks for innovation and ways to improve its products and processes."],
        ] },
        { title: H.challenge.en, body: [
          ["p", "The new control unit replaces a unit that was still successful, but had become difficult and expensive to maintain. The goal was simplicity while remaining efficient, adding a few elements that are essential in today’s market:"],
          ["li", "More flexible configuration in the event of an alarm."],
          ["li", "Better visualisation of the control unit status."],
        ] },
        { title: H.did.en, body: [
          ["p", "Dalemans called on Dekimo Experts to implement embedded software that improves the functioning of the control unit. Dekimo Experts helped with:"],
          ["li", "Upgrading the software development techniques and methods."],
          ["li", "Reviewing and discussing the product specifications."],
          ["li", "Developing a more suitable configuration management system."],
          ["li", "Automating tests."],
          ["li", "Creating a bug management system."],
          ["li", "Creating synergy between the different products by developing reusable modules."],
          ["li", "Reusing the existing standard modules."],
        ] },
        { title: H.result.en, body: [
          ["p", "The main result was the time in which the project was realised: thanks to our help, it was finished in a shorter period than usual."],
          ["p", "Working with external consultants also let Dalemans discover more up-to-date technologies. The embedded software system allows the product to connect to the internet and become a true IoT solution. In spite of initial doubts, Dalemans now sees the real benefits, and the products to come will probably be even more connected."],
        ] },
      ],
      fr: [
        { title: H.client.fr, body: [
          ["p", "Dalemans est une entreprise belge active dans la détection de gaz. Ses produits détectent des concentrations anormales de gaz afin de prévenir des conséquences dramatiques pour les biens et les personnes, dans les secteurs industriel et tertiaire. Outre ses produits, Dalemans propose l'installation, la maintenance et la réparation."],
          ["p", "Dalemans dispose de son propre département R&D, qui recherche en permanence l'innovation et des moyens d'améliorer ses produits et processus."],
        ] },
        { title: H.challenge.fr, body: [
          ["p", "La nouvelle centrale remplace une unité qui avait encore du succès, mais qui était devenue difficile et coûteuse à maintenir. L'objectif : la simplicité tout en restant efficace, avec quelques éléments devenus indispensables sur le marché actuel :"],
          ["li", "Une configuration plus flexible en cas d'alarme."],
          ["li", "Une meilleure visualisation de l'état de la centrale."],
        ] },
        { title: H.did.fr, body: [
          ["p", "Dalemans a fait appel à Dekimo Experts pour implémenter un logiciel embarqué améliorant le fonctionnement de la centrale. Dekimo Experts a contribué à :"],
          ["li", "Moderniser les techniques et méthodes de développement logiciel."],
          ["li", "Revoir et discuter les spécifications du produit."],
          ["li", "Mettre en place un système de gestion de configuration plus adapté."],
          ["li", "Automatiser les tests."],
          ["li", "Créer un système de gestion des bugs."],
          ["li", "Créer une synergie entre les produits grâce à des modules réutilisables."],
          ["li", "Réutiliser les modules standard existants."],
        ] },
        { title: H.result.fr, body: [
          ["p", "Le principal résultat est le délai de réalisation : grâce à notre aide, le projet a été terminé plus vite que d'habitude."],
          ["p", "Le recours à des consultants externes a aussi permis à Dalemans de découvrir des technologies plus récentes. Le logiciel embarqué permet de connecter le produit à Internet et d'en faire une véritable solution IoT. Malgré des doutes initiaux, Dalemans en voit aujourd'hui les avantages, et les prochains produits seront sans doute encore plus connectés."],
        ] },
      ],
      de: [
        { title: H.client.de, body: [
          ["p", "Dalemans ist ein belgisches Unternehmen im Bereich Gaswarntechnik. Seine Produkte erkennen ungewöhnliche Gaskonzentrationen, um dramatische Folgen für Sachwerte und Menschen in Industrie und Dienstleistungssektor zu verhindern. Neben den Produkten bietet Dalemans Installation, Wartung und Reparatur an."],
          ["p", "Dalemans hat eine eigene F&E-Abteilung, die ständig nach Innovationen und Verbesserungen für Produkte und Prozesse sucht."],
        ] },
        { title: H.challenge.de, body: [
          ["p", "Die neue Steuerzentrale ersetzt ein Gerät, das zwar noch erfolgreich, aber schwierig und teuer in der Wartung geworden war. Ziel war Einfachheit bei gleichbleibender Effizienz, ergänzt um einige Elemente, die auf dem heutigen Markt unverzichtbar sind:"],
          ["li", "Flexiblere Konfiguration im Alarmfall."],
          ["li", "Bessere Darstellung des Zustands der Zentrale."],
        ] },
        { title: H.did.de, body: [
          ["p", "Dalemans beauftragte Dekimo Experts mit der Implementierung von Embedded Software, die die Funktion der Zentrale verbessert. Dekimo Experts unterstützte bei:"],
          ["li", "Der Modernisierung von Techniken und Methoden der Softwareentwicklung."],
          ["li", "Der Prüfung und Diskussion der Produktspezifikationen."],
          ["li", "Dem Aufbau eines besser geeigneten Konfigurationsmanagements."],
          ["li", "Der Automatisierung von Tests."],
          ["li", "Dem Aufbau eines Bug-Management-Systems."],
          ["li", "Synergien zwischen den Produkten durch wiederverwendbare Module."],
          ["li", "Der Wiederverwendung bestehender Standardmodule."],
        ] },
        { title: H.result.de, body: [
          ["p", "Das wichtigste Ergebnis war die Projektdauer: Dank unserer Unterstützung wurde das Projekt schneller als üblich abgeschlossen."],
          ["p", "Durch die externen Berater lernte Dalemans außerdem modernere Technologien kennen. Die Embedded Software ermöglicht es, das Produkt mit dem Internet zu verbinden und zu einer echten IoT-Lösung zu machen. Trotz anfänglicher Zweifel sieht Dalemans heute die Vorteile, und künftige Produkte werden wohl noch stärker vernetzt sein."],
        ] },
      ],
      nl: [
        { title: H.client.nl, body: [
          ["p", "Dalemans is een Belgisch bedrijf actief in gasdetectie. De producten detecteren abnormale gasconcentraties om dramatische gevolgen voor eigendommen en mensen te voorkomen, in de industriële en tertiaire sector. Naast de producten biedt Dalemans installatie, onderhoud en herstelling aan."],
          ["p", "Dalemans heeft een eigen R&D-afdeling die voortdurend zoekt naar innovatie en manieren om producten en processen te verbeteren."],
        ] },
        { title: H.challenge.nl, body: [
          ["p", "De nieuwe centrale vervangt een unit die nog succesvol was, maar moeilijk en duur te onderhouden was geworden. Het doel was eenvoud met behoud van efficiëntie, aangevuld met enkele elementen die vandaag onmisbaar zijn:"],
          ["li", "Flexibelere configuratie bij een alarm."],
          ["li", "Betere weergave van de status van de centrale."],
        ] },
        { title: H.did.nl, body: [
          ["p", "Dalemans deed een beroep op Dekimo Experts om embedded software te implementeren die de werking van de centrale verbetert. Dekimo Experts hielp bij:"],
          ["li", "Het moderniseren van de technieken en methodes voor softwareontwikkeling."],
          ["li", "Het nalezen en bespreken van de productspecificaties."],
          ["li", "Het opzetten van een beter geschikt configuratiebeheersysteem."],
          ["li", "Het automatiseren van testen."],
          ["li", "Het opzetten van een systeem voor bugbeheer."],
          ["li", "Synergie tussen de producten via herbruikbare modules."],
          ["li", "Het hergebruiken van bestaande standaardmodules."],
        ] },
        { title: H.result.nl, body: [
          ["p", "Het belangrijkste resultaat was de doorlooptijd: dankzij onze hulp was het project sneller klaar dan gewoonlijk."],
          ["p", "Door met externe consultants te werken, leerde Dalemans ook recentere technologieën kennen. Dankzij de embedded software kan het product met het internet verbinden en wordt het een echte IoT-oplossing. Ondanks aanvankelijke twijfels ziet Dalemans nu de voordelen, en de volgende producten zullen wellicht nog meer verbonden zijn."],
        ] },
      ],
    },
  },

  mealhero: {
    client: "Mealhero",
    order: 3,
    logo: "case-logo-mealhero.png",
    image: "case-mealhero.jpg",
    imageAlt: "Mealhero meal boxes next to the steamer trays",
    services: ["Development", "Test & Certification", "PCB Assembly"],
    card: {
      en: {
        title: "Electronics, firmware and cloud connectivity for a smart steamer",
        sector: "Smart kitchen",
        summary: "Mealhero’s smart steamer reads the meal box and knows where the food goes and how long to steam it. Dekimo developed all electronics, firmware and cloud connectivity, tested the product in its EMC lab and produces it in Erpe-Mere.",
        highlights: ["Touch sensing in an RFID antenna", "EMC tested in our lab", "Produced in Erpe-Mere"],
      },
      fr: {
        title: "Électronique, firmware et connectivité cloud pour un cuiseur vapeur intelligent",
        sector: "Cuisine connectée",
        summary: "Le cuiseur vapeur intelligent de Mealhero lit la barquette et sait où placer les aliments et combien de temps les cuire. Dekimo a développé toute l'électronique, le firmware et la connectivité cloud, a testé le produit dans son laboratoire CEM et le produit à Erpe-Mere.",
        highlights: ["Détection tactile dans une antenne RFID", "Testé CEM dans notre laboratoire", "Produit à Erpe-Mere"],
      },
      de: {
        title: "Elektronik, Firmware und Cloud-Anbindung für einen smarten Dampfgarer",
        sector: "Smarte Küche",
        summary: "Der smarte Dampfgarer von Mealhero liest die Mahlzeitbox und weiß, wohin das Essen gehört und wie lange es garen muss. Dekimo hat die gesamte Elektronik, Firmware und Cloud-Anbindung entwickelt, das Produkt im eigenen EMV-Labor geprüft und produziert es in Erpe-Mere.",
        highlights: ["Touch-Sensorik in einer RFID-Antenne", "EMV-geprüft in unserem Labor", "Produziert in Erpe-Mere"],
      },
      nl: {
        title: "Elektronica, firmware en cloudconnectiviteit voor een slimme stomer",
        sector: "Slimme keuken",
        summary: "De slimme stomer van Mealhero leest de maaltijdbox en weet waar het eten moet en hoe lang het gestoomd moet worden. Dekimo ontwikkelde alle elektronica, firmware en cloudconnectiviteit, testte het product in zijn EMC-lab en produceert het in Erpe-Mere.",
        highlights: ["Aanraakdetectie in een RFID-antenne", "EMC-getest in ons lab", "Geproduceerd in Erpe-Mere"],
      },
    },
    sections: {
      en: [
        { title: H.client.en, body: [
          ["p", "Mealhero started a Kickstarter project in 2017, because they saw the need for healthy and delicious meals without effort. People with a busy schedule tend to eat something quick, which is usually not the healthiest option. Looking for alternatives, Mealhero came up with the idea of a smart steamer."],
          ["p", "In the Mealhero app, customers choose from meals that are updated weekly. The meals are delivered at home, frozen to keep the maximum of nutritional value, so customers decide when to use them."],
        ] },
        { title: H.challenge.en, body: [
          ["p", "The smart steamer was developed together by Mealhero, the product developers at Comate for the mechanics, and Dekimo for the electronics."],
          ["p", "The challenges were the development of a capacitive touch sensor in an RFID antenna, and of a dedicated capacitive water level sensor."],
        ] },
        { title: H.did.en, body: [
          ["p", "All electronics, firmware and cloud connectivity were developed by Dekimo:"],
          ["li", "Capacitive touch sensing integrated in an RFID reader."],
          ["li", "WiFi communication through cloud technology."],
          ["li", "The LED display."],
          ["li", "A heating controller with a capacitive water level sensor."],
          ["p", "The steamer is controlled by one capacitive touch button, designed into the antenna of the RFID reader. When a food box is scanned, LEDs show where to put the food, and the steamer knows how long it needs to steam, through cloud communication over WiFi. A thermal fuse and the capacitive water level sensor protect the heaters: there is no heating without enough water."],
        ] },
        { title: H.result.en, body: [
          ["p", "After development, the product was EMC tested in the Dekimo Blue Guide EMC Lab. Both the PCBs and the product assembly are done in our production plant. Our production plant and test lab are both located in Erpe-Mere."],
        ] },
      ],
      fr: [
        { title: H.client.fr, body: [
          ["p", "Mealhero a lancé un projet Kickstarter en 2017, convaincu qu'il fallait des repas sains et savoureux sans effort. Les personnes très occupées mangent souvent sur le pouce, ce qui n'est généralement pas l'option la plus saine. En cherchant des alternatives, Mealhero a eu l'idée d'un cuiseur vapeur intelligent."],
          ["p", "Dans l'application Mealhero, les clients choisissent parmi des repas renouvelés chaque semaine. Les repas sont livrés à domicile, surgelés pour conserver un maximum de valeurs nutritives, et le client décide quand il les utilise."],
        ] },
        { title: H.challenge.fr, body: [
          ["p", "Le cuiseur vapeur intelligent a été développé par Mealhero, les concepteurs produit de Comate pour la mécanique et Dekimo pour l'électronique."],
          ["p", "Les défis : développer un capteur tactile capacitif dans une antenne RFID, et un capteur capacitif de niveau d'eau dédié."],
        ] },
        { title: H.did.fr, body: [
          ["p", "Toute l'électronique, le firmware et la connectivité cloud ont été développés par Dekimo :"],
          ["li", "Détection tactile capacitive intégrée dans un lecteur RFID."],
          ["li", "Communication WiFi via une technologie cloud."],
          ["li", "L'affichage LED."],
          ["li", "Un contrôleur de chauffe avec un capteur capacitif de niveau d'eau."],
          ["p", "Le cuiseur se commande par un seul bouton tactile capacitif, intégré dans l'antenne du lecteur RFID. Lorsqu'une barquette est scannée, des LED indiquent où placer les aliments, et le cuiseur sait combien de temps cuire grâce à la communication cloud via WiFi. Un fusible thermique et le capteur de niveau d'eau protègent les résistances : pas de chauffe sans assez d'eau."],
        ] },
        { title: H.result.fr, body: [
          ["p", "Après le développement, le produit a été testé CEM au Dekimo Blue Guide EMC Lab. Les PCB et l'assemblage du produit sont réalisés dans notre usine de production. Notre usine et notre laboratoire d'essais se trouvent tous deux à Erpe-Mere."],
        ] },
      ],
      de: [
        { title: H.client.de, body: [
          ["p", "Mealhero startete 2017 ein Kickstarter-Projekt, weil es gesunde und leckere Mahlzeiten ohne Aufwand brauchte. Wer viel zu tun hat, isst oft schnell etwas, und das ist meist nicht die gesündeste Wahl. Auf der Suche nach Alternativen entstand die Idee eines smarten Dampfgarers."],
          ["p", "In der Mealhero-App wählen Kunden aus wöchentlich wechselnden Gerichten. Die Mahlzeiten werden tiefgekühlt nach Hause geliefert, damit möglichst viele Nährstoffe erhalten bleiben, und der Kunde entscheidet, wann er sie zubereitet."],
        ] },
        { title: H.challenge.de, body: [
          ["p", "Der smarte Dampfgarer wurde gemeinsam von Mealhero, den Produktentwicklern von Comate für die Mechanik und Dekimo für die Elektronik entwickelt."],
          ["p", "Die Herausforderungen waren die Entwicklung eines kapazitiven Touch-Sensors in einer RFID-Antenne und eines eigenen kapazitiven Wasserstandssensors."],
        ] },
        { title: H.did.de, body: [
          ["p", "Die gesamte Elektronik, Firmware und Cloud-Anbindung wurde von Dekimo entwickelt:"],
          ["li", "Kapazitive Touch-Erkennung, integriert in einen RFID-Leser."],
          ["li", "WLAN-Kommunikation über Cloud-Technologie."],
          ["li", "Die LED-Anzeige."],
          ["li", "Eine Heizungssteuerung mit kapazitivem Wasserstandssensor."],
          ["p", "Der Dampfgarer wird über eine einzige kapazitive Touch-Taste bedient, die in die Antenne des RFID-Lesers integriert ist. Wird eine Mahlzeitbox gescannt, zeigen LEDs, wohin das Essen gehört, und der Garer kennt dank Cloud-Kommunikation über WLAN die Garzeit. Eine Thermosicherung und der Wasserstandssensor schützen die Heizelemente: ohne genug Wasser wird nicht geheizt."],
        ] },
        { title: H.result.de, body: [
          ["p", "Nach der Entwicklung wurde das Produkt im Dekimo Blue Guide EMC Lab auf EMV geprüft. Leiterplatten und Produktmontage entstehen in unserem Produktionswerk. Werk und Prüflabor befinden sich beide in Erpe-Mere."],
        ] },
      ],
      nl: [
        { title: H.client.nl, body: [
          ["p", "Mealhero startte in 2017 een Kickstarter-project, omdat er nood was aan gezonde en lekkere maaltijden zonder moeite. Wie het druk heeft, eet vaak snel iets, en dat is meestal niet de gezondste keuze. Op zoek naar alternatieven kwam Mealhero op het idee van een slimme stomer."],
          ["p", "In de Mealhero-app kiezen klanten uit maaltijden die wekelijks wisselen. De maaltijden worden diepgevroren aan huis geleverd, zodat de voedingswaarde maximaal bewaard blijft en de klant zelf kiest wanneer hij ze gebruikt."],
        ] },
        { title: H.challenge.nl, body: [
          ["p", "De slimme stomer werd samen ontwikkeld door Mealhero, de productontwikkelaars van Comate voor de mechanica en Dekimo voor de elektronica."],
          ["p", "De uitdagingen waren de ontwikkeling van een capacitieve aanraaksensor in een RFID-antenne en van een eigen capacitieve waterniveausensor."],
        ] },
        { title: H.did.nl, body: [
          ["p", "Alle elektronica, firmware en cloudconnectiviteit werden door Dekimo ontwikkeld:"],
          ["li", "Capacitieve aanraakdetectie geïntegreerd in een RFID-lezer."],
          ["li", "WiFi-communicatie via cloudtechnologie."],
          ["li", "Het ledscherm."],
          ["li", "Een verwarmingsregeling met capacitieve waterniveausensor."],
          ["p", "De stomer wordt bediend met één capacitieve aanraakknop, ontworpen in de antenne van de RFID-lezer. Wanneer een maaltijdbox gescand wordt, tonen leds waar het eten moet, en via cloudcommunicatie over WiFi weet de stomer hoe lang hij moet stomen. Een thermische zekering en de waterniveausensor beschermen de verwarmingselementen: zonder genoeg water wordt er niet verwarmd."],
        ] },
        { title: H.result.nl, body: [
          ["p", "Na de ontwikkeling werd het product EMC-getest in het Dekimo Blue Guide EMC Lab. Zowel de PCB's als de productassemblage gebeuren in onze productiefabriek. Fabriek en testlab bevinden zich allebei in Erpe-Mere."],
        ] },
      ],
    },
  },

  lopos: {
    client: "Lopos",
    order: 4,
    logo: "case-logo-lopos.png",
    services: ["PCB Assembly"],
    video: "https://www.youtube.com/watch?v=8w-Ojm2JXlw",
    videoLabel: {
      en: "Watch the report by AVS East Flanders (in Dutch)",
      fr: "Voir le reportage d'AVS Flandre-Orientale (en néerlandais)",
      de: "Den Bericht von AVS Ostflandern ansehen (auf Niederländisch)",
      nl: "Bekijk de reportage van AVS Oost-Vlaanderen",
    },
    quote: {
      en: { text: "At the beginning of the day you pay close attention to keeping a safe distance, yet as the day progresses you pay less attention. This device reminds us that we are too close, so we take a step back.", author: "Martine, Dekimo colleague" },
      fr: { text: "En début de journée, on fait très attention à garder ses distances, mais au fil de la journée, on y prête moins attention. Cet appareil nous rappelle que nous sommes trop proches, alors nous reculons d'un pas.", author: "Martine, collègue chez Dekimo" },
      de: { text: "Am Anfang des Tages achtet man genau auf den Abstand, aber im Laufe des Tages lässt die Aufmerksamkeit nach. Dieses Gerät erinnert uns daran, dass wir zu nah sind, und wir treten einen Schritt zurück.", author: "Martine, Kollegin bei Dekimo" },
      nl: { text: "In het begin van de dag let je goed op om afstand te houden, maar naarmate de dag vordert let je er minder op. Dit toestel herinnert ons eraan dat we te dicht staan, dus zetten we een stap achteruit.", author: "Martine, collega bij Dekimo" },
    },
    sections: {
      en: [
        { title: H.client.en, body: [["p", "Lopos is a spinoff of the research centre imec and Ghent University (UGent)."]] },
        { title: H.product.en, body: [
          ["p", "Lopos created a sensor that helps to respect social distancing. The sensors continuously measure the distance between each other. When two devices get within one and a half metres of each other, they give an alarm and vibrate."],
          ["p", "The sensors use a high-precision communication technology, which makes them very accurate. That was particularly relevant in times of corona."],
        ] },
        { title: H.did.en, body: [
          ["p", "Because the device helps to ensure social distancing and does not store any private data from its users, demand was high. Dekimo prioritised its production to make sure there were enough devices to meet the demand."],
        ] },
      ],
      fr: [
        { title: H.client.fr, body: [["p", "Lopos est une spin-off du centre de recherche imec et de l'Université de Gand (UGent)."]] },
        { title: H.product.fr, body: [
          ["p", "Lopos a créé un capteur qui aide à respecter la distanciation sociale. Les capteurs mesurent en permanence la distance qui les sépare. Lorsque deux appareils se trouvent à moins d'un mètre et demi l'un de l'autre, ils émettent une alarme et vibrent."],
          ["p", "Les capteurs utilisent une technologie de communication de haute précision, ce qui les rend très fiables. Un point particulièrement important en période de corona."],
        ] },
        { title: H.did.fr, body: [
          ["p", "Comme l'appareil aide à respecter la distanciation et ne stocke aucune donnée privée de ses utilisateurs, la demande était forte. Dekimo a donné la priorité à sa production pour disposer de suffisamment d'appareils."],
        ] },
      ],
      de: [
        { title: H.client.de, body: [["p", "Lopos ist ein Spin-off des Forschungszentrums imec und der Universität Gent (UGent)."]] },
        { title: H.product.de, body: [
          ["p", "Lopos hat einen Sensor entwickelt, der hilft, Abstand zu halten. Die Sensoren messen ständig den Abstand zueinander. Kommen sich zwei Geräte näher als anderthalb Meter, geben sie Alarm und vibrieren."],
          ["p", "Die Sensoren nutzen eine hochpräzise Kommunikationstechnologie und sind dadurch sehr genau. Das war besonders in Zeiten von Corona wichtig."],
        ] },
        { title: H.did.de, body: [
          ["p", "Weil das Gerät beim Abstandhalten hilft und keine privaten Daten seiner Nutzer speichert, war die Nachfrage groß. Dekimo hat die Produktion priorisiert, damit genug Geräte verfügbar waren."],
        ] },
      ],
      nl: [
        { title: H.client.nl, body: [["p", "Lopos is een spin-off van onderzoekscentrum imec en de Universiteit Gent (UGent)."]] },
        { title: H.product.nl, body: [
          ["p", "Lopos ontwikkelde een sensor die helpt om afstand te houden. De sensoren meten voortdurend de afstand tot elkaar. Komen twee toestellen binnen anderhalve meter van elkaar, dan geven ze een alarm en trillen ze."],
          ["p", "De sensoren gebruiken een uiterst nauwkeurige communicatietechnologie, wat ze heel precies maakt. Dat was vooral belangrijk in tijden van corona."],
        ] },
        { title: H.did.nl, body: [
          ["p", "Omdat het toestel helpt om afstand te houden en geen privégegevens van de gebruikers bewaart, was de vraag groot. Dekimo gaf voorrang aan de productie, zodat er genoeg toestellen waren."],
        ] },
      ],
    },
  },

  ampacimon: {
    client: "Ampacimon",
    order: 5,
    logo: "case-logo-ampacimon.png",
    services: ["Consultancy"],
    card: {
      en: {
        title: "Electronics for sensors that measure the real capacity of power lines",
        sector: "Energy & smart grid",
        summary: "Ampacimon’s Dynamic Line Rating sensors measure the real-time capacity of high-voltage lines. Dekimo Experts supported the electronic development and component selection, meeting tight deadlines, financial targets and a lower failure rate.",
        highlights: ["Dynamic Line Rating", "Lower component cost", "Lower failure rate"],
      },
      fr: {
        title: "L'électronique de capteurs qui mesurent la capacité réelle des lignes électriques",
        sector: "Énergie et smart grid",
        summary: "Les capteurs Dynamic Line Rating d'Ampacimon mesurent en temps réel la capacité des lignes haute tension. Dekimo Experts a accompagné le développement électronique et la sélection des composants, dans des délais serrés, en respectant les objectifs financiers et avec un taux de défaillance réduit.",
        highlights: ["Dynamic Line Rating", "Composants moins chers", "Moins de défaillances"],
      },
      de: {
        title: "Elektronik für Sensoren, die die echte Kapazität von Stromleitungen messen",
        sector: "Energie & Smart Grid",
        summary: "Die Dynamic-Line-Rating-Sensoren von Ampacimon messen in Echtzeit die Kapazität von Hochspannungsleitungen. Dekimo Experts unterstützte Elektronikentwicklung und Bauteilauswahl, bei knappen Fristen, eingehaltenen Kostenzielen und geringerer Ausfallrate.",
        highlights: ["Dynamic Line Rating", "Günstigere Bauteile", "Geringere Ausfallrate"],
      },
      nl: {
        title: "Elektronica voor sensoren die de echte capaciteit van hoogspanningslijnen meten",
        sector: "Energie & smart grid",
        summary: "De Dynamic Line Rating-sensoren van Ampacimon meten in realtime de capaciteit van hoogspanningslijnen. Dekimo Experts ondersteunde de elektronische ontwikkeling en de componentkeuze, binnen een krappe planning, het budget en met een lagere faalgraad.",
        highlights: ["Dynamic Line Rating", "Goedkopere componenten", "Lagere faalgraad"],
      },
    },
    sections: {
      en: [
        { title: H.client.en, body: [
          ["p", "Ampacimon develops innovative Dynamic Line Rating (DLR) systems for transmission and distribution system operators."],
          ["p", "Dynamic Line Rating belongs to the smart grid innovations that actively manage electricity grids. It consists of stand-alone, inductively powered sensors (no batteries) installed on high-voltage lines, wirelessly connected to a remote software platform for data acquisition and analysis. The platform also aggregates third-party information, such as weather forecasts, and its results can be embedded directly into the energy management systems (EMS/SCADA) of utilities’ dispatching centres."],
        ] },
        { title: H.technology.en, body: [
          ["p", "The system continuously monitors the key parameters that influence the maximum thermal capacity of an electrical line: electrical load, temperature, wind speed and solar radiation. It measures the line’s ‘ampacity’, its true real-time maximum capacity, which is usually significantly higher than its design capacity. It can also reliably forecast this capacity up to two days in advance."],
        ] },
        { title: H.did.en, body: [
          ["p", "Dekimo Experts assisted with the electronic development and with selecting suitable, well-performing components at an affordable cost, within a challenging timeline."],
          ["p", "We also implemented some innovative ideas of the Dekimo group, such as the choice of communication antennas on the main signal processing board, which decreased the cost while keeping a similar signal quality. Competing solutions use bulky antennas, which are more expensive and more sensitive to electrical discharges, a real risk to the lifetime of systems in a high-voltage environment."],
        ] },
        { title: H.result.en, body: [
          ["p", "Dekimo Experts helped Ampacimon meet its project objectives in terms of financial targets, knowledge and deadline. Better component selection also improved the reliability of the system, giving the product a lower failure rate without compromising on the requirements or system performance."],
        ] },
      ],
      fr: [
        { title: H.client.fr, body: [
          ["p", "Ampacimon développe des systèmes innovants de Dynamic Line Rating (DLR) pour les gestionnaires de réseaux de transport et de distribution."],
          ["p", "Le Dynamic Line Rating fait partie des innovations « smart grid » qui gèrent activement les réseaux électriques. Il s'agit de capteurs autonomes alimentés par induction (sans batterie), installés sur les lignes haute tension et reliés sans fil à une plateforme logicielle d'acquisition et d'analyse des données. La plateforme intègre aussi des informations externes, comme les prévisions météo, et ses résultats peuvent être intégrés directement dans les systèmes de gestion de l'énergie (EMS/SCADA) des centres de dispatching."],
        ] },
        { title: H.technology.fr, body: [
          ["p", "Le système surveille en continu les paramètres qui déterminent la capacité thermique maximale d'une ligne : charge électrique, température, vitesse du vent et rayonnement solaire. Il mesure l'« ampacité » de la ligne, sa capacité maximale réelle en temps réel, généralement bien supérieure à sa capacité nominale. Il peut aussi prévoir cette capacité de manière fiable jusqu'à deux jours à l'avance."],
        ] },
        { title: H.did.fr, body: [
          ["p", "Dekimo Experts a accompagné le développement électronique et la sélection de composants performants à un coût abordable, dans un calendrier exigeant."],
          ["p", "Nous avons aussi mis en œuvre des idées innovantes du groupe Dekimo, comme le choix des antennes de communication sur la carte principale de traitement du signal, ce qui a réduit les coûts pour une qualité de signal équivalente. Les solutions concurrentes utilisent des antennes encombrantes, plus chères et plus sensibles aux décharges électriques, un vrai risque pour la durée de vie des systèmes en environnement haute tension."],
        ] },
        { title: H.result.fr, body: [
          ["p", "Dekimo Experts a aidé Ampacimon à atteindre ses objectifs en matière de budget, de savoir-faire et de délais. Une meilleure sélection des composants a aussi amélioré la fiabilité du système, avec un taux de défaillance plus faible, sans compromis sur les exigences ni sur les performances."],
        ] },
      ],
      de: [
        { title: H.client.de, body: [
          ["p", "Ampacimon entwickelt innovative Dynamic-Line-Rating-Systeme (DLR) für Übertragungs- und Verteilnetzbetreiber."],
          ["p", "Dynamic Line Rating gehört zu den Smart-Grid-Innovationen, die Stromnetze aktiv steuern. Es besteht aus autarken, induktiv versorgten Sensoren (ohne Batterien) auf Hochspannungsleitungen, die drahtlos mit einer Softwareplattform zur Datenerfassung und -analyse verbunden sind. Die Plattform bezieht auch externe Informationen wie Wetterprognosen ein, und ihre Ergebnisse lassen sich direkt in die Energiemanagementsysteme (EMS/SCADA) der Leitstellen einbinden."],
        ] },
        { title: H.technology.de, body: [
          ["p", "Das System überwacht laufend die Parameter, die die maximale thermische Kapazität einer Leitung bestimmen: Last, Temperatur, Windgeschwindigkeit und Sonneneinstrahlung. Es misst die „Ampacity“ der Leitung, ihre tatsächliche maximale Kapazität in Echtzeit, die meist deutlich über der Auslegungskapazität liegt. Außerdem kann es diese Kapazität bis zu zwei Tage im Voraus zuverlässig vorhersagen."],
        ] },
        { title: H.did.de, body: [
          ["p", "Dekimo Experts unterstützte die Elektronikentwicklung und die Auswahl leistungsfähiger Bauteile zu vertretbaren Kosten, in einem anspruchsvollen Zeitrahmen."],
          ["p", "Wir haben auch innovative Ideen der Dekimo-Gruppe umgesetzt, etwa die Wahl der Kommunikationsantennen auf der Hauptplatine für die Signalverarbeitung. Das senkte die Kosten bei vergleichbarer Signalqualität. Konkurrenzlösungen nutzen sperrige Antennen, die teurer und empfindlicher gegenüber elektrischen Entladungen sind, ein echtes Risiko für die Lebensdauer in einer Hochspannungsumgebung."],
        ] },
        { title: H.result.de, body: [
          ["p", "Dekimo Experts hat Ampacimon geholfen, die Projektziele bei Budget, Know-how und Termin zu erreichen. Eine bessere Bauteilauswahl erhöhte zudem die Zuverlässigkeit: Das Produkt hat eine geringere Ausfallrate, ohne Abstriche bei Anforderungen oder Leistung."],
        ] },
      ],
      nl: [
        { title: H.client.nl, body: [
          ["p", "Ampacimon ontwikkelt innovatieve Dynamic Line Rating-systemen (DLR) voor transmissie- en distributienetbeheerders."],
          ["p", "Dynamic Line Rating hoort bij de smart grid-innovaties die elektriciteitsnetten actief beheren. Het bestaat uit autonome, inductief gevoede sensoren (zonder batterijen) op hoogspanningslijnen, draadloos verbonden met een softwareplatform voor data-acquisitie en -analyse. Het platform verwerkt ook externe informatie, zoals weersvoorspellingen, en de resultaten kunnen rechtstreeks in de energiebeheersystemen (EMS/SCADA) van de dispatchingcentra worden opgenomen."],
        ] },
        { title: H.technology.nl, body: [
          ["p", "Het systeem bewaakt continu de parameters die de maximale thermische capaciteit van een lijn bepalen: belasting, temperatuur, windsnelheid en zonnestraling. Het meet de ‘ampaciteit’ van de lijn, haar echte maximale capaciteit in realtime, die meestal flink hoger ligt dan de ontwerpcapaciteit. Het kan die capaciteit ook betrouwbaar tot twee dagen vooruit voorspellen."],
        ] },
        { title: H.did.nl, body: [
          ["p", "Dekimo Experts ondersteunde de elektronische ontwikkeling en de keuze van goed presterende componenten tegen een betaalbare prijs, binnen een uitdagende planning."],
          ["p", "We pasten ook innovatieve ideeën van de Dekimo-groep toe, zoals de keuze van de communicatieantennes op de hoofdprint voor signaalverwerking. Dat verlaagde de kosten bij een vergelijkbare signaalkwaliteit. Concurrerende oplossingen gebruiken grote antennes, die duurder zijn en gevoeliger voor elektrische ontladingen, een reëel risico voor de levensduur in een hoogspanningsomgeving."],
        ] },
        { title: H.result.nl, body: [
          ["p", "Dekimo Experts hielp Ampacimon de projectdoelen te halen op het vlak van budget, kennis en deadline. Een betere componentkeuze verhoogde ook de betrouwbaarheid: het product heeft een lagere faalgraad, zonder toegevingen op de eisen of de prestaties."],
        ] },
      ],
    },
  },

  bubbleflush: {
    client: "BubbleFlush",
    order: 6,
    logo: "case-logo-bubbleflush.png",
    services: ["Development"],
    card: {
      en: {
        title: "A proof of concept for a detergent-free toilet cleaner",
        sector: "Consumer products",
        summary: "TranZero’s BubbleFlush keeps the toilet clean without aggressive detergents. Dekimo built the proof of concept for the electronics, making sure the product was technically, operationally and financially feasible.",
        highlights: ["50 W from a battery", "Fits a pre-shaped housing", "Built to a target cost"],
      },
      fr: {
        title: "Une preuve de concept pour un nettoyant WC sans détergent",
        sector: "Produits de consommation",
        summary: "Le BubbleFlush de TranZero garde les toilettes propres sans détergents agressifs. Dekimo a réalisé la preuve de concept de l'électronique, en s'assurant que le produit était faisable sur les plans technique, opérationnel et financier.",
        highlights: ["50 W sur batterie", "Intégré dans un boîtier existant", "Conçu pour un coût cible"],
      },
      de: {
        title: "Ein Proof of Concept für einen WC-Reiniger ohne Reinigungsmittel",
        sector: "Konsumgüter",
        summary: "Der BubbleFlush von TranZero hält die Toilette ohne aggressive Reinigungsmittel sauber. Dekimo hat den Proof of Concept der Elektronik umgesetzt und sichergestellt, dass das Produkt technisch, betrieblich und finanziell machbar ist.",
        highlights: ["50 W aus einem Akku", "Passt in ein vorgegebenes Gehäuse", "Auf Zielkosten entwickelt"],
      },
      nl: {
        title: "Een proof of concept voor een toiletreiniger zonder detergent",
        sector: "Consumentenproducten",
        summary: "De BubbleFlush van TranZero houdt het toilet proper zonder agressieve detergenten. Dekimo bouwde de proof of concept van de elektronica en zorgde dat het product technisch, operationeel en financieel haalbaar was.",
        highlights: ["50 W uit een batterij", "Past in een vooraf gevormde behuizing", "Ontworpen op een doelprijs"],
      },
    },
    sections: {
      en: [
        { title: H.client.en, body: [
          ["p", "TranZero is a Dutch company founded to develop the BubbleFlush: an innovative way to keep good toilet hygiene without aggressive detergents that damage the environment. It is made of high-quality materials to last a long time, and the brush is made of natural fibre that is easy to replace. The main objectives were care for the environment, hygiene, practical usability and a reasonable price."],
          ["p", "The idea dates back to 2018, when one of the founders, Dennis, started looking for ways to reduce chemical and plastic waste. In early 2019 he met Hidde. Together they founded TranZero, and the development of the BubbleFlush really took off."],
        ] },
        { title: H.challenge.en, body: [
          ["p", "Going from an idea to a product concept is difficult, and many factors need to be taken into account. TranZero needed help to design the electronics. Our mission was to create the proof of concept and make sure the product specifications were technically, operationally and financially feasible."],
          ["p", "The main technical difficulty was the power architecture and the choice of battery: it has to deliver an immediate and constant power of 50 W for a few seconds, and all electronics need to withstand the heat created during use."],
        ] },
        { title: H.did.en, body: [
          ["p", "To validate the proof of concept quickly, we used demo boards, custom-designed transformers and custom PCBs."],
          ["p", "The product has to be easy and straightforward to operate, so all electronics are safely hidden in the housing, and the battery is easy to detach and fits the product well. The main challenge was to fit all electronics into the pre-shaped housing without overheating."],
          ["p", "Throughout, we kept the financial feasibility in mind. The production cost had to stay under a set price level, including the housing, the electronics and the assembly, or the product would be too expensive to sell."],
        ] },
        { title: H.result.en, body: [
          ["p", "The proof of concept is proven. TranZero is now looking for new partners and started a Kickstarter campaign to begin production."],
        ] },
      ],
      fr: [
        { title: H.client.fr, body: [
          ["p", "TranZero est une entreprise néerlandaise créée pour développer le BubbleFlush : une façon innovante d'assurer une bonne hygiène des toilettes sans détergents agressifs nuisibles à l'environnement. Il est fabriqué avec des matériaux de qualité pour durer, et sa brosse en fibre naturelle se remplace facilement. Les objectifs : respect de l'environnement, hygiène, facilité d'utilisation et prix raisonnable."],
          ["p", "L'idée remonte à 2018, lorsque l'un des fondateurs, Dennis, a commencé à chercher des moyens de réduire les déchets chimiques et plastiques. Début 2019, il a rencontré Hidde. Ensemble, ils ont fondé TranZero, et le développement du BubbleFlush a vraiment démarré."],
        ] },
        { title: H.challenge.fr, body: [
          ["p", "Passer d'une idée à un concept de produit est difficile, et de nombreux facteurs entrent en jeu. TranZero avait besoin d'aide pour concevoir l'électronique. Notre mission : réaliser la preuve de concept et vérifier que les spécifications étaient faisables sur les plans technique, opérationnel et financier."],
          ["p", "La principale difficulté technique était l'architecture d'alimentation et le choix de la batterie : elle doit fournir une puissance immédiate et constante de 50 W pendant quelques secondes, et toute l'électronique doit résister à la chaleur produite à l'usage."],
        ] },
        { title: H.did.fr, body: [
          ["p", "Pour valider rapidement la preuve de concept, nous avons utilisé des cartes de démonstration, des transformateurs conçus sur mesure et des PCB spécifiques."],
          ["p", "Le produit doit être simple à utiliser : toute l'électronique est cachée en toute sécurité dans le boîtier, et la batterie se détache facilement tout en s'intégrant bien au produit. Le principal défi était de loger toute l'électronique dans le boîtier préformé sans surchauffe."],
          ["p", "Nous avons gardé la faisabilité financière à l'esprit tout au long du projet. Le coût de production devait rester sous un prix fixé, boîtier, électronique et assemblage compris, sans quoi le produit aurait été trop cher pour se vendre."],
        ] },
        { title: H.result.fr, body: [
          ["p", "La preuve de concept est validée. TranZero recherche maintenant de nouveaux partenaires et a lancé une campagne Kickstarter pour démarrer la production."],
        ] },
      ],
      de: [
        { title: H.client.de, body: [
          ["p", "TranZero ist ein niederländisches Unternehmen, das gegründet wurde, um den BubbleFlush zu entwickeln: eine innovative Lösung für gute Toilettenhygiene ohne aggressive, umweltschädliche Reinigungsmittel. Er besteht aus hochwertigen, langlebigen Materialien, und die Bürste aus Naturfasern ist leicht austauschbar. Die Ziele: Umweltschutz, Hygiene, praktische Handhabung und ein vernünftiger Preis."],
          ["p", "Die Idee stammt aus dem Jahr 2018, als einer der Gründer, Dennis, nach Wegen suchte, Chemie- und Plastikmüll zu reduzieren. Anfang 2019 lernte er Hidde kennen. Gemeinsam gründeten sie TranZero, und die Entwicklung des BubbleFlush nahm Fahrt auf."],
        ] },
        { title: H.challenge.de, body: [
          ["p", "Der Weg von der Idee zum Produktkonzept ist schwierig, und viele Faktoren spielen eine Rolle. TranZero brauchte Unterstützung bei der Elektronik. Unsere Aufgabe: den Proof of Concept erstellen und sicherstellen, dass die Spezifikationen technisch, betrieblich und finanziell machbar sind."],
          ["p", "Die größte technische Schwierigkeit waren die Stromversorgung und die Wahl des Akkus: Er muss für einige Sekunden sofort und konstant 50 W liefern, und die gesamte Elektronik muss der Wärme im Betrieb standhalten."],
        ] },
        { title: H.did.de, body: [
          ["p", "Um den Proof of Concept schnell zu validieren, haben wir Demoboards, eigens entworfene Transformatoren und kundenspezifische Leiterplatten eingesetzt."],
          ["p", "Das Produkt muss einfach zu bedienen sein: Die gesamte Elektronik ist sicher im Gehäuse verborgen, und der Akku lässt sich leicht abnehmen und sitzt passgenau. Die größte Herausforderung war, die gesamte Elektronik ohne Überhitzung in das vorgeformte Gehäuse zu bringen."],
          ["p", "Dabei hatten wir stets die finanzielle Machbarkeit im Blick. Die Herstellkosten mussten unter einem festgelegten Preis bleiben, inklusive Gehäuse, Elektronik und Montage, sonst wäre das Produkt zu teuer gewesen."],
        ] },
        { title: H.result.de, body: [
          ["p", "Der Proof of Concept ist erbracht. TranZero sucht jetzt neue Partner und hat eine Kickstarter-Kampagne gestartet, um die Produktion aufzunehmen."],
        ] },
      ],
      nl: [
        { title: H.client.nl, body: [
          ["p", "TranZero is een Nederlands bedrijf, opgericht om de BubbleFlush te ontwikkelen: een innovatieve manier om het toilet hygiënisch te houden zonder agressieve, milieubelastende detergenten. Hij is gemaakt van hoogwaardige materialen die lang meegaan, en de borstel van natuurlijke vezels is makkelijk te vervangen. De doelen: zorg voor het milieu, hygiëne, gebruiksgemak en een redelijke prijs."],
          ["p", "Het idee dateert van 2018, toen een van de oprichters, Dennis, op zoek ging naar manieren om chemisch en plastic afval te verminderen. Begin 2019 leerde hij Hidde kennen. Samen richtten ze TranZero op, en de ontwikkeling van de BubbleFlush kwam echt op gang."],
        ] },
        { title: H.challenge.nl, body: [
          ["p", "Van een idee naar een productconcept gaan is moeilijk, en er spelen veel factoren mee. TranZero had hulp nodig bij het ontwerp van de elektronica. Onze opdracht: de proof of concept maken en nagaan of de specificaties technisch, operationeel en financieel haalbaar waren."],
          ["p", "De grootste technische moeilijkheid was de voedingsarchitectuur en de keuze van de batterij: die moet enkele seconden lang onmiddellijk en constant 50 W leveren, en alle elektronica moet de warmte tijdens het gebruik verdragen."],
        ] },
        { title: H.did.nl, body: [
          ["p", "Om de proof of concept snel te valideren, gebruikten we demoborden, op maat ontworpen transformatoren en eigen PCB's."],
          ["p", "Het product moet eenvoudig te bedienen zijn: alle elektronica zit veilig verborgen in de behuizing, en de batterij is makkelijk los te nemen en past goed in het product. De grootste uitdaging was alle elektronica in de vooraf gevormde behuizing te krijgen zonder oververhitting."],
          ["p", "We hielden de financiële haalbaarheid altijd voor ogen. De productiekost moest onder een vaste prijs blijven, inclusief behuizing, elektronica en assemblage, anders zou het product te duur zijn om te verkopen."],
        ] },
        { title: H.result.nl, body: [
          ["p", "De proof of concept is bewezen. TranZero zoekt nu nieuwe partners en startte een Kickstarter-campagne om de productie op te starten."],
        ] },
      ],
    },
  },
  jabbla: {
    client: "Jabbla",
    order: 7,
    image: "case-jabbla-vibe.jpg",
    imageAlt: "Exploded view of the Jabbla Vibe speech computer",
    services: ["Product design", "Development"],
    card: {
      en: {
        title: "A wearable speech computer that gives people a voice",
        sector: "Assistive technology",
        summary: "Jabbla creates communication tools for people with speech impairments. For the Jabbla Vibe, Pars Pro Toto did the product design and strategic research, and Dekimo the electronics design and integration.",
        highlights: ["10” dual-screen design", "Built-in camera", "Durable and easy to repair"],
      },
      fr: {
        title: "Un ordinateur de communication portable qui donne une voix",
        sector: "Technologies d'assistance",
        summary: "Jabbla crée des outils de communication pour les personnes ayant des troubles de la parole. Pour le Jabbla Vibe, Pars Pro Toto a réalisé le design produit et la recherche stratégique, et Dekimo la conception et l'intégration de l'électronique.",
        highlights: ["Double écran de 10”", "Caméra intégrée", "Durable et facile à réparer"],
      },
      de: {
        title: "Ein tragbarer Sprachcomputer, der Menschen eine Stimme gibt",
        sector: "Unterstützende Technologie",
        summary: "Jabbla entwickelt Kommunikationshilfen für Menschen mit Sprachbeeinträchtigungen. Beim Jabbla Vibe stammen Produktdesign und strategische Forschung von Pars Pro Toto, Elektronikdesign und Integration von Dekimo.",
        highlights: ["10-Zoll-Dual-Screen-Design", "Integrierte Kamera", "Langlebig und leicht zu reparieren"],
      },
      nl: {
        title: "Een draagbare spraakcomputer die mensen een stem geeft",
        sector: "Ondersteunende technologie",
        summary: "Jabbla maakt communicatiehulpmiddelen voor mensen met een spraakbeperking. Voor de Jabbla Vibe deed Pars Pro Toto het productontwerp en het strategisch onderzoek, en Dekimo het elektronicaontwerp en de integratie.",
        highlights: ["10”-ontwerp met dubbel scherm", "Ingebouwde camera", "Duurzaam en makkelijk te herstellen"],
      },
    },
    sections: {
      en: [
        { title: H.client.en, body: [
          ["p", "Jabbla creates specialized communication tools that give a voice to individuals with speech impairments. These are not mass-produced devices, but carefully crafted solutions tailored to unique user needs and budget constraints."],
        ] },
        { title: H.did.en, body: [
          ["p", "The Jabbla project is a vivid example of the collaboration between Dekimo and Pars Pro Toto, where advanced engineering and meaningful product design come together to empower people with speech disorders."],
          ["li", "Product design and strategic research by Pars Pro Toto"],
          ["li", "Electronics design and integration by Dekimo"],
        ] },
        { title: H.product.en, body: [
          ["p", "The Jabbla Vibe is a mobile, wearable speech computer featuring a 10” touchscreen. Its innovative dual-screen design enables bystanders to follow conversations in real time, promoting engagement and eye contact. The Vibe’s sleek, unobtrusive design removes stigmas and a built-in camera allows users to capture and share moments effortlessly."],
          ["p", "Durability and serviceability were key design criteria, crucial for a product with limited production runs and a high purchase price. Made with sustainable materials, it includes recyclable components and is easy to repair, ensuring long-term usability."],
        ] },
      ],
      fr: [
        { title: H.client.fr, body: [
          ["p", "Jabbla crée des outils de communication spécialisés qui donnent une voix aux personnes ayant des troubles de la parole. Il ne s'agit pas d'appareils produits en masse, mais de solutions soigneusement conçues, adaptées aux besoins de chaque utilisateur et à son budget."],
        ] },
        { title: H.did.fr, body: [
          ["p", "Le projet Jabbla illustre bien la collaboration entre Dekimo et Pars Pro Toto : une ingénierie de pointe et un design produit porteur de sens, réunis pour aider les personnes ayant des troubles de la parole."],
          ["li", "Design produit et recherche stratégique par Pars Pro Toto"],
          ["li", "Conception et intégration de l'électronique par Dekimo"],
        ] },
        { title: H.product.fr, body: [
          ["p", "Le Jabbla Vibe est un ordinateur de communication mobile et portable, doté d'un écran tactile de 10”. Grâce à son double écran innovant, l'entourage peut suivre la conversation en temps réel, ce qui favorise l'échange et le contact visuel. Son design fin et discret efface la stigmatisation, et une caméra intégrée permet de capturer et de partager facilement des moments."],
          ["p", "La durabilité et la facilité d'entretien étaient des critères de conception essentiels pour un produit fabriqué en petites séries et vendu à un prix élevé. Fabriqué avec des matériaux durables, il contient des composants recyclables et se répare facilement, ce qui garantit une utilisation à long terme."],
        ] },
      ],
      de: [
        { title: H.client.de, body: [
          ["p", "Jabbla entwickelt spezialisierte Kommunikationshilfen, die Menschen mit Sprachbeeinträchtigungen eine Stimme geben. Dabei handelt es sich nicht um Massenprodukte, sondern um sorgfältig konzipierte Lösungen, die individuell auf die Bedürfnisse und finanziellen Möglichkeiten der Nutzer abgestimmt sind."],
        ] },
        { title: H.did.de, body: [
          ["p", "Ein anschauliches Beispiel für die Zusammenarbeit zwischen Dekimo und Pars Pro Toto ist das Jabbla-Projekt, bei dem fortschrittliche Technik und sinnvolles Produktdesign zusammenkommen, um Menschen mit Sprachstörungen zu unterstützen."],
          ["li", "Das Produktdesign und die strategische Forschung stammen von Pars Pro Toto."],
          ["li", "Das Elektronikdesign und die Integration wurden von Dekimo umgesetzt."],
        ] },
        { title: H.product.de, body: [
          ["p", "Der Jabbla Vibe ist ein mobiler, tragbarer Sprachcomputer mit einem 10-Zoll-Touchscreen. Sein innovatives Dual-Screen-Design ermöglicht es Umstehenden, Gespräche in Echtzeit zu verfolgen, was die Interaktion und den Blickkontakt fördert. Das schlanke, unauffällige Design des Vibe beseitigt Stigmatisierungen und eine integrierte Kamera ermöglicht es den Benutzern, Momente mühelos festzuhalten und zu teilen."],
          ["p", "Langlebigkeit und Wartungsfreundlichkeit waren wichtige Designkriterien, die für ein Produkt mit begrenzter Produktionsauflage und hohem Kaufpreis entscheidend waren. Er besteht aus nachhaltigen Materialien, enthält recycelbare Komponenten und ist leicht zu reparieren, was eine langfristige Nutzbarkeit gewährleistet."],
        ] },
      ],
      nl: [
        { title: H.client.nl, body: [
          ["p", "Jabbla maakt gespecialiseerde communicatiehulpmiddelen die mensen met een spraakbeperking een stem geven. Het zijn geen massaproducten, maar zorgvuldig ontworpen oplossingen, afgestemd op de noden en het budget van elke gebruiker."],
        ] },
        { title: H.did.nl, body: [
          ["p", "Het Jabbla-project is een sprekend voorbeeld van de samenwerking tussen Dekimo en Pars Pro Toto, waarin geavanceerde engineering en betekenisvol productontwerp samenkomen om mensen met een spraakstoornis te ondersteunen."],
          ["li", "Productontwerp en strategisch onderzoek door Pars Pro Toto"],
          ["li", "Elektronicaontwerp en integratie door Dekimo"],
        ] },
        { title: H.product.nl, body: [
          ["p", "De Jabbla Vibe is een mobiele, draagbare spraakcomputer met een aanraakscherm van 10”. Dankzij het innovatieve ontwerp met dubbel scherm kunnen omstaanders het gesprek in realtime volgen, wat betrokkenheid en oogcontact bevordert. Het slanke, onopvallende ontwerp van de Vibe neemt stigma's weg, en met een ingebouwde camera leggen gebruikers moeiteloos momenten vast en delen ze die."],
          ["p", "Duurzaamheid en onderhoudsgemak waren belangrijke ontwerpcriteria, cruciaal voor een product met beperkte productieaantallen en een hoge aankoopprijs. Het is gemaakt van duurzame materialen, bevat recycleerbare onderdelen en is makkelijk te herstellen, wat een lange levensduur garandeert."],
        ] },
      ],
    },
  },
};
