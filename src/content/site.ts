/**
 * Shared Dekimo content, sourced from dekimo.com (captured 2026-11-18,
 * re-checked against the live site 2026-12-05). dekimo.com is the reference.
 * Later this becomes Payload collections/globals (Services, Cases,
 * Locations, Site settings). Keep copy factual; do not invent claims.
 */
import type {
  CaseStudy,
  Certification,
  LocationGroup,
  Service,
  Stat,
} from "@/types/blocks";

export const company = {
  name: "Dekimo",
  tagline: "Together we build the future",
  description:
    "Dekimo is a leading independent electronic services supplier. Customer satisfaction is our most important achievement.",
  email: "info@dekimo.com",
  languages: ["EN", "FR", "DE"],
};

/**
 * dekimo.com homepage counters (they animate from a start value; these are the
 * final data-to-value figures): 480 employees, 25 locations, 550 customers,
 * 35 years. 25 locations = 11 development/PCBA + 13 consultancy + 1 lab,
 * spread over 19 cities in 5 countries.
 */
export const stats: Stat[] = [
  { value: 480, suffix: "+", label: "Professionals" },
  { value: 550, suffix: "+", label: "Customers" },
  { value: 25, label: "Locations" },
  { value: 5, label: "Countries" },
];

export const certifications: Certification[] = [
  { label: "ISO 9001:2015", detail: "Certified quality management", href: "/quality" },
  { label: "BELAC 082-TEST", detail: "Accredited EMC test lab", href: "/quality#belac" },
];

export const services: Service[] = [
  {
    slug: "product-design",
    title: "Product design",
    summary:
      "We recently partnered with Pars Pro Toto, a multidisciplinary industrial product design and innovation agency.",
    // Pars Pro Toto process steps, as listed on dekimo.com/solutions/product-design
    capabilities: ["Strategic advice", "Concept development", "Engineering", "Analysis", "Production"],
    href: "/services/product-design",
  },
  {
    slug: "development",
    title: "Development",
    summary:
      "We develop applications for PC-platforms, embedded software, micro-controllers and PICs, FPGA apps in VHDL, electronic design (digital and analog), advanced PCB routing and mechatronics.",
    capabilities: [
      "Software development",
      "PCB board design and prototyping",
      "Embedded software development",
      "FPGA & CPLD code development",
      "Mechanical engineering",
      "Electronic design",
      "On-site PCB design",
    ],
    href: "/services/development",
  },
  {
    slug: "consultancy",
    title: "Consultancy",
    summary:
      "We provide consultants on a time and materials basis, broadly specialized in high-tech engineering and process improvement for smart (embedded) systems.",
    capabilities: [
      "Electronics design",
      "IT project management",
      "Firmware & embedded software",
      "PCB layout",
      "Mechanical engineering",
      "Data & AI expertise",
      "Application software",
      "Process & quality support",
      "Cloud & Ops expertise",
    ],
    href: "/services/consultancy",
  },
  {
    slug: "test-certification",
    title: "Test & Certification",
    summary:
      "BGEMC Lab is a full compliant test lab for EMC, LVD, Climate and Mechanical tests. All measurements are executed conform the standards. Our lab is accredited (BELAC 082-TEST).",
    capabilities: ["Full compliant testing", "Pre-compliant measurements", "Debug corner", "Advice and support"],
    href: "/services/test-certification",
  },
  {
    slug: "pcb-assembly",
    title: "PCB Assembly",
    summary:
      "Our production plant can assemble prototypes as well as series from 100 up to 100.000 units. Dekimo values local production in order to ensure optimal quality and flexibility.",
    capabilities: ["Electronic manufacturing", "Design for manufacturing", "Protoweb online prototype ordering"],
    href: "/services/pcb-assembly",
  },
  {
    slug: "service-maintenance",
    title: "Service & Maintenance",
    summary:
      "We provide contracts for preventive and corrective maintenance, and we offer a repair service for electronics (our own developments as well as third-party electronics).",
    capabilities: ["Maintenance contracts", "Electronics repair", "Vessel tracking"],
    href: "/services/service-maintenance",
  },
];

export const sectors = [
  "Electronics industry",
  "Automotive",
  "Telecom",
  "Power electronics",
  "Pharma",
  "Medical",
  "Internet applications",
];

export const cases: CaseStudy[] = [
  {
    slug: "enovates",
    client: "eNovates",
    sector: "E-mobility",
    services: ["Development", "PCB Assembly"],
    title: "A compact, bidirectional V2G charger, designed and built to the norms",
    summary:
      "eNovates wanted to market a light and compact vehicle-to-grid charger. Dekimo designed the V2G charging station to comply with the different norms, joined their team on the software, and produces the chargers in its own assembly plant.",
    highlights: ["IP54 casing", "IK10 impact rated", "Produced in-house"],
    href: "/cases/enovates",
    media: {
      placeholder: "eNovates V2G charger on its stand",
      alt: "The eNovates V2G charger mounted on its stand",
    },
  },
  {
    slug: "lambda-x",
    client: "Lambda-X",
    sector: "Optics & medical",
    services: ["Consultancy"],
    title: "Automating builds and tests for Lambda-X's CLE MENTOR software",
    summary:
      "Dekimo Experts developed and maintained a compilation server that automates deployment, testing and code-quality measurement, helping Lambda-X finish its renewed CLE MENTOR software faster and more efficiently than usual.",
    highlights: ["Build automation", "Improved methodology", "Higher product quality"],
    href: "/cases/lambda-x",
    media: {
      placeholder: "Lambda-X NIMOevo lens inspection system",
      alt: "Lambda-X NIMOevo lens inspection equipment",
    },
  },
  {
    slug: "dalemans",
    client: "Dalemans",
    sector: "Industrial safety",
    services: ["Consultancy"],
    title: "Turning a gas detection control unit into a connected IoT product",
    summary:
      "Dekimo Experts implemented embedded software for Dalemans' new control unit, upgraded development methods and built reusable modules. The project was finished in a shorter period than usual.",
    highlights: ["Embedded software", "Reusable modules", "Shorter lead time"],
    href: "/cases/dalemans",
    media: {
      placeholder: "Dalemans gas detection control unit",
      alt: "Dalemans gas detection control unit",
    },
  },
  {
    slug: "lopos",
    client: "Lopos",
    sector: "Wearables",
    services: ["PCB Assembly"],
    title: "Prioritised production of a social-distancing wearable",
    summary:
      "Lopos, a spinoff of imec and UGent, created a sensor that alarms and vibrates when two devices come within one and a half metres. Dekimo prioritised production to meet the demand.",
    highlights: ["imec & UGent spinoff", "1.5 m distance alarm", "No private data stored"],
    href: "/cases/lopos",
    media: {
      placeholder: "Lopos distance sensor worn on a lanyard",
      alt: "Lopos social distancing wearable",
    },
  },
];

export const clients = [
  "Volvo",
  "Thales",
  "Toyota",
  "Siemens",
  "Philips",
  "Nexperia",
  "Samsung",
  "Pfizer",
  "Cisco",
];

export const locationGroups: LocationGroup[] = [
  {
    label: "Product development & PCB Assembly",
    cities: [
      { name: "Aachen", country: "DE" },
      { name: "Cambridge", country: "UK" },
      { name: "Erpe-Mere", country: "BE" },
      { name: "Essen", country: "DE" },
      { name: "Gent", country: "BE" },
      { name: "Goes", country: "NL" },
      { name: "Leuven", country: "BE" },
      { name: "Louvain-la-Neuve", country: "BE" },
      { name: "Turnhout", country: "BE" },
      { name: "Paris", country: "FR" },
    ],
  },
  {
    label: "On-site Consultancy",
    cities: [
      { name: "Cologne", country: "DE" },
      { name: "Darmstadt", country: "DE" },
      { name: "Delft", country: "NL" },
      { name: "Eindhoven", country: "NL" },
      { name: "Enschede", country: "NL" },
      { name: "Gent", country: "BE" },
      { name: "Leuven", country: "BE" },
      { name: "Lille", country: "FR" },
      { name: "Louvain-la-Neuve", country: "BE" },
      { name: "Paris", country: "FR" },
      { name: "Stuttgart", country: "DE" },
      { name: "Utrecht", country: "NL" },
      { name: "Zwolle", country: "NL" },
    ],
  },
  {
    label: "Test & Certification Lab",
    cities: [{ name: "Erpe-Mere", country: "BE" }],
  },
];

export const values = [
  {
    title: "Open culture",
    body: "We encourage people to share ideas and knowledge throughout the company.",
  },
  {
    title: "Fair business",
    body: "We highly value fair business practices at all levels. Our employees are our most valuable assets.",
  },
  {
    title: "Innovation",
    body: "We build a smarter future with state-of-the-art technology.",
  },
  {
    title: "Technical excellence",
    body: "We challenge ourselves to deliver the highest level of quality in what we do, staying up-to-date in our field.",
  },
];

export const careerTracks = [
  {
    title: "Development",
    body: "Work in our offices on electronics and software for smart systems.",
    href: "/careers/development",
  },
  {
    title: "Consultancy",
    body: "Work at our customers' offices on electronics and software for smart systems.",
    href: "/careers/consultancy",
  },
  {
    title: "Test and Certification",
    body: "Work in our accredited EMC and LVD test lab, Blue Guide EMC Lab in Erpe-Mere.",
    href: "/careers/test-and-certification",
  },
  {
    title: "Other",
    body: "Management, sales and support roles across the Dekimo group.",
    href: "/careers/other",
  },
];

export const mainNav = [
  { label: "Services", href: "/services" },
  { label: "Cases", href: "/cases" },
  { label: "News", href: "/news" },
  { label: "Careers", href: "/careers" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];
