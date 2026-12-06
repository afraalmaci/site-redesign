import { requiredInDefaultLocale } from "./fields";
import type { Block } from "payload";
import { BoldFeature, ParagraphFeature, lexicalEditor } from "@payloadcms/richtext-lexical";
import { glassField, linkGroup } from "./fields";

/**
 * Page-builder blocks. Slugs and fields mirror the block contracts in
 * src/types/blocks.ts; src/lib/cms/to-blocks.ts converts between them.
 */

export const HeroBuildBlock: Block = {
  slug: "heroBuild",
  labels: { singular: "Hero · board builds itself", plural: "Hero · board builds itself" },
  interfaceName: "HeroBuildBlockFields",
  fields: [
    { name: "heading", type: "text", localized: true, validate: requiredInDefaultLocale },
    { name: "intro", type: "textarea", localized: true, validate: requiredInDefaultLocale },
    linkGroup("primaryCta", { required: true, label: "Primary button" }),
    linkGroup("secondaryCta", { label: "Secondary button" }),
    { name: "scrollHint", type: "text", localized: true, validate: requiredInDefaultLocale, defaultValue: "Scroll to build the board" },
    {
      name: "stages",
      type: "array",
      minRows: 4,
      maxRows: 4,
      admin: { description: "One per lifecycle step of the animation, in order: design, develop, assemble, test." },
      fields: [
        { name: "title", type: "text", localized: true, validate: requiredInDefaultLocale },
        { name: "body", type: "textarea", localized: true, validate: requiredInDefaultLocale },
        { name: "href", type: "text", required: true },
        {
          name: "details",
          label: "Detail boxes",
          type: "array",
          maxRows: 2,
          admin: { description: "Optional. Up to two short boxes shown next to the stage card on large screens." },
          fields: [
            { name: "label", type: "text", localized: true, validate: requiredInDefaultLocale },
            { name: "body", type: "textarea", localized: true, validate: requiredInDefaultLocale },
          ],
        },
      ],
    },
    {
      name: "closing",
      type: "group",
      admin: { description: "Shown over the location map at the end of the animation." },
      fields: [
        { name: "heading", type: "textarea", localized: true, validate: requiredInDefaultLocale },
        { name: "body", type: "textarea", localized: true, validate: requiredInDefaultLocale },
        linkGroup("cta", { required: true, label: "Button" }),
      ],
    },
    {
      name: "sceneDescription",
      type: "textarea",
      localized: true,
      validate: requiredInDefaultLocale,
      admin: { description: "What the animation shows, for screen readers." },
    },
    glassField,
  ],
};

export const StatementBlock: Block = {
  slug: "statement",
  labels: { singular: "Statement", plural: "Statements" },
  interfaceName: "StatementBlockFields",
  fields: [
    {
      name: "text",
      type: "richText",
      localized: true,
      validate: requiredInDefaultLocale,
      admin: { description: "One paragraph. Bold words are shown in full black, the rest in grey." },
      editor: lexicalEditor({ features: () => [ParagraphFeature(), BoldFeature()] }),
    },
    { name: "image", type: "upload", relationTo: "media", required: true },
    { name: "caption", type: "text", localized: true },
    { name: "footnote", type: "textarea", localized: true },
    glassField,
  ],
};

export const ServicesShowcaseBlock: Block = {
  slug: "servicesShowcase",
  labels: { singular: "Services showcase", plural: "Services showcases" },
  interfaceName: "ServicesShowcaseBlockFields",
  fields: [
    { name: "heading", type: "text", localized: true, validate: requiredInDefaultLocale },
    { name: "intro", type: "textarea", localized: true },
    {
      name: "items",
      type: "array",
      minRows: 1,
      fields: [
        { name: "service", type: "relationship", relationTo: "services", required: true },
        {
          name: "image",
          type: "upload",
          relationTo: "media",
          admin: { description: "Optional. Leave empty to use the service's own image." },
        },
      ],
    },
    glassField,
  ],
};

export const CaseFeatureBlock: Block = {
  slug: "caseFeature",
  labels: { singular: "Featured cases", plural: "Featured cases" },
  interfaceName: "CaseFeatureBlockFields",
  fields: [
    { name: "heading", type: "text", localized: true, validate: requiredInDefaultLocale },
    {
      name: "cases",
      type: "relationship",
      relationTo: "cases",
      hasMany: true,
      required: true,
      minRows: 1,
      maxRows: 3,
      admin: { description: "First one is shown large, the next two below it." },
    },
    linkGroup("cta", { required: true, label: "Link to all cases" }),
    glassField,
  ],
};

export const CompanyFilmBlock: Block = {
  slug: "companyFilm",
  labels: { singular: "Company film", plural: "Company films" },
  interfaceName: "CompanyFilmBlockFields",
  admin: { disableBlockName: true },
  fields: [
    {
      name: "tone",
      type: "select",
      defaultValue: "light",
      options: [
        { label: "Light", value: "light" },
        { label: "Dark", value: "dark" },
      ],
      admin: { description: "The film and its texts are edited under Content → Company film." },
    },
  ],
};

export const pageBlocks = [HeroBuildBlock, StatementBlock, ServicesShowcaseBlock, CompanyFilmBlock, CaseFeatureBlock];
