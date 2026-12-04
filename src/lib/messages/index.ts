// Browser-safe and asset-free: every language's messages, looked up by locale code.
import type { Locale } from "../i18n";
import { en, type Messages } from "./en";
import { hi } from "./hi";
import { zh } from "./zh";
import { ja } from "./ja";
import { ms } from "./ms";
import { de } from "./de";
import { fr } from "./fr";
import { es } from "./es";
import { it } from "./it";
import { nl } from "./nl";
import { sv } from "./sv";

export type { Messages };
export const messages: Record<Locale, Messages> = {
  en,
  hi,
  zh,
  ja,
  ms,
  de,
  fr,
  es,
  it,
  nl,
  sv,
};
export const messagesFor = (locale: Locale): Messages => messages[locale];
