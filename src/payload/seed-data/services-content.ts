/**
 * Service detail content, from dekimo.com/solutions (captured 2026-12-05).
 * EN: dekimo.com wording. FR / DE: dekimo.com's own translations where they exist
 * (titles, one-line descriptions, intros); detail points and the remaining gaps,
 * and all of NL, were translated by Claude and need review by Dekimo.
 * Arrays line up by position across languages.
 */

export type ServiceContent = {
  headline: string;
  intro: string;
  facts: { value: string; label: string }[];
  capabilities: { label: string; description: string; points: string[] }[];
  links: { label: string; href: string }[];
};
type Lang = "en" | "fr" | "de" | "nl";

const BGEMC = "https://www.bgemc.com";
const PROTOWEB = "https://protoweb.dekimo.com/pricerequest";
const PPT = "https://parsprototo.be/";

export const serviceContent: Record<string, Record<Lang, ServiceContent>> = {
  "product-design": {
    en: {
      headline: "Electronics meets product design",
      intro:
        "We recently partnered with Pars Pro Toto, a multidisciplinary industrial product development and innovation agency, to provide a more holistic approach to our product development and innovation.\n\nWhether you’re developing a new product or upgrading your existing portfolio, the goal is the same: to stay strategically ahead. How? Through meaningful product design, creating products that are functionally superior and elevate your brand. As a partner, Pars Pro Toto guides the process of design step by step. They research existing market solutions, identify opportunities for improvement and most importantly gather insights directly from the target audience.\n\nTogether with Pars Pro Toto, we focus on projects where electronics and product design meet. By combining our strengths early in the process, we ensure better integration between design and electronics, resulting in products that are both technically robust and user-centered.",
      facts: [],
      capabilities: [
        { label: "Strategic advice", description: "Design briefing is an essential part of the process. What exactly needs to be achieved? Which aspects should be addressed: functionality, technology, user-friendliness or sustainability? What are the ambitions? Pars Pro Toto explores these questions using tools like focus groups, IoT workshops, trend watching, feasibility studies and brainstorming sessions.", points: [] },
        { label: "Analysis", description: "How do you stand out at the end of an innovation process? By starting with a strong insight early on. Pars Pro Toto conducts a thorough analysis with one clear goal: to define a detailed package of requirements that will make a real difference. Does the product meet user demands? Is it technically feasible? Is it within budget? Is it sustainable? Without this step, it is impossible to move forward with confidence.", points: [] },
        { label: "Concept development", description: "Pars Pro Toto translates insights into design concepts. Through sketching, early prototyping and pricing assessments, they shape and refine ideas into a direction that can be tested and validated. Once a concept is confirmed, they move into detailed design and engineering.", points: [] },
        { label: "Engineering", description: "Engineering turns the concept into a manufacturable product. Pars Pro Toto uses CAD, 3D prototypes, rendering or VR to develop a working prototype. They ensure that it still meets all predefined requirements and define the manufacturing processes and components needed.", points: [] },
        { label: "Production", description: "Pars Pro Toto delivers production-ready files, manufacturing instructions and supports quality control. They collaborate with in-house or external suppliers to ensure smooth and successful production.", points: [] },
      ],
      links: [{ label: "Discover all of Pars Pro Toto's services", href: PPT }],
    },
    fr: {
      headline: "Quand l'électronique rencontre le design produit",
      intro:
        "Nous avons récemment établi un partenariat avec Pars Pro Toto, une agence pluridisciplinaire spécialisée dans le design industriel et l'innovation, pour une approche plus globale du développement de produits et de l'innovation.\n\nQue vous développiez un nouveau produit ou que vous renouveliez votre gamme existante, l'objectif est le même : garder une longueur d'avance stratégique. Comment ? Grâce à un design produit porteur de sens, qui crée des produits fonctionnellement supérieurs et valorise votre marque. En tant que partenaire, Pars Pro Toto accompagne le processus de design étape par étape. L'agence étudie les solutions existantes sur le marché, identifie les possibilités d'amélioration et, surtout, recueille des enseignements directement auprès du public cible.\n\nAvec Pars Pro Toto, nous nous concentrons sur les projets où l'électronique et le design produit se rencontrent. En combinant nos forces dès le début du processus, nous assurons une meilleure intégration entre design et électronique, pour des produits à la fois techniquement robustes et centrés sur l'utilisateur.",
      facts: [],
      capabilities: [
        { label: "Conseil stratégique", description: "Le briefing de design est une étape essentielle du processus. Que faut-il atteindre exactement ? Quels aspects aborder : fonctionnalité, technologie, convivialité ou durabilité ? Quelles sont les ambitions ? Pars Pro Toto explore ces questions à l'aide d'outils comme les groupes de discussion, les ateliers IoT, la veille des tendances, les études de faisabilité et les séances de brainstorming.", points: [] },
        { label: "Analyse", description: "Comment se démarquer à l'issue d'un processus d'innovation ? En partant tôt d'une idée forte. Pars Pro Toto mène une analyse approfondie avec un objectif clair : définir un cahier des charges détaillé qui fait réellement la différence. Le produit répond-il aux attentes des utilisateurs ? Est-il techniquement réalisable ? Respecte-t-il le budget ? Est-il durable ? Sans cette étape, impossible d'avancer en toute confiance.", points: [] },
        { label: "Développement de concepts", description: "Pars Pro Toto traduit les enseignements en concepts de design. Par le croquis, le prototypage précoce et l'estimation des coûts, les idées sont affinées en une direction qui peut être testée et validée. Une fois le concept validé, l'agence passe au design détaillé et à l'ingénierie.", points: [] },
        { label: "Ingénierie", description: "L'ingénierie transforme le concept en un produit fabricable. Pars Pro Toto utilise la CAO, les prototypes 3D, le rendu ou la VR pour développer un prototype fonctionnel. L'agence vérifie qu'il répond toujours à toutes les exigences définies et détermine les procédés de fabrication et les composants nécessaires.", points: [] },
        { label: "Production", description: "Pars Pro Toto livre des fichiers prêts pour la production et des instructions de fabrication, et soutient le contrôle qualité, en collaboration avec des fournisseurs internes ou externes.", points: [] },
      ],
      links: [{ label: "Découvrir tous les services de Pars Pro Toto", href: PPT }],
    },
    de: {
      headline: "Elektronik trifft Produktdesign",
      intro:
        "Wir sind stolz darauf, kürzlich eine Partnerschaft mit der multidisziplinären Agentur Pars Pro Toto für industrielle Produktentwicklung und Innovation eingegangen zu sein. Damit verfolgen wir einen umfassenderen Ansatz für unsere Produktentwicklung und Innovation.\n\nGanz gleich, ob Sie ein neues Produkt entwickeln oder Ihr bestehendes Portfolio aktualisieren möchten – das Ziel ist immer dasselbe: strategisch vorne zu bleiben. Wie? Durch sinnvolles Produktdesign, das funktional überlegene Produkte hervorbringt und Ihre Marke aufwertet. Als Partner begleitet Pars Pro Toto den Designprozess Schritt für Schritt. Das Unternehmen recherchiert bestehende Marktlösungen, identifiziert Verbesserungsmöglichkeiten und sammelt vor allem Erkenntnisse direkt von der Zielgruppe.\n\nGemeinsam mit Pars Pro Toto konzentrieren wir uns auf Projekte, bei denen Elektronik und Produktdesign aufeinandertreffen. Durch die frühzeitige Bündelung unserer Stärken sorgen wir für eine bessere Integration von Design und Elektronik, was zu Produkten führt, die sowohl technisch robust als auch benutzerorientiert sind.",
      facts: [],
      capabilities: [
        { label: "Strategische Beratung", description: "Das Design-Briefing ist ein wesentlicher Bestandteil des Prozesses. Was genau soll erreicht werden? Welche Aspekte sollten berücksichtigt werden: Funktionalität, Technologie, Benutzerfreundlichkeit oder Nachhaltigkeit? Was sind die Ziele? Pars Pro Toto untersucht diese Fragen mithilfe von Tools wie Fokusgruppen, IoT-Workshops, Trendbeobachtung, Machbarkeitsstudien und Brainstorming-Sitzungen.", points: [] },
        { label: "Analyse", description: "Wie hebt man sich am Ende eines Innovationsprozesses von anderen ab? Indem man frühzeitig mit einer fundierten Erkenntnis beginnt. Pars Pro Toto führt eine gründliche Analyse mit einem klaren Ziel durch: die Definition eines detaillierten Anforderungspakets, welches einen echten Unterschied macht. Entspricht das Produkt den Anforderungen der Nutzer? Ist es technisch realisierbar? Liegt es im Budget? Ist es nachhaltig? Ohne diesen Schritt ist es unmöglich, mit Zuversicht voranzuschreiten.", points: [] },
        { label: "Konzeptentwicklung", description: "In dieser Phase setzt Pars Pro Toto Erkenntnisse in Designkonzepte um. Durch Skizzieren, frühzeitiges Prototyping und Preisbewertungen formen und verfeinern sie Ideen zu einer Richtung, die getestet und validiert werden kann. Sobald ein Konzept bestätigt ist, beginnen sie mit der detaillierten Konstruktion und Entwicklung.", points: [] },
        { label: "Entwicklung", description: "Die Ingenieurabteilung setzt das Konzept in ein herstellbares Produkt um. Pars Pro Toto nutzt CAD, 3D-Prototypen, Rendering oder VR, um einen funktionierenden Prototyp zu entwickeln. Dabei wird sichergestellt, dass dieser weiterhin alle vordefinierten Anforderungen erfüllt und die erforderlichen Fertigungsprozesse und Komponenten werden festgelegt.", points: [] },
        { label: "Produktion", description: "Pars Pro Toto liefert produktionsfertige Dateien, Fertigungsanweisungen und unterstützt die Qualitätskontrolle. Das Unternehmen arbeitet mit internen oder externen Lieferanten zusammen, um eine reibungslose und erfolgreiche Produktion zu gewährleisten.", points: [] },
      ],
      links: [{ label: "Alle Leistungen von Pars Pro Toto entdecken", href: PPT }],
    },
    nl: {
      headline: "Waar elektronica en productontwerp samenkomen",
      intro:
        "We zijn onlangs een partnerschap aangegaan met Pars Pro Toto, een multidisciplinair bureau voor industriële productontwikkeling en innovatie, voor een meer holistische aanpak van productontwikkeling en innovatie.\n\nOf u nu een nieuw product ontwikkelt of uw bestaande portfolio vernieuwt, het doel blijft hetzelfde: strategisch voorop blijven. Hoe? Met betekenisvol productontwerp, dat producten oplevert die functioneel beter zijn en uw merk versterken. Als partner begeleidt Pars Pro Toto het ontwerpproces stap voor stap. Het bureau onderzoekt bestaande oplossingen op de markt, ziet kansen voor verbetering en haalt vooral inzichten rechtstreeks bij de doelgroep.\n\nSamen met Pars Pro Toto richten we ons op projecten waar elektronica en productontwerp samenkomen. Door onze sterktes vroeg in het proces te combineren, zorgen we voor een betere integratie tussen ontwerp en elektronica, met producten die technisch robuust én gebruikersgericht zijn.",
      facts: [],
      capabilities: [
        { label: "Strategisch advies", description: "De designbriefing is een essentieel onderdeel van het proces. Wat moet er precies bereikt worden? Welke aspecten komen aan bod: functionaliteit, technologie, gebruiksvriendelijkheid of duurzaamheid? Wat zijn de ambities? Pars Pro Toto onderzoekt die vragen met tools zoals focusgroepen, IoT-workshops, trendwatching, haalbaarheidsstudies en brainstormsessies.", points: [] },
        { label: "Analyse", description: "Hoe val je op aan het einde van een innovatieproces? Door vroeg te starten met een sterk inzicht. Pars Pro Toto voert een grondige analyse uit met één duidelijk doel: een gedetailleerd pakket van eisen opstellen dat echt het verschil maakt. Voldoet het product aan de wensen van de gebruikers? Is het technisch haalbaar? Past het binnen het budget? Is het duurzaam? Zonder deze stap kun je niet met vertrouwen verder.", points: [] },
        { label: "Conceptontwikkeling", description: "Pars Pro Toto vertaalt inzichten naar ontwerpconcepten. Met schetsen, vroege prototypes en kostenramingen worden ideeën verfijnd tot een richting die getest en gevalideerd kan worden. Zodra een concept bevestigd is, gaat het bureau over naar het detailontwerp en de engineering.", points: [] },
        { label: "Engineering", description: "Engineering maakt van het concept een maakbaar product. Pars Pro Toto gebruikt CAD, 3D-prototypes, rendering of VR om een werkend prototype te ontwikkelen. Het bureau zorgt ervoor dat het nog altijd aan alle vooraf bepaalde eisen voldoet en legt de nodige productieprocessen en componenten vast.", points: [] },
        { label: "Productie", description: "Pars Pro Toto levert productieklare bestanden en productie-instructies en ondersteunt de kwaliteitscontrole, in samenwerking met interne of externe leveranciers.", points: [] },
      ],
      links: [{ label: "Ontdek alle diensten van Pars Pro Toto", href: PPT }],
    },
  },

  development: {
    en: {
      headline: "Activities covered by our development teams",
      intro:
        "We develop applications for PC-platforms, embedded software, micro-controllers and PICs, FPGA apps in VHDL, electronic design (digital and analog), advanced PCB routing and mechatronics.",
      facts: [{ value: "30+", label: "years of experience in PCB design" }],
      capabilities: [
        { label: "Software development", description: "Dekimo develops applications ranging from technical areas such as hardware monitoring up to complex administrative tools with advanced GUI design.", points: ["Software for Windows platforms (Microsoft .NET, Java SE)", "Drivers for Windows and Linux platforms", "Component based development", "Web technology, server side and client side", "Database design & interfacing (SQL Server, Oracle, PostgreSQL)"] },
        { label: "PCB board design and prototyping", description: "Routing and prototyping of printed circuit boards. From small single sided PCBs up to very complex multilayer designs.", points: ["Schematic capture", "PCB layout", "Interactive and autorouting", "Component selection and evaluation", "Prototyping and pre-production series"] },
        { label: "Embedded software development", description: "Embedded systems have become very important today as they control many of the common devices we use.", points: ["Embedded Linux (drivers and applications)", "Real-time MCU and DSP applications", "Drivers and applications for specific RTOS", "Automotive development", "Mainly written in C/C++ and assembler"] },
        { label: "FPGA & CPLD code development", description: "FPGA & CPLD technology has become one of the workhorses of embedded digital design.", points: ["Xilinx, Altera (now Intel), Lattice", "VHDL design, simulation and synthesis", "Verilog", "FPGA & CPLD implementation", "Design debugging and verification"] },
        { label: "Mechanical engineering", description: "The missing link between electronics and mechanics.", points: ["CNC milling and engraving", "Custom housing proto and manufacturing", "Unit assembly and testing", "19″ panel design", "3D printing and stereolithography"] },
        { label: "Electronic design", description: "Electronics is more and more a digital place, but sometimes pure analogue solutions are needed.", points: ["Analogue electronics", "Digital electronics", "Power electronics", "Wireless communication standards"] },
        { label: "On-site PCB design", description: "Dekimo has over 30 years of experience in developing PCB designs for customers. Our PCB engineers can also work at the customer's premises for a certain period.", points: ["Circuit design discussed face to face", "Technology decisions made on the spot", "Interfacing with mechanical design checked thoroughly", "Complex multilayer PCBs, microvias, blind & buried vias", "Impedance controlled high-speed digital design"] },
      ],
      links: [{ label: "Order PCBA prototypes on Protoweb", href: PROTOWEB }],
    },
    fr: {
      headline: "Activités couvertes par nos équipes de développement",
      intro:
        "Nous développons des applications pour plateformes PC, des logiciels embarqués, des microcontrôleurs et PIC, des applications FPGA en VHDL, de la conception électronique (numérique et analogique), du routage PCB avancé et de la mécatronique.",
      facts: [{ value: "30+", label: "ans d'expérience en conception de PCB" }],
      capabilities: [
        { label: "Développement logiciel", description: "Dekimo développe des applications allant des domaines techniques comme le monitoring hardware jusqu'à des outils administratifs complexes avec interface graphique évoluée.", points: ["Logiciels pour plateformes Windows (Microsoft .NET, Java SE)", "Pilotes pour Windows et Linux", "Développement à base de composants", "Technologies web, côté serveur et côté client", "Conception de bases de données et interfaçage (SQL Server, Oracle, PostgreSQL)"] },
        { label: "Conception de PCB & Prototypage", description: "Routage et prototypage de circuits imprimés. Du petit PCB simple couche au design multicouche très complexe.", points: ["Saisie de schémas", "Layout de PCB", "Routage interactif et automatique", "Sélection et évaluation de composants", "Prototypes et présérie"] },
        { label: "Développement logiciel embarqué", description: "Les systèmes embarqués sont devenus très importants aujourd'hui et contrôlent la plupart des appareils que nous utilisons quotidiennement.", points: ["Linux embarqué (pilotes et applications)", "Applications temps réel MCU et DSP", "Pilotes et applications pour RTOS spécifiques", "Développement automobile", "Principalement en C/C++ et assembleur"] },
        { label: "Développement de code FPGA & CPLD", description: "La technologie FPGA & CPLD est devenue l'un des chevaux de trait des designs numériques embarqués.", points: ["Xilinx, Altera (désormais Intel), Lattice", "Conception, simulation et synthèse VHDL", "Verilog", "Implémentation FPGA & CPLD", "Débogage et vérification de designs"] },
        { label: "Ingénierie Mécanique", description: "Le lien manquant entre l'électronique et la mécanique.", points: ["Fraisage et gravure CNC", "Prototypes et fabrication de boîtiers sur mesure", "Assemblage et test d'unités", "Conception de panneaux 19″", "Impression 3D et stéréolithographie"] },
        { label: "Conception électronique", description: "L'électronique est de plus en plus numérique, mais des solutions purement analogiques sont parfois nécessaires.", points: ["Électronique analogique", "Électronique numérique", "Électronique de puissance", "Normes de communication sans fil"] },
        { label: "Conception de PCB sur site", description: "Dekimo a plus de 30 ans d'expérience dans la conception de PCB pour ses clients. Nos ingénieurs PCB peuvent aussi travailler chez le client pendant une période donnée.", points: ["Conception de circuits discutée en face à face", "Choix technologiques pris sur place", "Interface avec la conception mécanique vérifiée en détail", "PCB multicouches complexes, microvias, vias borgnes et enterrés", "Conception numérique rapide à impédance contrôlée"] },
      ],
      links: [{ label: "Commander des prototypes PCBA sur Protoweb", href: PROTOWEB }],
    },
    de: {
      headline: "Von unseren Entwicklungsteams abgedeckte Tätigkeiten",
      intro:
        "Wir entwickeln Anwendungen für PC-Plattformen, Embedded Software, Mikrocontroller und PICs, FPGA-Anwendungen in VHDL, Elektronikdesign (digital und analog), anspruchsvolles PCB-Routing und Mechatronik.",
      facts: [{ value: "30+", label: "Jahre Erfahrung im PCB-Design" }],
      capabilities: [
        { label: "Softwareentwicklung", description: "Dekimo entwickelt Anwendungen, die von technischen Bereichen wie Hardwareüberwachung bis hin zu komplexen Verwaltungstools mit fortschrittlichem GUI-Design reichen.", points: ["Software für Windows-Plattformen (Microsoft .NET, Java SE)", "Treiber für Windows- und Linux-Plattformen", "Komponentenbasierte Entwicklung", "Webtechnologie, server- und clientseitig", "Datenbankdesign und -anbindung (SQL Server, Oracle, PostgreSQL)"] },
        { label: "Leiterplattendesign und Prototyping", description: "Entflechtung und Prototyping von Leiterplatten. Von kleinen einseitigen Leiterplatten bis hin zu sehr komplexen mehrlagigen Designs.", points: ["Schaltplanerfassung", "PCB-Layout", "Interaktives und automatisches Routing", "Bauteilauswahl und -bewertung", "Prototypen und Vorserien"] },
        { label: "Embedded Softwareentwicklung", description: "Embedded Systeme sind heute sehr wichtig geworden, da sie viele der von uns benutzten Geräte steuern.", points: ["Embedded Linux (Treiber und Anwendungen)", "Echtzeit-Anwendungen für MCU und DSP", "Treiber und Anwendungen für spezifische RTOS", "Automobilentwicklung", "Überwiegend in C/C++ und Assembler"] },
        { label: "FPGA & CPLD Code-Entwicklung", description: "Die FPGA- und CPLD-Technologie hat sich zu einem der Arbeitstiere des eingebetteten digitalen Designs entwickelt.", points: ["Xilinx, Altera (jetzt Intel), Lattice", "VHDL-Design, -Simulation und -Synthese", "Verilog", "FPGA- & CPLD-Implementierung", "Debugging und Verifikation von Designs"] },
        { label: "Maschinenbau", description: "Das fehlende Bindeglied zwischen Elektronik und Mechanik.", points: ["CNC-Fräsen und -Gravieren", "Prototypen und Fertigung kundenspezifischer Gehäuse", "Montage und Prüfung von Baugruppen", "19″-Paneldesign", "3D-Druck und Stereolithografie"] },
        { label: "Elektronik Design", description: "Die Elektronik ist mehr und mehr ein digitaler Bereich, aber manchmal werden auch rein analoge Lösungen benötigt.", points: ["Analogelektronik", "Digitalelektronik", "Leistungselektronik", "Drahtlose Kommunikationsstandards"] },
        { label: "PCB-Design vor Ort", description: "Dekimo hat über 30 Jahre Erfahrung in der Entwicklung von PCB-Designs für Kunden. Unsere PCB-Ingenieure können auch für eine bestimmte Zeit beim Kunden vor Ort arbeiten.", points: ["Schaltungsdesign im direkten Gespräch", "Technologieentscheidungen direkt vor Ort", "Gründliche Prüfung der Schnittstelle zur Mechanik", "Komplexe Multilayer-PCBs, Microvias, Blind & Buried Vias", "Impedanzkontrolliertes High-Speed-Digitaldesign"] },
      ],
      links: [{ label: "PCBA-Prototypen über Protoweb bestellen", href: PROTOWEB }],
    },
    nl: {
      headline: "Activiteiten van onze ontwikkelteams",
      intro:
        "We ontwikkelen applicaties voor pc-platformen, embedded software, microcontrollers en PIC's, FPGA-toepassingen in VHDL, elektronisch ontwerp (digitaal en analoog), geavanceerde PCB-routing en mechatronica.",
      facts: [{ value: "30+", label: "jaar ervaring in PCB-ontwerp" }],
      capabilities: [
        { label: "Softwareontwikkeling", description: "Dekimo ontwikkelt applicaties van technische toepassingen zoals hardwaremonitoring tot complexe administratieve tools met een geavanceerde grafische interface.", points: ["Software voor Windows-platformen (Microsoft .NET, Java SE)", "Drivers voor Windows- en Linux-platformen", "Componentgebaseerde ontwikkeling", "Webtechnologie, server- en clientzijde", "Databaseontwerp en -koppeling (SQL Server, Oracle, PostgreSQL)"] },
        { label: "PCB-ontwerp en prototyping", description: "Routing en prototyping van printplaten. Van kleine enkelzijdige PCB's tot zeer complexe meerlaagse ontwerpen.", points: ["Schema-invoer", "PCB-layout", "Interactieve en automatische routing", "Componentselectie en -evaluatie", "Prototypes en voorseries"] },
        { label: "Ontwikkeling van embedded software", description: "Embedded systemen zijn vandaag erg belangrijk, omdat ze veel van de toestellen aansturen die we dagelijks gebruiken.", points: ["Embedded Linux (drivers en applicaties)", "Realtime MCU- en DSP-toepassingen", "Drivers en applicaties voor specifieke RTOS", "Automotive-ontwikkeling", "Voornamelijk in C/C++ en assembler"] },
        { label: "FPGA- & CPLD-codeontwikkeling", description: "FPGA- en CPLD-technologie is een van de werkpaarden van embedded digitaal ontwerp geworden.", points: ["Xilinx, Altera (nu Intel), Lattice", "VHDL-ontwerp, -simulatie en -synthese", "Verilog", "FPGA- & CPLD-implementatie", "Debugging en verificatie van ontwerpen"] },
        { label: "Werktuigbouwkunde", description: "De ontbrekende schakel tussen elektronica en mechanica.", points: ["CNC-frezen en -graveren", "Prototypes en productie van behuizingen op maat", "Assemblage en test van units", "19″-paneelontwerp", "3D-printen en stereolithografie"] },
        { label: "Elektronisch ontwerp", description: "Elektronica is steeds meer digitaal, maar soms zijn zuiver analoge oplossingen nodig.", points: ["Analoge elektronica", "Digitale elektronica", "Vermogenselektronica", "Draadloze communicatiestandaarden"] },
        { label: "PCB-ontwerp on-site", description: "Dekimo heeft meer dan 30 jaar ervaring in PCB-ontwerp voor klanten. Onze PCB-engineers kunnen ook een tijd bij de klant zelf werken.", points: ["Schakelingontwerp face to face besproken", "Technologische keuzes ter plaatse gemaakt", "Grondige controle van de koppeling met het mechanisch ontwerp", "Complexe meerlaagse PCB's, microvias, blind & buried vias", "Impedantiegecontroleerd high-speed digitaal ontwerp"] },
      ],
      links: [{ label: "Bestel PCBA-prototypes via Protoweb", href: PROTOWEB }],
    },
  },

  consultancy: {
    en: {
      headline: "Dekimo Experts: your consultancy partner in high-tech engineering",
      intro:
        "When you are lacking the capacity or the right expertise to complement your own R&D team, Dekimo Experts can provide engineers on a time and materials basis. Our typical profiles are (embedded) software or electronics designers and developers.\n\nWe are active in a wide range of market segments: home automation, audio/video devices, networks & telecom, healthcare, automotive, (aero)space, (e)banking, security, defense, etc.",
      facts: [],
      capabilities: [
        { label: "Electronics design", description: "Software cannot exist without the hardware it runs on. Our electronics designers help you create the building blocks (ICs, ASICs, DSPs, FPGAs, and their combination on PCBs).", points: ["VHDL", "IC/ASIC", "FPGA", "DSP", "PCB"] },
        { label: "IT project management", description: "Delivering digital transformation projects requires a balance of technical expertise and agile execution.", points: ["Digital strategy", "Agile & hybrid methodologies", "End-to-end project management", "Risk management", "Scrum masters, product owners, business analysts"] },
        { label: "Firmware & embedded software", description: "Our experts design and program device firmware, drivers and (real-time) embedded systems on Linux and Windows, and the test and integration environment around them.", points: ["C", "C++", "Python", "Real-time", "Embedded Linux"] },
        { label: "PCB layout", description: "Dekimo has 30 years of experience in PCB design. Our PCB engineers can also come to the customer's premises for a certain period.", points: ["Mentor", "Cadence", "Zuken", "Altium"] },
        { label: "Mechanical engineering", description: "In addition to hardware and software, a product needs the right mechanical properties and look & feel.", points: ["Functionality and ergonomics", "Safety", "Thermal properties", "Mechanical strength"] },
        { label: "Data & AI expertise", description: "Unlock the power of data and artificial intelligence to drive innovation and efficiency.", points: ["Data strategy & governance", "Data integration & engineering", "Advanced analytics", "AI & machine learning", "MLOps"] },
        { label: "Application software", description: "Front-end (mobile) interfaces and back-end systems to control devices and manage the data that passes through them.", points: ["C++", "Java", "C#", "Qt", "Python", "Matlab", "Android", "iOS"] },
        { label: "Process & quality support", description: "Project or DevOps managers, process and quality experts, and test, validation and verification engineers.", points: ["Auditing", "Project management", "Tooling", "Test lab"] },
        { label: "Cloud & Ops expertise", description: "Modern businesses rely on scalable, secure and efficient cloud infrastructure.", points: ["Cloud strategy & architecture", "Cloud migration", "DevOps & automation", "Security & compliance", "AWS, Azure and Google Cloud"] },
      ],
      links: [],
    },
    fr: {
      headline: "Dekimo Experts : votre partenaire de conseil en ingénierie high-tech",
      intro:
        "Quand vous manquez de capacité ou d'expertise pour compléter votre propre équipe de R&D, Dekimo Experts peut fournir des ingénieurs en régie. Nos profils types sont des concepteurs et développeurs en logiciel (embarqué) ou en électronique.\n\nNous avons des expertises dans beaucoup de domaines comme l'automobile, l'industrie électronique, les télécoms, la communication, l'électronique de puissance, la pharma, le médical, les applications internet…",
      facts: [],
      capabilities: [
        { label: "Conception électronique", description: "Le logiciel ne peut exister sans le matériel sur lequel il tourne. Nos concepteurs électroniques vous aident à créer les briques de base (IC, ASIC, DSP, FPGA et leur combinaison sur PCB).", points: ["VHDL", "IC/ASIC", "FPGA", "DSP", "PCB"] },
        { label: "Gestion de projets IT", description: "La réalisation de projets de transformation numérique nécessite un équilibre entre expertise technique et exécution agile.", points: ["Stratégie numérique", "Méthodes agiles et hybrides", "Gestion de projet de bout en bout", "Gestion des risques", "Scrum masters, product owners, business analysts"] },
        { label: "Micrologiciel et logiciel embarqué", description: "Nos experts conçoivent et programment le micrologiciel, les pilotes et les systèmes embarqués (temps réel) sous Linux et Windows, ainsi que l'environnement de test et d'intégration.", points: ["C", "C++", "Python", "Temps réel", "Linux embarqué"] },
        { label: "Conception de PCB", description: "Dekimo a 30 ans d'expérience en conception de PCB. Nos ingénieurs PCB peuvent aussi travailler chez le client pendant une période donnée.", points: ["Mentor", "Cadence", "Zuken", "Altium"] },
        { label: "Ingénierie Mécanique", description: "Obtenir les bonnes propriétés mécaniques et le bon « look and feel ».", points: ["Fonctionnalité et ergonomie", "Sécurité", "Propriétés thermiques", "Résistance mécanique"] },
        { label: "Expertise Data & IA", description: "Notre équipe développe des solutions basées sur l'IA et des architectures de données évolutives adaptées aux besoins de l'entreprise.", points: ["Stratégie et gouvernance des données", "Intégration et ingénierie des données", "Analytique avancée", "IA et machine learning", "MLOps"] },
        { label: "Logiciel d'application", description: "Interfaces (mobiles) et systèmes back-end pour piloter les appareils et gérer les données qui y transitent.", points: ["C++", "Java", "C#", "Qt", "Python", "Matlab", "Android", "iOS"] },
        { label: "Process & Qualité Support", description: "Chefs de projet ou DevOps, experts processus et qualité, ingénieurs de test, validation et vérification.", points: ["Audit", "Gestion de projet", "Outillage", "Laboratoire de tests"] },
        { label: "Expertise Cloud & Ops", description: "Les entreprises s'appuient aujourd'hui sur une infrastructure cloud évolutive, sécurisée et efficace.", points: ["Stratégie et architecture cloud", "Migration vers le cloud", "DevOps et automatisation", "Sécurité et conformité", "AWS, Azure et Google Cloud"] },
      ],
      links: [],
    },
    de: {
      headline: "Dekimo Experts: Ihr Beratungspartner im Hightech-Engineering",
      intro:
        "Wenn Sie nicht über die Kapazität oder das richtige Fachwissen verfügen, um Ihr eigenes F&E-Team zu ergänzen, kann Dekimo Experts Ingenieure auf Zeit- und Materialbasis bereitstellen. Unsere typischen Profile sind Designer und Entwickler für (Embedded) Software oder Elektronik.\n\nWir sind in einer Vielzahl von Marktsegmenten tätig: Heimautomatisierung, Audio-/Videogeräte, Netzwerke und Telekommunikation, Gesundheitswesen, Automobil, (Luft-)Raumfahrt, (e)Banking, Sicherheit, Verteidigung usw.",
      facts: [],
      capabilities: [
        { label: "Elektronikdesign", description: "Software kann nicht ohne die Hardware existieren, auf der sie läuft. Unsere Elektronikdesigner helfen Ihnen, die Bausteine zu entwickeln (ICs, ASICs, DSPs, FPGAs und deren Kombination auf Leiterplatten).", points: ["VHDL", "IC/ASIC", "FPGA", "DSP", "PCB"] },
        { label: "IT-Projektmanagement", description: "Die Umsetzung von Projekten der digitalen Transformation erfordert ein Gleichgewicht zwischen technischer Expertise und agiler Ausführung.", points: ["Digitale Strategie", "Agile und hybride Methoden", "End-to-End-Projektmanagement", "Risikomanagement", "Scrum Master, Product Owner, Business Analysts"] },
        { label: "Firmware & Embedded Software", description: "Unsere Experten entwerfen und programmieren Firmware, Treiber und (Echtzeit-)Embedded-Systeme unter Linux und Windows sowie die Test- und Integrationsumgebung.", points: ["C", "C++", "Python", "Echtzeit", "Embedded Linux"] },
        { label: "PCB Layout", description: "Dekimo hat 30 Jahre Erfahrung im PCB-Design. Unsere PCB-Ingenieure können auch für eine bestimmte Zeit beim Kunden vor Ort arbeiten.", points: ["Mentor", "Cadence", "Zuken", "Altium"] },
        { label: "Maschinenbau", description: "Für die richtigen mechanischen Eigenschaften und das richtige Aussehen & Gefühl.", points: ["Funktionalität und Ergonomie", "Sicherheit", "Thermische Eigenschaften", "Mechanische Festigkeit"] },
        { label: "Data- & KI-Expertise", description: "Nutzen Sie das Potenzial von Daten und künstlicher Intelligenz für Innovation und Effizienz.", points: ["Datenstrategie und -governance", "Datenintegration und -engineering", "Fortgeschrittene Analytik", "KI und maschinelles Lernen", "MLOps"] },
        { label: "Anwendungssoftware", description: "(Mobile) Benutzeroberflächen und Backend-Systeme, um Geräte zu steuern und die Daten zu verwalten, die durch sie fließen.", points: ["C++", "Java", "C#", "Qt", "Python", "Matlab", "Android", "iOS"] },
        { label: "Prozess- & Qualitätsunterstützung", description: "Projekt- oder DevOps-Manager, Prozess- und Qualitätsexperten sowie Test-, Validierungs- und Verifikationsingenieure.", points: ["Auditierung", "Projektmanagement", "Werkzeuge", "Testlabor"] },
        { label: "Cloud- & Ops-Expertise", description: "Moderne Unternehmen sind auf eine skalierbare, sichere und effiziente Cloud-Infrastruktur angewiesen.", points: ["Cloud-Strategie und -Architektur", "Cloud-Migration", "DevOps und Automatisierung", "Sicherheit und Compliance", "AWS, Azure und Google Cloud"] },
      ],
      links: [],
    },
    nl: {
      headline: "Dekimo Experts: uw consultancypartner in high-tech engineering",
      intro:
        "Als u de capaciteit of de juiste expertise mist om uw eigen R&D-team aan te vullen, kan Dekimo Experts engineers leveren op regiebasis. Onze typische profielen zijn ontwerpers en ontwikkelaars van (embedded) software of elektronica.\n\nWe zijn actief in uiteenlopende marktsegmenten: domotica, audio-/videotoestellen, netwerken & telecom, gezondheidszorg, automotive, lucht- en ruimtevaart, (e-)banking, beveiliging, defensie enz.",
      facts: [],
      capabilities: [
        { label: "Elektronica-ontwerp", description: "Software kan niet bestaan zonder de hardware waarop ze draait. Onze elektronica-ontwerpers helpen u de bouwstenen te maken (IC's, ASIC's, DSP's, FPGA's en hun combinatie op PCB's).", points: ["VHDL", "IC/ASIC", "FPGA", "DSP", "PCB"] },
        { label: "IT-projectmanagement", description: "Digitale transformatieprojecten vragen een evenwicht tussen technische expertise en agile uitvoering.", points: ["Digitale strategie", "Agile en hybride methodes", "End-to-end projectmanagement", "Risicobeheer", "Scrum masters, product owners, business analysts"] },
        { label: "Firmware & embedded software", description: "Onze experts ontwerpen en programmeren firmware, drivers en (realtime) embedded systemen op Linux en Windows, en de test- en integratieomgeving errond.", points: ["C", "C++", "Python", "Realtime", "Embedded Linux"] },
        { label: "PCB-layout", description: "Dekimo heeft 30 jaar ervaring in PCB-ontwerp. Onze PCB-engineers kunnen ook een tijd bij de klant zelf werken.", points: ["Mentor", "Cadence", "Zuken", "Altium"] },
        { label: "Werktuigbouwkunde", description: "Naast hardware en software heeft een product de juiste mechanische eigenschappen en look & feel nodig.", points: ["Functionaliteit en ergonomie", "Veiligheid", "Thermische eigenschappen", "Mechanische sterkte"] },
        { label: "Data- & AI-expertise", description: "Zet de kracht van data en artificiële intelligentie in voor innovatie en efficiëntie.", points: ["Datastrategie & governance", "Data-integratie & engineering", "Geavanceerde analytics", "AI & machine learning", "MLOps"] },
        { label: "Applicatiesoftware", description: "(Mobiele) gebruikersinterfaces en back-endsystemen om toestellen aan te sturen en de data te beheren die erdoor loopt.", points: ["C++", "Java", "C#", "Qt", "Python", "Matlab", "Android", "iOS"] },
        { label: "Proces- & kwaliteitsondersteuning", description: "Project- of DevOps-managers, proces- en kwaliteitsexperts, en test-, validatie- en verificatie-engineers.", points: ["Auditing", "Projectmanagement", "Tooling", "Testlab"] },
        { label: "Cloud- & Ops-expertise", description: "Moderne bedrijven rekenen op een schaalbare, veilige en efficiënte cloudinfrastructuur.", points: ["Cloudstrategie & -architectuur", "Cloudmigratie", "DevOps & automatisering", "Beveiliging & compliance", "AWS, Azure en Google Cloud"] },
      ],
      links: [],
    },
  },

  "test-certification": {
    en: {
      headline: "Accredited (BELAC 082-TEST) EMC and LVD lab",
      intro:
        "BGEMC Lab is a full compliant test lab for EMC, LVD, Climate and Mechanical tests. All measurements are executed conform the standards. Our lab is accredited (BELAC 082-TEST). This allows you to apply the CE-Mark to your products and issue a EC-declaration of conformity.",
      facts: [{ value: "BELAC", label: "082-TEST accredited" }],
      capabilities: [
        { label: "Full compliant testing", description: "Measurements executed conform the standards, in a supervised and accredited lab.", points: ["EMC", "LVD (product safety)", "Climate", "Mechanical"] },
        { label: "Pre-compliant measurements", description: "Quick scans or engineering measurements during development, or to check the influence of optimizations.", points: [] },
        { label: "Debug corner", description: "If products suffer from problems, our specialists can help you find and solve them.", points: [] },
        { label: "Advice and support", description: "Guidance on the standards and tests that apply to your product.", points: [] },
      ],
      links: [{ label: "Go to the BGEMC website", href: BGEMC }],
    },
    fr: {
      headline: "Laboratoire CEM et LVD accrédité (BELAC 082-TEST)",
      intro:
        "BGEMC est un laboratoire de tests agréé. Les mesures sont effectuées conformément aux standards et le laboratoire est supervisé et accrédité (BELAC 082-TEST). Ceci vous permet d'apposer le logo CE sur vos produits et d'émettre une déclaration de conformité.",
      facts: [{ value: "BELAC", label: "accrédité 082-TEST" }],
      capabilities: [
        { label: "Essais de conformité complets", description: "Mesures effectuées conformément aux standards, dans un laboratoire supervisé et accrédité.", points: ["CEM", "LVD (sécurité des produits)", "Climatique", "Mécanique"] },
        { label: "Mesures de pré-conformité", description: "En parallèle de tests et mesures de conformité, le laboratoire peut aussi effectuer des tests de pré-conformité pendant le développement.", points: [] },
        { label: "Debug corner", description: "Si vos produits rencontrent des problèmes, nos spécialistes vous aident à les identifier et à les résoudre.", points: [] },
        { label: "Conseil et accompagnement", description: "Accompagnement sur les normes et les essais applicables à votre produit.", points: [] },
      ],
      links: [{ label: "Aller sur le site de BGEMC", href: BGEMC }],
    },
    de: {
      headline: "Akkreditiertes (BELAC 082-TEST) EMV- und LVD-Labor",
      intro:
        "BGEMC Lab ist ein vollständig konformes Testlabor für EMV, LVD, Klima und mechanische Tests. Alle Messungen werden normenkonform durchgeführt. Unser Labor ist akkreditiert (BELAC 082-TEST). Dies ermöglicht es Ihnen, Ihre Produkte mit dem CE-Zeichen zu versehen und eine EG-Konformitätserklärung auszustellen.",
      facts: [{ value: "BELAC", label: "082-TEST akkreditiert" }],
      capabilities: [
        { label: "Vollständige Konformitätsprüfung", description: "Normenkonforme Messungen in einem überwachten und akkreditierten Labor.", points: ["EMV", "LVD (Produktsicherheit)", "Klima", "Mechanik"] },
        { label: "Pre-Compliance-Messungen", description: "Neben den Messungen und Prüfungen der vollständigen Konformität kann das Labor auch Prüfungen der Vorkonformität durchführen.", points: [] },
        { label: "Debug-Corner", description: "Wenn Ihre Produkte Probleme haben, helfen unsere Spezialisten, sie zu finden und zu lösen.", points: [] },
        { label: "Beratung und Unterstützung", description: "Beratung zu den Normen und Prüfungen, die für Ihr Produkt gelten.", points: [] },
      ],
      links: [{ label: "Zur BGEMC-Website", href: BGEMC }],
    },
    nl: {
      headline: "Geaccrediteerd (BELAC 082-TEST) EMC- en LVD-lab",
      intro:
        "BGEMC Lab is een volledig conform testlab voor EMC-, LVD-, klimaat- en mechanische testen. Alle metingen gebeuren volgens de normen. Ons lab is geaccrediteerd (BELAC 082-TEST). Zo kunt u de CE-markering op uw producten aanbrengen en een EG-conformiteitsverklaring opstellen.",
      facts: [{ value: "BELAC", label: "082-TEST geaccrediteerd" }],
      capabilities: [
        { label: "Volledige conformiteitstesten", description: "Metingen volgens de normen, in een gecontroleerd en geaccrediteerd lab.", points: ["EMC", "LVD (productveiligheid)", "Klimaat", "Mechanisch"] },
        { label: "Pre-compliance-metingen", description: "Snelle scans of engineeringmetingen tijdens de ontwikkeling, of om het effect van optimalisaties te controleren.", points: [] },
        { label: "Debug corner", description: "Als uw producten problemen hebben, helpen onze specialisten u ze te vinden en op te lossen.", points: [] },
        { label: "Advies en ondersteuning", description: "Begeleiding bij de normen en testen die voor uw product gelden.", points: [] },
      ],
      links: [{ label: "Naar de website van BGEMC", href: BGEMC }],
    },
  },

  "pcb-assembly": {
    en: {
      headline: "The electronic production plant of the Dekimo group",
      intro:
        "Dekimo Erpe-Mere is the electronic production plant of the Dekimo group. Dekimo combines the quality of highly automated production lines, with the flexibility and lean structure of a Small Medium Enterprise.\n\nAll the processes from component procurement, over SMD pick and place, automatic placement, wave soldering, testing till system/product assembly and packaging and logistics are available in house.",
      facts: [
        { value: "25 – 500.000", label: "pieces per year, inline production" },
        { value: "140.000", label: "components per hour on the automatic SMD line" },
        { value: "5 days", label: "for prototype assembly" },
        { value: "ISO 9001:2015", label: "certified, with full risk analysis" },
      ],
      capabilities: [
        { label: "Electronic manufacturing", description: "Highly automated production lines with the flexibility and lean structure of a Small Medium Enterprise. It is up to the customer to decide which part of the supply chain we take on.", points: ["Component procurement", "SMD pick and place", "Wave soldering", "Testing", "System/product assembly, packaging and logistics"] },
        { label: "Business profile", description: "Our business model is somewhat different from the typical CEM. We aim a low “total cost” approach, by not only optimizing the assembly and BOM cost, but also flexibility, lead times, logistics, packaging, testing and communication.", points: ["Inline production for series from 25 to 500.000 pieces/year", "Worldwide procurement of components, wire harnesses and mechanical parts", "Low cost test systems for small series, with test result logging", "On-site UPS and DHL distribution hub"] },
        { label: "Processes", description: "Worldwide purchase and procurement, with customer feedback for “preferred components”.", points: ["3 automatic SMD lines", "Automatic optical inspection", "Full traceability down to manufacturer batch number", "Conformal coating and PU/silicone potting", "Manual and automatic functional testing"] },
        { label: "Design for manufacturing", description: "We are “engineers producing for engineers”. We speak the technical language of our customers and think together with them about production and cost optimization.", points: ["Prototype assembly within 5 working days, or 10 including PCB and tool procurement", "DFM feedback during the pilot run", "Constant quality, even for prototypes and pilot series", "Open calculation BOM feedback"] },
        { label: "Protoweb", description: "We created a new tool that allows you to order your PCBA prototypes in a few minutes.", points: [] },
      ],
      links: [{ label: "Order prototypes on Protoweb", href: PROTOWEB }],
    },
    fr: {
      headline: "L'usine de production électronique du groupe Dekimo",
      intro:
        "Dekimo Erpe-Mere est l'usine de production du groupe Dekimo. Dekimo combine la qualité de lignes de production hautement automatisées avec la flexibilité et la structure d'une PME.\n\nTous les processus, de l'achat des composants au placement SMD, au placement automatique, au soudage à la vague, aux tests, jusqu'à l'assemblage du système ou du produit, l'emballage et la logistique, sont disponibles en interne.",
      facts: [
        { value: "25 – 500.000", label: "pièces par an, production en ligne" },
        { value: "140.000", label: "composants par heure sur la ligne SMD automatique" },
        { value: "5 jours", label: "pour l'assemblage de prototypes" },
        { value: "ISO 9001:2015", label: "certifié, avec analyse complète des risques" },
      ],
      capabilities: [
        { label: "Fabrication électronique", description: "Des lignes de production hautement automatisées avec la flexibilité et la structure d'une PME. C'est au client de décider quelle partie de la chaîne nous prenons en charge.", points: ["Achat des composants", "Placement SMD", "Soudage à la vague", "Tests", "Assemblage, emballage et logistique"] },
        { label: "Profil d'entreprise", description: "Notre modèle d'affaire diffère de celui de la plupart de nos confrères. Nous visons une approche de faible « coût total », en optimisant non seulement les coûts des composants et de l'assemblage, mais aussi la flexibilité, les délais, la logistique, l'emballage, les tests et la communication.", points: ["Production en ligne de séries de 25 à 500.000 pièces/an", "Achats mondiaux de composants, faisceaux et pièces mécaniques", "Systèmes de test à faible coût pour petites séries, avec enregistrement des résultats", "Centre de distribution UPS et DHL sur site"] },
        { label: "Processus", description: "Achats et approvisionnements mondiaux, retour client pour les « composants préférés ».", points: ["3 lignes SMD automatiques", "Inspection optique automatique", "Traçabilité complète jusqu'au numéro de lot du fabricant", "Vernis de protection et enrobage PU/silicone", "Tests fonctionnels manuels et automatiques"] },
        { label: "Conception pour la fabrication", description: "Nous sommes « des ingénieurs qui produisent pour des ingénieurs ». Nous parlons le même langage technique que nos clients, dans un objectif commun de production et d'optimisation des coûts.", points: ["Assemblage de prototypes en 5 jours ouvrables, ou 10 avec PCB et outillage", "Retour DFM pendant la présérie", "Qualité constante, même pour les prototypes et préséries", "Calcul ouvert de la nomenclature"] },
        { label: "Protoweb", description: "Nous avons créé un nouvel outil qui vous permet de commander vos prototypes de PCBA en quelques minutes.", points: [] },
      ],
      links: [{ label: "Commander des prototypes sur Protoweb", href: PROTOWEB }],
    },
    de: {
      headline: "Das Elektronik-Produktionswerk der Dekimo-Gruppe",
      intro:
        "Dekimo Erpe-Mere ist das Elektronik-Produktionswerk der Dekimo-Gruppe. Dekimo verbindet die Qualität von hochautomatisierten Produktionslinien mit der Flexibilität und schlanken Struktur eines kleinen mittelständischen Unternehmens.\n\nAlle Prozesse, von der Bauteilbeschaffung über SMD-Bestückung, automatische Bestückung, Wellenlöten und Prüfung bis hin zur System- und Produktmontage, Verpackung und Logistik, sind im Haus verfügbar.",
      facts: [
        { value: "25 – 500.000", label: "Stück pro Jahr, Inline-Produktion" },
        { value: "140.000", label: "Bauteile pro Stunde auf der automatischen SMD-Linie" },
        { value: "5 Tage", label: "für die Prototypenbestückung" },
        { value: "ISO 9001:2015", label: "zertifiziert, mit vollständiger Risikoanalyse" },
      ],
      capabilities: [
        { label: "Elektronikfertigung", description: "Hochautomatisierte Produktionslinien mit der Flexibilität und schlanken Struktur eines kleinen mittelständischen Unternehmens. Der Kunde entscheidet, welchen Teil der Lieferkette wir übernehmen.", points: ["Bauteilbeschaffung", "SMD-Bestückung", "Wellenlöten", "Prüfung", "Montage, Verpackung und Logistik"] },
        { label: "Unternehmensprofil", description: "Unser Geschäftsmodell ist etwas anders als das typische CEM. Wir streben einen „Gesamtkosten“-Ansatz an, indem wir nicht nur die Montage- und Stücklistenkosten optimieren, sondern auch Flexibilität, Lieferzeiten, Logistik, Verpackung, Prüfung und Kommunikation.", points: ["Inline-Produktion für Serien von 25 bis 500.000 Stück/Jahr", "Weltweite Beschaffung von Bauteilen, Kabelbäumen und Mechanikteilen", "Kostengünstige Testsysteme für Kleinserien mit Protokollierung", "UPS- und DHL-Verteilzentrum vor Ort"] },
        { label: "Prozesse", description: "Weltweiter Einkauf und Beschaffung, Kundenfeedback für „bevorzugte Komponenten“.", points: ["3 automatische SMD-Linien", "Automatische optische Inspektion", "Vollständige Rückverfolgbarkeit bis zur Charge des Herstellers", "Schutzlackierung und PU-/Silikonverguss", "Manuelle und automatische Funktionsprüfung"] },
        { label: "Design für die Fertigung", description: "Wir sind „Ingenieure, die für Ingenieure produzieren“. So sprechen wir die technische Sprache unserer Kunden und denken gemeinsam mit ihnen in Richtung Produktions- und Kostenoptimierung.", points: ["Prototypenbestückung in 5 Arbeitstagen, oder 10 inklusive PCB und Werkzeug", "DFM-Feedback während der Pilotserie", "Konstante Qualität, auch bei Prototypen und Pilotserien", "Offene Kalkulation der Stückliste"] },
        { label: "Protoweb", description: "Wir haben ein neues Tool entwickelt, mit dem Sie Ihre PCBA-Prototypen in wenigen Minuten bestellen können.", points: [] },
      ],
      links: [{ label: "Prototypen über Protoweb bestellen", href: PROTOWEB }],
    },
    nl: {
      headline: "De elektronicafabriek van de Dekimo-groep",
      intro:
        "Dekimo Erpe-Mere is de elektronicafabriek van de Dekimo-groep. Dekimo combineert de kwaliteit van sterk geautomatiseerde productielijnen met de flexibiliteit en slanke structuur van een kmo.\n\nAlle processen, van componentaankoop, SMD pick-and-place, automatische plaatsing, golfsolderen en testen tot systeem- en productassemblage, verpakking en logistiek, zijn in huis beschikbaar.",
      facts: [
        { value: "25 – 500.000", label: "stuks per jaar, inline productie" },
        { value: "140.000", label: "componenten per uur op de automatische SMD-lijn" },
        { value: "5 dagen", label: "voor prototype-assemblage" },
        { value: "ISO 9001:2015", label: "gecertificeerd, met volledige risicoanalyse" },
      ],
      capabilities: [
        { label: "Elektronicaproductie", description: "Sterk geautomatiseerde productielijnen met de flexibiliteit en slanke structuur van een kmo. De klant beslist welk deel van de keten wij opnemen.", points: ["Componentaankoop", "SMD pick-and-place", "Golfsolderen", "Testen", "Assemblage, verpakking en logistiek"] },
        { label: "Bedrijfsprofiel", description: "Ons bedrijfsmodel verschilt van de typische CEM. We streven naar een lage „totale kost” door niet alleen de assemblage- en BOM-kost te optimaliseren, maar ook flexibiliteit, doorlooptijden, logistiek, verpakking, testen en communicatie.", points: ["Inline productie voor series van 25 tot 500.000 stuks/jaar", "Wereldwijde aankoop van componenten, kabelbomen en mechanische onderdelen", "Goedkope testsystemen voor kleine series, met registratie van testresultaten", "UPS- en DHL-distributiehub ter plaatse"] },
        { label: "Processen", description: "Wereldwijde aankoop en bevoorrading, met feedback aan de klant over „voorkeurscomponenten”.", points: ["3 automatische SMD-lijnen", "Automatische optische inspectie", "Volledige traceerbaarheid tot het lotnummer van de fabrikant", "Conformal coating en PU-/siliconengieten", "Manuele en automatische functionele testen"] },
        { label: "Design for manufacturing", description: "We zijn „engineers die produceren voor engineers”. We spreken de technische taal van onze klanten en denken mee over productie- en kostenoptimalisatie.", points: ["Prototype-assemblage binnen 5 werkdagen, of 10 inclusief PCB en tooling", "DFM-feedback tijdens de pilootrun", "Constante kwaliteit, ook voor prototypes en pilootreeksen", "Open calculatie van de stuklijst"] },
        { label: "Protoweb", description: "We hebben een nieuwe tool gemaakt waarmee u uw PCBA-prototypes in enkele minuten bestelt.", points: [] },
      ],
      links: [{ label: "Bestel prototypes via Protoweb", href: PROTOWEB }],
    },
  },

  "service-maintenance": {
    en: {
      headline: "Activities in service and maintenance",
      intro:
        "We provide preventive and corrective maintenance, as well as repair of electronics. We also maintain data logging and tracking systems, in particular in the maritime sector.",
      facts: [
        { value: "100%", label: "uptime: the goal of our preventive maintenance" },
        { value: "25+", label: "years maintaining vessel black box systems" },
      ],
      capabilities: [
        { label: "Maintenance contracts", description: "Preventive and corrective maintenance of electronics and instrumentation, in particular in the maritime sector, for instance for Rijkswaterstaat.", points: ["Preventive maintenance: regular inspection and validation", "Corrective maintenance: detect, locate and repair", "Hydro/meteorological measuring grids"] },
        { label: "Electronics repair", description: "Reparation of electronics in our workshops as well as on site is one of our main activities.", points: ["Electronics developed in-house", "Third-party electronics"] },
        { label: "Vessel tracking", description: "Vessel tracking by using a data logger. Analysing and graphing data of the black box allows visualisation of vessel activities.", points: [] },
      ],
      links: [],
    },
    fr: {
      headline: "Activités de service et d'entretien",
      intro:
        "Nous offrons la maintenance préventive et corrective, ainsi que la réparation de l'électronique. Nous maintenons également des systèmes d'enregistrement et de suivi des données, en particulier dans le secteur maritime.",
      facts: [
        { value: "100%", label: "de disponibilité : l'objectif de notre maintenance préventive" },
        { value: "25+", label: "ans de maintenance des boîtes noires de navires" },
      ],
      capabilities: [
        { label: "Contrats de maintenance", description: "La maintenance préventive et corrective de l'électronique et de l'instrumentation, en particulier dans le secteur maritime, par exemple pour Rijkswaterstaat.", points: ["Maintenance préventive : inspection et validation régulières", "Maintenance corrective : détecter, localiser et réparer", "Réseaux de mesure hydrométéorologiques"] },
        { label: "Réparation électronique", description: "La réparation de l'électronique dans nos ateliers ainsi que sur site est l'une de nos activités principales.", points: ["Électronique développée en interne", "Électronique de tiers"] },
        { label: "Suivi des navires", description: "Le suivi des navires à l'aide d'un enregistreur de données. L'analyse des données de la boîte noire permet de visualiser les activités du navire.", points: [] },
      ],
      links: [],
    },
    de: {
      headline: "Service und Wartung",
      intro:
        "Wir bieten vorbeugende und korrigierende Wartung sowie die Reparatur von Elektronik. Wir warten auch Datenerfassungs- und Verfolgungssysteme, insbesondere im maritimen Bereich.",
      facts: [
        { value: "100%", label: "Verfügbarkeit: das Ziel unserer vorbeugenden Wartung" },
        { value: "25+", label: "Jahre Wartung von Blackbox-Systemen auf Schiffen" },
      ],
      capabilities: [
        { label: "Wartungsaufträge", description: "Vorbeugende und korrigierende Wartung von Elektronik und Instrumenten, insbesondere im maritimen Bereich, zum Beispiel für Rijkswaterstaat.", points: ["Vorbeugende Wartung: regelmäßige Inspektion und Validierung", "Korrigierende Wartung: erkennen, lokalisieren und reparieren", "Hydro-/meteorologische Messnetze"] },
        { label: "Elektronik-Reparatur", description: "Die Reparatur von Elektronik in unseren Werkstätten und vor Ort ist eine unserer Hauptaktivitäten.", points: ["Eigenentwickelte Elektronik", "Elektronik von Drittanbietern"] },
        { label: "Schiffsverfolgung", description: "Schiffsverfolgung mit Hilfe eines Datenloggers. Die Analyse der Blackbox-Daten macht die Aktivitäten eines Schiffes sichtbar.", points: [] },
      ],
      links: [],
    },
    nl: {
      headline: "Activiteiten in service en onderhoud",
      intro:
        "We bieden preventief en correctief onderhoud en de herstelling van elektronica. We onderhouden ook datalogging- en volgsystemen, vooral in de maritieme sector.",
      facts: [
        { value: "100%", label: "uptime: het doel van ons preventief onderhoud" },
        { value: "25+", label: "jaar onderhoud van blackboxsystemen op schepen" },
      ],
      capabilities: [
        { label: "Onderhoudscontracten", description: "Preventief en correctief onderhoud van elektronica en instrumentatie, vooral in de maritieme sector, bijvoorbeeld voor Rijkswaterstaat.", points: ["Preventief onderhoud: regelmatige inspectie en validatie", "Correctief onderhoud: opsporen, lokaliseren en herstellen", "Hydro-/meteorologische meetnetten"] },
        { label: "Herstelling van elektronica", description: "Het herstellen van elektronica in onze werkplaatsen en ter plaatse is een van onze hoofdactiviteiten.", points: ["Zelf ontwikkelde elektronica", "Elektronica van derden"] },
        { label: "Vessel tracking", description: "Het volgen van schepen met een datalogger. Door de blackboxdata te analyseren worden de activiteiten van een schip zichtbaar.", points: [] },
      ],
      links: [],
    },
  },
};
