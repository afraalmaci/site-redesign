import type { Field, GlobalConfig } from "payload";
import { hiddenForRecruiters, isAdminOrEditor, publishedOrLoggedIn } from "../access";
import { defaultLabels } from "../../lib/labels";
import { revalidateGlobalAfterChange } from "../revalidate";

const help: Partial<Record<keyof typeof defaultLabels, string>> = {
  skipToContent: "First link for keyboard users; jumps past the menu.",
  home: "Screen-reader name of the logo link.",
  mainMenu: "Screen-reader name of the main menu.",
  footerMenu: "Screen-reader name of the footer menu.",
  openMenu: "Screen-reader name of the mobile menu button.",
  closeMenu: "Screen-reader name of the mobile menu button when open.",
  language: "Name of the language menu.",
  moreAbout: "Link under each service. {title} = service name, {title_lower} = service name in lowercase.",
  stepCounter: "Counter in the hero animation, e.g. \"2 of 4\". {n} = step, {total} = number of steps.",
  viewCase: "Button that appears over a case photo on hover.",
  notFoundTitle: "Browser tab title of the 404 page.",
  backHome: "Main button on the 404 and error pages.",
  orGoTo: "Above the menu links on the 404 page.",
  errorTitle: "Browser tab title of the error page.",
  errorBody: "{email} = the footer email.",
  tryAgain: "Button on the error page; loads the page again.",
};

const label = (name: keyof typeof defaultLabels): Field => ({
  name,
  type: "text",
  localized: true,
  defaultValue: defaultLabels[name],
  admin: { description: help[name], placeholder: defaultLabels[name] },
});

/** Short interface texts, translatable per language. Empty = English default. */
export const Labels: GlobalConfig = {
  slug: "labels",
  label: "UI labels",
  admin: { hidden: hiddenForRecruiters, group: "Site", description: "Short texts in buttons and menus. Leave empty to use the English default." },
  // Drafts: changes are saved as a draft (live preview) and go online with "Publish".
  access: { read: publishedOrLoggedIn, update: isAdminOrEditor },
  versions: { drafts: { autosave: { interval: 2000 } }, max: 20 },
  hooks: { afterChange: [revalidateGlobalAfterChange] },
  fields: [
    {
      type: "collapsible",
      label: "Menus & accessibility",
      fields: [label("skipToContent"), label("home"), label("mainMenu"), label("footerMenu"), label("openMenu"), label("closeMenu"), label("language")],
    },
    {
      type: "collapsible",
      label: "Blocks",
      fields: [label("moreAbout"), label("stepCounter"), label("viewCase")],
    },
    {
      type: "collapsible",
      label: "Error pages",
      admin: { description: "\"Page not found\" (404) and \"Something went wrong\" pages." },
      fields: [
        label("notFoundTitle"),
        label("notFoundEyebrow"),
        label("notFoundHeading"),
        label("notFoundBody"),
        label("orGoTo"),
        label("errorTitle"),
        label("errorEyebrow"),
        label("errorHeading"),
        label("errorBody"),
        label("tryAgain"),
        label("backHome"),
      ],
    },
  ],
};
