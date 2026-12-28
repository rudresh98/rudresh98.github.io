// Every language's messages in one static import, registered so messagesFor works synchronously for all of
// them. Only the build (sitemap, llms.txt) and the tests import this; the app loads languages one at a time.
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
import { registerMessages } from "./index";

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
registerMessages(messages);
