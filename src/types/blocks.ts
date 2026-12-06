import type { Locale } from "@/i18n";
/**
 * Block contracts.
 *
 * Every page section is a self-contained block that receives its content
 * via props. Each `*Block` type below is designed to map 1:1 onto a Payload
 * CMS block later (`blockType` = Payload block slug, remaining keys = fields).
 */
import type { UiLabels } from "@/lib/labels";
import type { MapCity } from "@/v5/scene/map-data";

export type Link = {
  label: string;
  href: string;
};

/** Stand-in for a Payload `upload` relation until real media exists. */
export type Media = {
  /** What the final photo/video should show. Rendered on the placeholder. */
  placeholder: string;
  alt: string;
  src?: string;
  width?: number;
  height?: number;
  /** Where the image came from (e.g. "dekimo.com"), for review purposes. */
  credit?: string;
};

export type Stat = {
  value: number;
  suffix?: string;
  label: string;
};

export type Certification = {
  label: string;
  detail: string;
  href?: string;
};

export type Service = {
  slug: string;
  title: string;
  summary: string;
  capabilities: string[];
  href: string;
};

export type CaseStudy = {
  slug: string;
  client: string;
  sector: string;
  services: string[];
  title: string;
  summary: string;
  highlights: string[];
  href: string;
  media: Media;
  /** Client logo, shown when there is no product photo. */
  logo?: Media;
};

export type LocationGroup = {
  label: string;
  cities: { name: string; country: string }[];
};

/* ---------- Blocks ---------- */

export type HeroBlock = {
  blockType: "hero";
  eyebrow: string;
  heading: string;
  /** Optional part of the heading rendered with emphasis. */
  headingAccent?: string;
  intro: string;
  primaryCta: Link;
  secondaryCta?: Link;
  media?: Media;
  secondaryMedia?: Media;
  /** Small facts shown inside the hero (direction-specific usage). */
  facts?: { label: string; value: string }[];
};

export type StatsBlock = {
  blockType: "stats";
  eyebrow?: string;
  heading?: string;
  stats: Stat[];
  certifications: Certification[];
};

export type ServicesBlock = {
  blockType: "services";
  eyebrow: string;
  heading: string;
  intro: string;
  services: Service[];
  cta?: Link;
};

export type CasesBlock = {
  blockType: "cases";
  eyebrow: string;
  heading: string;
  intro?: string;
  cases: CaseStudy[];
  cta: Link;
};

export type ProcessBlock = {
  blockType: "process";
  eyebrow: string;
  heading: string;
  intro: string;
  steps: { title: string; body: string; serviceSlug: string }[];
};

export type LogosBlock = {
  blockType: "logos";
  heading: string;
  clients: string[];
};

export type LocationsBlock = {
  blockType: "locations";
  eyebrow: string;
  heading: string;
  intro: string;
  groups: LocationGroup[];
  cta?: Link;
};

export type CareersBlock = {
  blockType: "careers";
  eyebrow: string;
  heading: string;
  intro: string;
  values: { title: string; body: string }[];
  tracks: { title: string; body: string; href: string }[];
  media?: Media;
  cta: Link;
};

export type Block =
  | HeroBlock
  | StatsBlock
  | ServicesBlock
  | CasesBlock
  | ProcessBlock
  | LogosBlock
  | LocationsBlock
  | CareersBlock
  | HeroScrubBlock
  | HeroDiveBlock
  | Hero3DBlock
  | HeroBuildBlock
  | StatementBlock
  | ServicesShowcaseBlock
  | CaseFeatureBlock
  | CompanyFilmBlock;

/** The company film section; its content comes from the Company film global. */
export type CompanyFilmBlock = { blockType: "companyFilm"; locale: Locale; tone?: "light" | "dark" };

/* ---------- Round 2 blocks ---------- */

export type HeroScrubBlock = {
  blockType: "heroScrub";
  heading: string;
  intro: string;
  primaryCta: Link;
  secondaryCta?: Link;
  /** Frame shown before interaction (design / scan state). */
  startFrame: Media;
  /** Frame revealed by moving the pointer (the real product). */
  endFrame: Media;
  /** Lifecycle stages marked along the bottom ruler. */
  stages: string[];
  /** Short instruction for pointer users. */
  hint: string;
};

/** Round 3: scroll-driven camera "dive" through a sequence of photos. */
export type HeroDiveBlock = {
  blockType: "heroDive";
  heading: string;
  intro: string;
  primaryCta: Link;
  secondaryCta?: Link;
  /** Shots the camera travels through, in order. */
  shots: {
    media: Media;
    /** Point the camera pushes into, in % of the image (0–100). */
    focus: { x: number; y: number };
    /** Short documentary-style caption shown while this shot is on screen. */
    caption?: string;
  }[];
  scrollHint: string;
};

/** Round 4: real-time 3D board, scroll-driven camera. */
export type Hero3DBlock = {
  blockType: "hero3d";
  heading: string;
  intro: string;
  primaryCta: Link;
  secondaryCta?: Link;
  /** Captions shown at given scroll windows (0–1). */
  captions: { text: string; from: number; to: number }[];
  scrollHint: string;
  /** Text alternative for the 3D scene. */
  sceneDescription: string;
};

/** Round 5: board builds itself through the lifecycle, ends in a location map. */
/* Interface texts and map points are filled in by the CMS adapter; components fall back to defaults. */
export type HeroBuildBlock = {
  blockType: "heroBuild";
  heading: string;
  intro: string;
  primaryCta: Link;
  secondaryCta?: Link;
  scrollHint: string;
  /** One stop per lifecycle stage; links to the service page. */
  /** details: up to two short boxes shown next to the stage card (desktop). */
  stages: { title: string; body: string; href: string; details?: { label: string; body: string }[] }[];
  closing: { heading: string; body: string; cta: Link };
  sceneDescription: string;
  /** Round 6: overlays sit on liquid-glass panels. */
  glass?: boolean;
  labels?: UiLabels;
  /** Locations lit on the closing map (from Offices). */
  mapCities?: MapCity[];
};

export type StatementBlock = {
  blockType: "statement";
  /** Rich-ish text: segments marked `strong` render in full ink. */
  segments: { text: string; strong?: boolean }[];
  media: Media;
  caption: string;
  footnote: string;
  /** Locale prefix (e.g. "/en"); certificate names in the footnote then link to /quality. */
  linkPrefix?: string;
  /** Round 6: rounded photo. */
  glass?: boolean;
};

export type ServicesShowcaseBlock = {
  blockType: "servicesShowcase";
  heading: string;
  intro: string;
  items: { service: Service; media: Media }[];
  /** Round 6: rounded media with a liquid-glass label over the photo. */
  glass?: boolean;
  labels?: UiLabels;
};

export type CaseFeatureBlock = {
  blockType: "caseFeature";
  heading: string;
  cases: CaseStudy[];
  cta: Link;
  /** Round 6: rounded media with a liquid-glass label over the photo. */
  glass?: boolean;
  labels?: UiLabels;
};

export type DirectionMeta = {
  id: string;
  name: string;
  concept: string;
  appealsTo: string;
  pros: string[];
  cons: string[];
  palette: { name: string; value: string }[];
  typography: string;
  motion: string;
};
