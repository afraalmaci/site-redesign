import type { Field, GlobalConfig } from "payload";
import { hiddenForRecruiters, isAdminOrEditor, publishedOrLoggedIn } from "../access";
import { newsPageDefaults } from "../../lib/news-page";
import { revalidateGlobalAfterChange } from "../revalidate";

type Key = keyof typeof newsPageDefaults;
const text = (name: Key, opts: { long?: boolean; description?: string } = {}): Field => {
  const admin = { placeholder: newsPageDefaults[name], description: opts.description };
  return opts.long ? { name, type: "textarea", localized: true, admin } : { name, type: "text", localized: true, admin };
};

/** Texts of /news and the article pages. The articles themselves are in the News collection. */
export const NewsPage: GlobalConfig = {
  slug: "news-page",
  label: "News page",
  admin: { hidden: hiddenForRecruiters, group: "News", description: "Texts around the news. Articles are edited under News → News." },
  // Drafts: changes are saved as a draft (live preview) and go online with "Publish".
  access: { read: publishedOrLoggedIn, update: isAdminOrEditor },
  versions: { drafts: { autosave: { interval: 2000 } }, max: 20 },
  hooks: { afterChange: [revalidateGlobalAfterChange] },
  fields: [
    { type: "collapsible", label: "Overview", fields: [text("eyebrow"), text("heading"), text("intro", { long: true }), text("latest"), text("filterAll"), text("filterOlder"), text("count", { description: "{count} = number of articles." })] },
    {
      type: "collapsible",
      label: "Article",
      fields: [
        text("readMore"),
        text("back"),
        text("moreHeading"),
        text("previous"),
        text("next"),
        text("shareHeading"),
        text("shareLinkedIn"),
        text("shareEmail"),
        text("copyLink"),
        text("linkCopied"),
        text("onlyIn", { description: "Shown on articles without their own text in this language. {language} = the language it is written in." }),
      ],
    },
    { type: "collapsible", label: "SEO", fields: [text("metaTitle"), text("metaDescription", { long: true })] },
  ],
};
