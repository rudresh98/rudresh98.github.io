// Browser-safe and asset-free: each language's messages, looked up by locale code. English ships with the app;
// every other language is its own chunk, loaded only when a visitor is in that language, so English readers
// never download ten dictionaries they will not see.
import { defaultLocale, type Locale } from "../i18n";
import { en, type Messages } from "./en";

export type { Messages };

const loaders: Record<Exclude<Locale, "en">, () => Promise<Messages>> = {
  hi: () => import("./hi").then((m) => m.hi),
  zh: () => import("./zh").then((m) => m.zh),
  ja: () => import("./ja").then((m) => m.ja),
  ms: () => import("./ms").then((m) => m.ms),
  de: () => import("./de").then((m) => m.de),
  fr: () => import("./fr").then((m) => m.fr),
  es: () => import("./es").then((m) => m.es),
  it: () => import("./it").then((m) => m.it),
  nl: () => import("./nl").then((m) => m.nl),
  sv: () => import("./sv").then((m) => m.sv),
};

const loaded: Partial<Record<Locale, Messages>> = { [defaultLocale]: en };
const listeners = new Set<() => void>();
let version = 0;

// Adds dictionaries that are already in memory: the build and the tests import every language up front.
export function registerMessages(entries: Partial<Record<Locale, Messages>>) {
  Object.assign(loaded, entries);
  version += 1;
  for (const listener of listeners) listener();
}
export const hasMessages = (locale: Locale) => locale in loaded;
// Loads one language's dictionary. The router awaits this before it renders or hydrates a page in that
// language, so messagesFor can stay synchronous everywhere else.
export async function loadMessages(locale: Locale): Promise<Messages> {
  const ready = loaded[locale];
  if (ready) return ready;
  const dictionary = await loaders[locale as Exclude<Locale, "en">]();
  registerMessages({ [locale]: dictionary });
  return dictionary;
}
export const loadAllMessages = () =>
  Promise.all((Object.keys(loaders) as Locale[]).map(loadMessages));
// English until the language has loaded, so a caller that runs early never crashes.
export const messagesFor = (locale: Locale): Messages => loaded[locale] ?? en;

// For React: re-render when a dictionary arrives (useSyncExternalStore).
export function subscribeMessages(listener: () => void) {
  listeners.add(listener);
  return () => void listeners.delete(listener);
}
export const messagesVersion = () => version;
