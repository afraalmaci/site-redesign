/**
 * FR / DE / NL texts for the careers pages, written by Claude (2026-12-05) from the
 * English defaults in src/lib/careers.ts. To be reviewed by native speakers at Dekimo.
 */
import type { CareersText } from "@/lib/careers";

type Tr = {
  text: CareersText;
  tracks: Record<string, { title: string; body: string; points: string[] }>;
  values: { title: string; body: string }[];
};

export const careersTranslations: Record<"fr" | "de" | "nl", Tr> = {
  fr: {
    text: {
      metaTitle: "Emplois chez Dekimo",
      metaDescription:
        "Postes ouverts chez Dekimo en développement, consultance, test et certification. 480 professionnels sur 25 sites.",
      heading: "Travailler chez Dekimo",
      intro:
        "480 professionnels sur 25 sites. Travaillez dans nos propres bureaux ou chez nos clients, sur l'électronique et le logiciel de systèmes intelligents.",
      ctaLabel: "Voir les postes ouverts",
      positionsCount: "{n} postes ouverts",
      tracksHeading: "Où vous pourriez travailler",
      jobsHeading: "Postes ouverts",
      filterTrack: "Domaine",
      filterLocation: "Lieu",
      allTracks: "Tous",
      allLocations: "Tous les lieux",
      noResults: "Aucun poste ouvert ici pour le moment. Envoyez-nous une candidature spontanée ci-dessous.",
      valuesHeading: "Les valeurs de Dekimo",
      openHeading: "Candidature spontanée",
      openBody: "Aucune offre ne vous correspond ? Dites-nous ce que vous faites et où vous aimeriez travailler.",
      backToJobs: "Tous les postes ouverts",
      postedOn: "Publié le {date}",
      writtenIn: "Cette offre est rédigée en {language}.",
      applyHeading: "Postuler à cette offre",
      formName: "Nom",
      formEmail: "E-mail",
      formMessage: "Quelque chose à nous dire ?",
      formCv: "Votre CV",
      formCvHint: "PDF ou Word, 10 Mo maximum.",
      formTrack: "Domaine",
      formOffice: "Lieu souhaité",
      formAny: "Pas de préférence",
      formConsent:
        "J'accepte que Dekimo conserve ma candidature et mon CV pour les traiter. Ils sont supprimés après {months} mois.",
      formSubmit: "Postuler !",
      formSending: "Envoi…",
      formSuccessHeading: "Merci !",
      formSuccessBody: "Nous avons bien reçu votre candidature et vous contacterons dès que possible.",
      errorRequired: "Veuillez remplir ce champ.",
      errorEmail: "Veuillez saisir une adresse e-mail valide.",
      errorCvType: "Veuillez téléverser un fichier PDF ou Word.",
      errorCvSize: "Le fichier dépasse 10 Mo.",
      errorConsent: "Veuillez accepter la déclaration de confidentialité.",
      errorGeneric: "Une erreur s'est produite. Veuillez réessayer ou écrire à info@dekimo.com.",
    },
    tracks: {
      development: {
        title: "Développement",
        body: "Travaillez dans nos bureaux sur l'électronique et le logiciel de systèmes intelligents.",
        points: ["Rejoignez nos équipes internes soudées", "Construisez des solutions Dekimo", "Apprenez sur le terrain", "Participez à des projets variés"],
      },
      consultancy: {
        title: "Consultance",
        body: "Travaillez chez nos clients sur l'électronique et le logiciel de systèmes intelligents.",
        points: ["Rejoignez une équipe client", "Mettez votre expertise à profit", "Développez vos compétences", "Découvrez des environnements clients variés"],
      },
      "test-and-certification": {
        title: "Test et certification",
        body: "Offres d'emploi au Blue Guide EMC Lab à Erpe-Mere.",
        points: [],
      },
      other: {
        title: "Autres",
        body: "Découvrez comment renforcer l'équipe Dekimo. Faites la différence en :",
        points: ["Management", "Vente", "Support"],
      },
    },
    values: [
      { title: "Culture ouverte", body: "Nous encourageons le partage d'idées et de connaissances dans toute l'entreprise." },
      { title: "Commerce équitable", body: "Nous accordons une grande importance à des pratiques commerciales équitables à tous les niveaux. Nos collaborateurs sont notre atout le plus précieux." },
      { title: "Innovation", body: "Nous construisons un avenir plus intelligent avec des technologies de pointe." },
      { title: "Excellence technique", body: "Nous visons le plus haut niveau de qualité dans tout ce que nous faisons, en restant à la pointe de notre domaine." },
    ],
  },
  de: {
    text: {
      metaTitle: "Jobs bei Dekimo",
      metaDescription:
        "Offene Stellen bei Dekimo in Entwicklung, Consulting sowie Test und Zertifizierung. 480 Fachkräfte an 25 Standorten.",
      heading: "Arbeiten bei Dekimo",
      intro:
        "480 Fachkräfte an 25 Standorten. Arbeiten Sie in unseren eigenen Büros oder bei unseren Kunden an Elektronik und Software für intelligente Systeme.",
      ctaLabel: "Offene Stellen ansehen",
      positionsCount: "{n} offene Stellen",
      tracksHeading: "Wo Sie arbeiten könnten",
      jobsHeading: "Offene Stellen",
      filterTrack: "Bereich",
      filterLocation: "Standort",
      allTracks: "Alle",
      allLocations: "Alle Standorte",
      noResults: "Hier gibt es derzeit keine offenen Stellen. Senden Sie uns unten eine Initiativbewerbung.",
      valuesHeading: "Die Werte von Dekimo",
      openHeading: "Initiativbewerbung",
      openBody: "Keine passende Stelle dabei? Erzählen Sie uns, was Sie machen und wo Sie arbeiten möchten.",
      backToJobs: "Alle offenen Stellen",
      postedOn: "Veröffentlicht am {date}",
      writtenIn: "Diese Stelle ist auf {language} ausgeschrieben.",
      applyHeading: "Auf diese Stelle bewerben",
      formName: "Name",
      formEmail: "E-Mail",
      formMessage: "Möchten Sie uns etwas mitteilen?",
      formCv: "Ihr Lebenslauf",
      formCvHint: "PDF oder Word, bis 10 MB.",
      formTrack: "Bereich",
      formOffice: "Bevorzugter Standort",
      formAny: "Keine Präferenz",
      formConsent:
        "Ich bin damit einverstanden, dass Dekimo meine Bewerbung und meinen Lebenslauf zur Bearbeitung speichert. Beides wird nach {months} Monaten gelöscht.",
      formSubmit: "Bewerben!",
      formSending: "Wird gesendet…",
      formSuccessHeading: "Vielen Dank!",
      formSuccessBody: "Wir haben Ihre Bewerbung erhalten und melden uns so bald wie möglich.",
      errorRequired: "Bitte füllen Sie dieses Feld aus.",
      errorEmail: "Bitte geben Sie eine gültige E-Mail-Adresse ein.",
      errorCvType: "Bitte laden Sie eine PDF- oder Word-Datei hoch.",
      errorCvSize: "Die Datei ist größer als 10 MB.",
      errorConsent: "Bitte stimmen Sie der Datenschutzerklärung zu.",
      errorGeneric: "Etwas ist schiefgelaufen. Bitte versuchen Sie es erneut oder schreiben Sie an info@dekimo.com.",
    },
    tracks: {
      development: {
        title: "Entwicklung",
        body: "Arbeiten Sie in unseren Büros an Elektronik und Software für intelligente Systeme.",
        points: ["Werden Sie Teil unserer eingespielten internen Teams", "Entwickeln Sie Dekimo-Lösungen", "Lernen Sie in der Praxis", "Arbeiten Sie an vielfältigen Projekten mit"],
      },
      consultancy: {
        title: "Consulting",
        body: "Arbeiten Sie bei unseren Kunden an Elektronik und Software für intelligente Systeme.",
        points: ["Werden Sie Teil eines Kundenteams", "Bringen Sie Ihre Expertise ein", "Entwickeln Sie Ihre Fähigkeiten weiter", "Lernen Sie verschiedene Kundenumgebungen kennen"],
      },
      "test-and-certification": {
        title: "Test und Zertifizierung",
        body: "Stellenangebote im Blue Guide EMC Lab in Erpe-Mere.",
        points: [],
      },
      other: {
        title: "Sonstige",
        body: "So können Sie das Dekimo-Team verstärken. Bewirken Sie etwas in:",
        points: ["Management", "Vertrieb", "Support"],
      },
    },
    values: [
      { title: "Offene Kultur", body: "Wir ermutigen alle, Ideen und Wissen im ganzen Unternehmen zu teilen." },
      { title: "Faires Geschäft", body: "Faire Geschäftspraktiken sind uns auf allen Ebenen wichtig. Unsere Mitarbeitenden sind unser wertvollstes Kapital." },
      { title: "Innovation", body: "Mit modernster Technologie gestalten wir eine intelligentere Zukunft." },
      { title: "Technische Exzellenz", body: "Wir fordern uns heraus, in allem höchste Qualität zu liefern, und bleiben in unserem Fachgebiet auf dem neuesten Stand." },
    ],
  },
  nl: {
    text: {
      metaTitle: "Vacatures bij Dekimo",
      metaDescription:
        "Openstaande vacatures bij Dekimo in development, consultancy, test en certificering. 480 professionals op 25 locaties.",
      heading: "Werken bij Dekimo",
      intro:
        "480 professionals op 25 locaties. Werk in onze eigen kantoren of bij onze klanten, aan elektronica en software voor slimme systemen.",
      ctaLabel: "Bekijk de vacatures",
      positionsCount: "{n} vacatures",
      tracksHeading: "Waar je kunt werken",
      jobsHeading: "Vacatures",
      filterTrack: "Domein",
      filterLocation: "Locatie",
      allTracks: "Alle",
      allLocations: "Alle locaties",
      noResults: "Hier zijn momenteel geen vacatures. Stuur ons hieronder een open sollicitatie.",
      valuesHeading: "De waarden van Dekimo",
      openHeading: "Open sollicitatie",
      openBody: "Geen vacature die past? Vertel ons wat je doet en waar je graag zou werken.",
      backToJobs: "Alle vacatures",
      postedOn: "Geplaatst op {date}",
      writtenIn: "Deze vacature is in het {language} geschreven.",
      applyHeading: "Solliciteer op deze vacature",
      formName: "Naam",
      formEmail: "E-mail",
      formMessage: "Wil je ons iets vertellen?",
      formCv: "Je cv",
      formCvHint: "PDF of Word, maximaal 10 MB.",
      formTrack: "Domein",
      formOffice: "Voorkeurslocatie",
      formAny: "Geen voorkeur",
      formConsent:
        "Ik ga ermee akkoord dat Dekimo mijn sollicitatie en cv bewaart om ze te behandelen. Beide worden na {months} maanden verwijderd.",
      formSubmit: "Solliciteer!",
      formSending: "Bezig met verzenden…",
      formSuccessHeading: "Bedankt!",
      formSuccessBody: "We hebben je sollicitatie ontvangen en nemen zo snel mogelijk contact met je op.",
      errorRequired: "Vul dit veld in.",
      errorEmail: "Vul een geldig e-mailadres in.",
      errorCvType: "Upload een PDF- of Word-bestand.",
      errorCvSize: "Het bestand is groter dan 10 MB.",
      errorConsent: "Ga akkoord met de privacyverklaring.",
      errorGeneric: "Er ging iets mis. Probeer het opnieuw of mail naar info@dekimo.com.",
    },
    tracks: {
      development: {
        title: "Development",
        body: "Werk in onze kantoren aan elektronica en software voor slimme systemen.",
        points: ["Word deel van onze hechte interne teams", "Bouw Dekimo-oplossingen", "Leer al doende", "Werk mee aan uiteenlopende projecten"],
      },
      consultancy: {
        title: "Consultancy",
        body: "Werk bij onze klanten aan elektronica en software voor slimme systemen.",
        points: ["Word deel van een klantenteam", "Zet je expertise in", "Ontwikkel je vaardigheden", "Leer verschillende klantomgevingen kennen"],
      },
      "test-and-certification": {
        title: "Test en certificering",
        body: "Vacatures bij het Blue Guide EMC Lab in Erpe-Mere.",
        points: [],
      },
      other: {
        title: "Overige",
        body: "Ontdek hoe je het Dekimo-team kunt versterken. Maak het verschil in:",
        points: ["Management", "Sales", "Support"],
      },
    },
    values: [
      { title: "Open cultuur", body: "We moedigen iedereen aan om ideeën en kennis te delen binnen het hele bedrijf." },
      { title: "Eerlijk zakendoen", body: "We hechten veel waarde aan eerlijke zakelijke praktijken op alle niveaus. Onze medewerkers zijn ons waardevolste bezit." },
      { title: "Innovatie", body: "We bouwen aan een slimmere toekomst met de nieuwste technologie." },
      { title: "Technische excellentie", body: "We dagen onszelf uit om de hoogste kwaliteit te leveren in alles wat we doen en blijven bij in ons vakgebied." },
    ],
  },
};
