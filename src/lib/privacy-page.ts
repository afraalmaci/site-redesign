/**
 * Texts of /privacy. Editable per language in Payload (global "Privacy page");
 * these English defaults fill anything left empty.
 *
 * dekimo.com has no privacy statement (its "Privacy policy FAQ" is template text).
 * This one only describes what this website does. Dekimo's legal team must
 * confirm it before launch: see docs/to-confirm-with-dekimo.md.
 *
 * Section bodies: blank line = new paragraph, lines starting with "- " = bullet list.
 * {months} = how long job applications are kept, {email} = the footer email.
 */
export const privacyPageDefaults = {
  metaTitle: "{name}",
  metaDescription: "How the Dekimo website handles your personal data: no tracking cookies, and job applications deleted after a fixed period.",
  eyebrow: "Privacy",
  heading: "{name}",
  intro: "How this website handles your personal data, and what you can ask us.",
  updatedLabel: "Last updated",
  tocLabel: "On this page",
  questionsHeading: "Questions about your data?",
  questionsBody: "Email us and we will answer as soon as possible.",
  /** Close button of the pop-up on the application form. */
  close: "Close",
} as const;

export type PrivacyPageText = { -readonly [K in keyof typeof privacyPageDefaults]: string };
export type PrivacySection = { heading: string; body: string };

export function privacyPageWithDefaults(doc: Partial<Record<keyof PrivacyPageText, string | null | undefined>> | null | undefined) {
  const out = { ...privacyPageDefaults } as PrivacyPageText;
  for (const key of Object.keys(privacyPageDefaults) as (keyof PrivacyPageText)[]) {
    const v = doc?.[key];
    if (typeof v === "string" && v.trim()) out[key] = v;
  }
  return out;
}

/** Date shown as "Last updated" after the first seed. */
export const privacyUpdated = "2026-12-09";

export const privacySections: PrivacySection[] = [
  {
    heading: "Who we are",
    body: "This website is run by Dekimo, an independent electronics solution provider with offices in Belgium, the Netherlands, France, Germany and the United Kingdom.\n\nFor anything about your personal data, email {email}.",
  },
  {
    heading: "Visiting this website",
    body: "We use no advertising or tracking tools on this website, and we set no cookies for visitors. Only staff who log in to manage the website get a login cookie.\n\nWe count visits with Vercel Web Analytics, a service of Vercel, which hosts this website. It sets no cookies and does not store your IP address. It records the page you view, the website you came from, and your country, browser and type of device, and shows us only totals. We use these figures to see which pages are read and to improve the website.\n\nFonts, images and the company film come from our own website. The film only loads when you press play.\n\nLike every website, our server receives the technical data your browser sends with each request, such as your IP address and browser type. We use it only to deliver the website and keep it secure.",
  },
  {
    heading: "Links to other websites",
    body: "Some links take you to other websites: directions open Google Maps, and share buttons open LinkedIn or your email program. Once you are there, that website's own privacy policy applies.",
  },
  {
    heading: "Job applications",
    body: "When you apply through the form on a vacancy or on the careers page, we store:\n\n- your name and email address\n- your message and your CV, if you add them\n- the vacancy, or the area and location you chose for an open application\n- the language of the website and the moment you gave your consent\n\nWe use this only to assess your application and contact you about it. We store it because you agree to it with the checkbox on the form.\n\nOnly the Dekimo staff who handle recruitment for the office concerned, and the administrators of this website, can see your application.\n\nYour application and CV are deleted automatically {months} months after they arrive. You can withdraw your consent at any time by emailing {email}; we then delete your application straight away.",
  },
  {
    heading: "When you email us",
    body: "If you email us or one of the contact persons on this website, we use your message and contact details to answer you.",
  },
  {
    heading: "Your rights",
    body: "Under the General Data Protection Regulation (GDPR) you can ask us to:\n\n- show you the personal data we hold about you\n- correct it\n- delete it\n- limit how we use it, or object to its use\n- give it to you in a format you can pass on\n\nWhere we use your data because you agreed to it, you can withdraw that consent at any time. Email {email}.\n\nYou can also lodge a complaint with the data protection authority in your country.",
  },
  {
    heading: "Changes to this statement",
    body: "We update this statement when the website changes. The date at the top shows the latest version.",
  },
];

type Translated = "fr" | "de" | "nl";

/** Label of the link in the footer and next to the consent checkbox. */
export const privacyLinkLabel: Record<"en" | Translated, string> = {
  en: "Privacy statement",
  fr: "Déclaration de confidentialité",
  de: "Datenschutzerklärung",
  nl: "Privacyverklaring",
};

export const privacyPageTranslations: Record<Translated, { text: PrivacyPageText; sections: PrivacySection[] }> = {
  fr: {
    text: {
      metaTitle: "{name}",
      metaDescription:
        "Comment le site de Dekimo traite vos données personnelles : aucun cookie de suivi, et des candidatures supprimées après une durée fixe.",
      eyebrow: "Confidentialité",
      heading: "{name}",
      intro: "Comment ce site traite vos données personnelles, et ce que vous pouvez nous demander.",
      updatedLabel: "Dernière mise à jour",
      tocLabel: "Sur cette page",
      questionsHeading: "Une question sur vos données ?",
      questionsBody: "Écrivez-nous et nous vous répondrons dès que possible.",
      close: "Fermer",
    },
    sections: [
      {
        heading: "Qui nous sommes",
        body: "Ce site est géré par Dekimo, fournisseur indépendant de solutions électroniques, avec des bureaux en Belgique, aux Pays-Bas, en France, en Allemagne et au Royaume-Uni.\n\nPour toute question sur vos données personnelles, écrivez à {email}.",
      },
      {
        heading: "Visite de ce site",
        body: "Nous n'utilisons sur ce site aucun outil de publicité ou de suivi, et nous ne plaçons aucun cookie chez les visiteurs. Seuls les collaborateurs qui se connectent pour gérer le site reçoivent un cookie de connexion.\n\nNous comptons les visites avec Vercel Web Analytics, un service de Vercel, qui héberge ce site. Il ne place aucun cookie et ne conserve pas votre adresse IP. Il enregistre la page consultée, le site d'où vous venez, ainsi que votre pays, votre navigateur et votre type d'appareil, et ne nous montre que des totaux. Nous utilisons ces chiffres pour voir quelles pages sont lues et améliorer le site.\n\nLes polices, les images et le film d'entreprise proviennent de notre propre site. Le film ne se charge que lorsque vous appuyez sur lecture.\n\nComme tout site web, notre serveur reçoit les données techniques que votre navigateur envoie à chaque requête, comme votre adresse IP et le type de navigateur. Nous les utilisons uniquement pour afficher le site et le sécuriser.",
      },
      {
        heading: "Liens vers d'autres sites",
        body: "Certains liens mènent vers d'autres sites : l'itinéraire ouvre Google Maps, et les boutons de partage ouvrent LinkedIn ou votre messagerie. Sur ces sites, leur propre politique de confidentialité s'applique.",
      },
      {
        heading: "Candidatures",
        body: "Lorsque vous postulez via le formulaire d'une offre ou de la page carrières, nous conservons :\n\n- votre nom et votre adresse e-mail\n- votre message et votre CV, si vous les ajoutez\n- l'offre, ou le domaine et le lieu choisis pour une candidature spontanée\n- la langue du site et le moment où vous avez donné votre consentement\n\nNous les utilisons uniquement pour évaluer votre candidature et vous contacter à ce sujet. Nous les conservons parce que vous y consentez en cochant la case du formulaire.\n\nSeuls les collaborateurs de Dekimo chargés du recrutement pour le bureau concerné, et les administrateurs de ce site, peuvent voir votre candidature.\n\nVotre candidature et votre CV sont supprimés automatiquement {months} mois après leur réception. Vous pouvez retirer votre consentement à tout moment en écrivant à {email} ; nous supprimons alors votre candidature immédiatement.",
      },
      {
        heading: "Lorsque vous nous écrivez",
        body: "Si vous nous écrivez, à nous ou à l'une des personnes de contact de ce site, nous utilisons votre message et vos coordonnées pour vous répondre.",
      },
      {
        heading: "Vos droits",
        body: "En vertu du Règlement général sur la protection des données (RGPD), vous pouvez nous demander de :\n\n- vous montrer les données personnelles que nous détenons sur vous\n- les corriger\n- les supprimer\n- limiter leur utilisation, ou vous y opposer\n- vous les remettre dans un format que vous pouvez transmettre\n\nLorsque nous utilisons vos données parce que vous y avez consenti, vous pouvez retirer ce consentement à tout moment. Écrivez à {email}.\n\nVous pouvez aussi introduire une plainte auprès de l'autorité de protection des données de votre pays.",
      },
      {
        heading: "Modifications de cette déclaration",
        body: "Nous mettons cette déclaration à jour lorsque le site change. La date en haut de la page indique la dernière version.",
      },
    ],
  },
  de: {
    text: {
      metaTitle: "{name}",
      metaDescription:
        "Wie die Website von Dekimo mit Ihren personenbezogenen Daten umgeht: keine Tracking-Cookies, und Bewerbungen werden nach einer festen Frist gelöscht.",
      eyebrow: "Datenschutz",
      heading: "{name}",
      intro: "Wie diese Website mit Ihren personenbezogenen Daten umgeht und was Sie von uns verlangen können.",
      updatedLabel: "Zuletzt aktualisiert",
      tocLabel: "Auf dieser Seite",
      questionsHeading: "Fragen zu Ihren Daten?",
      questionsBody: "Schreiben Sie uns, wir antworten so schnell wie möglich.",
      close: "Schließen",
    },
    sections: [
      {
        heading: "Wer wir sind",
        body: "Diese Website wird von Dekimo betrieben, einem unabhängigen Anbieter von Elektroniklösungen mit Standorten in Belgien, den Niederlanden, Frankreich, Deutschland und dem Vereinigten Königreich.\n\nBei Fragen zu Ihren personenbezogenen Daten schreiben Sie an {email}.",
      },
      {
        heading: "Besuch dieser Website",
        body: "Wir verwenden auf dieser Website keine Werbe- oder Tracking-Tools und setzen bei Besuchern keine Cookies. Nur Mitarbeitende, die sich zur Pflege der Website anmelden, erhalten ein Anmelde-Cookie.\n\nBesuche zählen wir mit Vercel Web Analytics, einem Dienst von Vercel, das diese Website hostet. Er setzt keine Cookies und speichert Ihre IP-Adresse nicht. Er erfasst die aufgerufene Seite, die Website, von der Sie kommen, sowie Ihr Land, Ihren Browser und Ihren Gerätetyp, und zeigt uns nur Summen. Wir nutzen diese Zahlen, um zu sehen, welche Seiten gelesen werden, und um die Website zu verbessern.\n\nSchriften, Bilder und der Unternehmensfilm kommen von unserer eigenen Website. Der Film wird erst geladen, wenn Sie auf Abspielen drücken.\n\nWie jede Website empfängt unser Server die technischen Daten, die Ihr Browser bei jeder Anfrage sendet, etwa Ihre IP-Adresse und den Browsertyp. Wir nutzen sie nur, um die Website auszuliefern und abzusichern.",
      },
      {
        heading: "Links zu anderen Websites",
        body: "Einige Links führen zu anderen Websites: Die Routenplanung öffnet Google Maps, die Teilen-Schaltflächen öffnen LinkedIn oder Ihr E-Mail-Programm. Dort gilt die Datenschutzerklärung der jeweiligen Website.",
      },
      {
        heading: "Bewerbungen",
        body: "Wenn Sie sich über das Formular einer Stelle oder der Karriereseite bewerben, speichern wir:\n\n- Ihren Namen und Ihre E-Mail-Adresse\n- Ihre Nachricht und Ihren Lebenslauf, falls Sie diese hinzufügen\n- die Stelle, oder bei einer Initiativbewerbung den gewählten Bereich und Standort\n- die Sprache der Website und den Zeitpunkt Ihrer Einwilligung\n\nWir nutzen diese Daten nur, um Ihre Bewerbung zu prüfen und Sie dazu zu kontaktieren. Wir speichern sie, weil Sie mit dem Kontrollkästchen im Formular zustimmen.\n\nNur die Dekimo-Mitarbeitenden, die für die Personalgewinnung des betreffenden Standorts zuständig sind, und die Administratoren dieser Website können Ihre Bewerbung sehen.\n\nIhre Bewerbung und Ihr Lebenslauf werden {months} Monate nach Eingang automatisch gelöscht. Sie können Ihre Einwilligung jederzeit per E-Mail an {email} widerrufen; wir löschen Ihre Bewerbung dann sofort.",
      },
      {
        heading: "Wenn Sie uns schreiben",
        body: "Wenn Sie uns oder einer Kontaktperson auf dieser Website schreiben, nutzen wir Ihre Nachricht und Ihre Kontaktdaten, um Ihnen zu antworten.",
      },
      {
        heading: "Ihre Rechte",
        body: "Nach der Datenschutz-Grundverordnung (DSGVO) können Sie von uns verlangen:\n\n- Auskunft über die personenbezogenen Daten, die wir über Sie speichern\n- deren Berichtigung\n- deren Löschung\n- die Einschränkung ihrer Verarbeitung, oder Sie können ihr widersprechen\n- ihre Herausgabe in einem Format, das Sie weitergeben können\n\nWenn wir Ihre Daten auf Grundlage Ihrer Einwilligung verarbeiten, können Sie diese jederzeit widerrufen. Schreiben Sie an {email}.\n\nSie können sich außerdem bei der Datenschutzaufsichtsbehörde Ihres Landes beschweren.",
      },
      {
        heading: "Änderungen dieser Erklärung",
        body: "Wir aktualisieren diese Erklärung, wenn sich die Website ändert. Das Datum oben auf der Seite zeigt die aktuelle Fassung.",
      },
    ],
  },
  nl: {
    text: {
      metaTitle: "{name}",
      metaDescription:
        "Hoe de website van Dekimo met je persoonsgegevens omgaat: geen trackingcookies, en sollicitaties worden na een vaste termijn verwijderd.",
      eyebrow: "Privacy",
      heading: "{name}",
      intro: "Hoe deze website met je persoonsgegevens omgaat, en wat je ons kunt vragen.",
      updatedLabel: "Laatst bijgewerkt",
      tocLabel: "Op deze pagina",
      questionsHeading: "Vragen over je gegevens?",
      questionsBody: "Mail ons en we antwoorden zo snel mogelijk.",
      close: "Sluiten",
    },
    sections: [
      {
        heading: "Wie we zijn",
        body: "Deze website wordt beheerd door Dekimo, een onafhankelijke aanbieder van elektronicaoplossingen met vestigingen in België, Nederland, Frankrijk, Duitsland en het Verenigd Koninkrijk.\n\nVoor alles over je persoonsgegevens mail je naar {email}.",
      },
      {
        heading: "Deze website bezoeken",
        body: "We gebruiken op deze website geen advertentie- of trackingtools en plaatsen geen cookies bij bezoekers. Alleen medewerkers die inloggen om de website te beheren, krijgen een inlogcookie.\n\nWe tellen bezoeken met Vercel Web Analytics, een dienst van Vercel, dat deze website host. Die plaatst geen cookies en bewaart je IP-adres niet. Ze registreert de pagina die je bekijkt, de website waar je vandaan komt, en je land, browser en type toestel, en toont ons alleen totalen. We gebruiken die cijfers om te zien welke pagina's gelezen worden en om de website te verbeteren.\n\nLettertypes, afbeeldingen en de bedrijfsfilm komen van onze eigen website. De film laadt pas wanneer je op afspelen drukt.\n\nZoals elke website ontvangt onze server de technische gegevens die je browser bij elk verzoek meestuurt, zoals je IP-adres en browsertype. We gebruiken die alleen om de website te tonen en te beveiligen.",
      },
      {
        heading: "Links naar andere websites",
        body: "Sommige links brengen je naar andere websites: routebeschrijvingen openen Google Maps, en deelknoppen openen LinkedIn of je e-mailprogramma. Daar geldt het privacybeleid van die website.",
      },
      {
        heading: "Sollicitaties",
        body: "Wanneer je solliciteert via het formulier bij een vacature of op de carrièrepagina, bewaren we:\n\n- je naam en e-mailadres\n- je bericht en je cv, als je die toevoegt\n- de vacature, of het domein en de locatie die je koos voor een open sollicitatie\n- de taal van de website en het moment waarop je toestemming gaf\n\nWe gebruiken dit alleen om je sollicitatie te beoordelen en je erover te contacteren. We bewaren het omdat je daarmee instemt via het vakje op het formulier.\n\nAlleen de Dekimo-medewerkers die de werving voor de betreffende vestiging doen, en de beheerders van deze website, kunnen je sollicitatie zien.\n\nJe sollicitatie en cv worden {months} maanden na ontvangst automatisch verwijderd. Je kunt je toestemming altijd intrekken door te mailen naar {email}; we verwijderen je sollicitatie dan meteen.",
      },
      {
        heading: "Wanneer je ons mailt",
        body: "Als je ons of een van de contactpersonen op deze website mailt, gebruiken we je bericht en contactgegevens om je te antwoorden.",
      },
      {
        heading: "Je rechten",
        body: "Volgens de Algemene Verordening Gegevensbescherming (AVG) kun je ons vragen om:\n\n- je te tonen welke persoonsgegevens we over je hebben\n- ze te verbeteren\n- ze te verwijderen\n- het gebruik ervan te beperken, of er bezwaar tegen te maken\n- ze je te bezorgen in een formaat dat je kunt doorgeven\n\nAls we je gegevens gebruiken omdat je ermee instemde, kun je die toestemming altijd intrekken. Mail naar {email}.\n\nJe kunt ook een klacht indienen bij de gegevensbeschermingsautoriteit in je land.",
      },
      {
        heading: "Wijzigingen in deze verklaring",
        body: "We passen deze verklaring aan wanneer de website verandert. De datum bovenaan toont de laatste versie.",
      },
    ],
  },
};
