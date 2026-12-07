/**
 * Careers texts. Editable per language in Payload (global "Careers page");
 * these English defaults fill anything left empty. Track and value copy
 * follows dekimo.com/jobs (2026-12-05).
 */
export const careersDefaults = {
  metaTitle: "Jobs at Dekimo",
  metaDescription:
    "Open positions at Dekimo in development, consultancy, test and certification. 480 professionals in 25 locations.",
  heading: "Jobs at Dekimo",
  intro:
    "480 professionals in 25 locations. Work in our own offices or at our customers' offices, on electronics and software for smart systems.",
  ctaLabel: "See open positions",
  /** {n} = number of open positions. */
  positionsCount: "{n} open positions",
  tracksHeading: "Where you could work",
  jobsHeading: "Open positions",
  filterTrack: "Area",
  filterLocation: "Location",
  allTracks: "All",
  allLocations: "All locations",
  noResults: "No open positions here right now. Send us an open application below.",
  valuesHeading: "Dekimo values",
  openHeading: "Open application",
  openBody: "No vacancy that fits? Tell us what you do and where you would like to work.",
  backToJobs: "All open positions",
  /** {date} = posting date. */
  postedOn: "Posted {date}",
  /** {language} = language name, e.g. "Dutch". */
  writtenIn: "This vacancy is written in {language}.",
  applyHeading: "Apply for this job",
  contactHeading: "Questions about this job?",
  /** {name} = contact person. */
  contactLinkedIn: "{name} on LinkedIn",
  shareHeading: "Share this vacancy",
  shareLinkedIn: "LinkedIn",
  shareEmail: "Email",
  copyLink: "Copy link",
  linkCopied: "Link copied",
  formName: "Name",
  formEmail: "Email",
  formMessage: "Something you want to say?",
  formCv: "Your CV",
  formCvHint: "PDF or Word, up to 10 MB.",
  formTrack: "Area",
  formOffice: "Preferred location",
  formAny: "No preference",
  /** {months} = how long applications are kept. */
  formConsent: "I agree that Dekimo stores my application and CV to process it. Both are deleted after {months} months.",
  formPrivacyLink: "Read the privacy statement",
  formSubmit: "Apply!",
  formSending: "Sending…",
  formSuccessHeading: "Thank you!",
  formSuccessBody: "We received your application and will contact you as soon as possible.",
  errorRequired: "Please fill in this field.",
  errorEmail: "Please enter a valid email address.",
  errorCvType: "Please upload a PDF or Word file.",
  errorCvSize: "The file is larger than 10 MB.",
  errorConsent: "Please agree to the privacy statement.",
  errorGeneric: "Something went wrong. Please try again, or email info@dekimo.com.",
} as const;

export type CareersText = { -readonly [K in keyof typeof careersDefaults]: string };
export type CareersTrack = { track: string; title: string; body: string; points: string[] };
export type CareersValue = { title: string; body: string };

/** dekimo.com/jobs track blurbs. */
export const defaultTracks: CareersTrack[] = [
  {
    track: "development",
    title: "Development",
    body: "Work in our offices on electronics and software for smart systems.",
    points: ["Join our tight internal teams", "Build Dekimo solutions", "Learn on the job", "Participate in various projects"],
  },
  {
    track: "consultancy",
    title: "Consultancy",
    body: "Work at our customers' offices on electronics and software for smart systems.",
    points: ["Join a customer team", "Leverage your expertise", "Develop your skills", "Experience various customer environments"],
  },
  {
    track: "test-and-certification",
    title: "Test and Certification",
    body: "Job opportunities for the Blue Guide EMC Lab in Erpe-Mere.",
    points: [],
  },
  {
    track: "other",
    title: "Other",
    body: "See how you can reinforce the Dekimo staff. Make a difference in:",
    points: ["Management", "Sales", "Support"],
  },
];

export const defaultValues: CareersValue[] = [
  { title: "Open culture", body: "We encourage people to share ideas and knowledge throughout the company." },
  { title: "Fair business", body: "We highly value fair business practices at all levels. Our employees are our most valuable assets." },
  { title: "Innovation", body: "We build a smarter future with state-of-the-art technology." },
  {
    title: "Technical excellence",
    body: "We challenge ourselves to deliver the highest level of quality in what we do, staying up-to-date in our field.",
  },
];

type Maybe = string | null | undefined;
type CareersDoc = Partial<Record<keyof CareersText, Maybe>> & {
  tracks?: { track: string; title?: Maybe; body?: Maybe; points?: { label?: Maybe }[] | null }[] | null;
  values?: { title?: Maybe; body?: Maybe }[] | null;
};

const filled = (v: Maybe): v is string => typeof v === "string" && v.trim() !== "";

/** CMS values over the defaults. */
export function careersWithDefaults(doc: CareersDoc | null | undefined) {
  const text = { ...careersDefaults } as CareersText;
  for (const key of Object.keys(careersDefaults) as (keyof CareersText)[]) {
    const v = doc?.[key];
    if (filled(v)) text[key] = v;
  }
  const tracks = defaultTracks.map((d) => {
    const row = doc?.tracks?.find((t) => t.track === d.track);
    const points = (row?.points ?? []).map((p) => p.label).filter(filled);
    return {
      track: d.track,
      title: filled(row?.title) ? row.title : d.title,
      body: filled(row?.body) ? row.body : d.body,
      points: row ? points : d.points,
    };
  });
  const values = doc?.values?.length
    ? doc.values.flatMap((v) => (filled(v.title) ? [{ title: v.title, body: v.body ?? "" }] : []))
    : defaultValues;
  return { text, tracks, values };
}

export type Careers = ReturnType<typeof careersWithDefaults>;
