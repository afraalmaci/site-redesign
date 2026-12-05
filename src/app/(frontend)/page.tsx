import { redirect } from "next/navigation";
import { defaultLocale } from "@/i18n";

/** The site lives under a language prefix; "/" goes to the default language. */
export default function Root() {
  redirect(`/${defaultLocale}`);
}
