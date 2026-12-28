// Browser-safe and asset-free: the router, SEO module, sitemap generator, and every component read locales from here.
// English lives at the root (/about/); every other language lives under its own prefix (/ja/about/), so each
// language has a distinct, crawlable URL that hreflang can point at.

export const localeCodes = [
  "en",
  "hi",
  "zh",
  "ja",
  "ms",
  "de",
  "fr",
  "es",
  "it",
  "nl",
  "sv",
] as const;
export type Locale = (typeof localeCodes)[number];
export const defaultLocale: Locale = "en";

export type LocaleInfo = {
  code: Locale;
  // The language's own name, shown in the switcher and used as its accessible name, in that language.
  native: string;
  english: string;
  // The primary hreflang value, plus regional variants served by the same page (Singapore, Malaysia, Switzerland...).
  hreflang: string;
  regions: string[];
  // Open Graph locale, e.g. ja_JP.
  og: string;
  // Where the language is a priority audience; informs copy and the hreflang regions only.
  markets: string;
};

export const locales: Record<Locale, LocaleInfo> = {
  en: {
    code: "en",
    native: "English",
    english: "English",
    hreflang: "en",
    regions: [],
    og: "en_US",
    markets: "Worldwide, including Singapore and Malaysia",
  },
  hi: {
    code: "hi",
    native: "हिन्दी",
    english: "Hindi",
    hreflang: "hi",
    regions: ["hi-IN"],
    og: "hi_IN",
    markets: "India",
  },
  zh: {
    code: "zh",
    native: "简体中文",
    english: "Chinese (Simplified)",
    hreflang: "zh-Hans",
    // Singapore and Malaysia read Simplified Chinese, like mainland China.
    regions: ["zh-CN", "zh-SG", "zh-MY"],
    og: "zh_CN",
    markets: "China, Singapore, Malaysia",
  },
  ja: {
    code: "ja",
    native: "日本語",
    english: "Japanese",
    hreflang: "ja",
    regions: ["ja-JP"],
    og: "ja_JP",
    markets: "Japan",
  },
  ms: {
    code: "ms",
    native: "Bahasa Melayu",
    english: "Malay",
    hreflang: "ms",
    regions: ["ms-MY", "ms-SG"],
    og: "ms_MY",
    markets: "Malaysia, Singapore",
  },
  de: {
    code: "de",
    native: "Deutsch",
    english: "German",
    hreflang: "de",
    regions: ["de-DE", "de-CH", "de-AT"],
    og: "de_DE",
    markets: "Germany, Switzerland, Austria",
  },
  fr: {
    code: "fr",
    native: "Français",
    english: "French",
    hreflang: "fr",
    regions: ["fr-FR", "fr-CH", "fr-BE"],
    og: "fr_FR",
    markets: "France, Switzerland, Belgium",
  },
  es: {
    code: "es",
    native: "Español",
    english: "Spanish",
    hreflang: "es",
    regions: ["es-ES"],
    og: "es_ES",
    markets: "Spain",
  },
  it: {
    code: "it",
    native: "Italiano",
    english: "Italian",
    hreflang: "it",
    regions: ["it-IT", "it-CH"],
    og: "it_IT",
    markets: "Italy, Switzerland",
  },
  nl: {
    code: "nl",
    native: "Nederlands",
    english: "Dutch",
    hreflang: "nl",
    regions: ["nl-NL", "nl-BE"],
    og: "nl_NL",
    markets: "Netherlands, Belgium",
  },
  sv: {
    code: "sv",
    native: "Svenska",
    english: "Swedish",
    hreflang: "sv",
    regions: ["sv-SE"],
    og: "sv_SE",
    markets: "Sweden",
  },
};

export const localeList = localeCodes.map((code) => locales[code]);

export function isLocale(value: unknown): value is Locale {
  return (
    typeof value === "string" &&
    (localeCodes as readonly string[]).includes(value)
  );
}

const withSlash = (path: string) =>
  path === "/" ? "/" : `${path.replace(/\/+$/, "")}/`;

// The locale a URL path is in: its first segment, when that is a non-default language code.
export function localeFromPath(pathname: string): Locale {
  const first = pathname.split(/[?#]/)[0]!.split("/")[1];
  return isLocale(first) && first !== defaultLocale ? first : defaultLocale;
}

// "/ja/about/" -> "/about/"; paths without a language prefix are returned unchanged.
export function stripLocale(pathname: string): string {
  const locale = localeFromPath(pathname);
  if (locale === defaultLocale) return pathname;
  const rest = pathname.slice(`/${locale}`.length);
  return rest === "" || rest.startsWith("?") || rest.startsWith("#")
    ? `/${rest}`
    : rest;
}

// "/about" in Japanese -> "/ja/about/"; English keeps the unprefixed, trailing-slash canonical form.
// A path that already carries a language prefix is re-pointed rather than double-prefixed.
export function localePath(path: string, locale: Locale): string {
  const [pathname = "/", ...tail] = stripLocale(path).split(/(?=[?#])/);
  const clean = withSlash(pathname.startsWith("/") ? pathname : `/${pathname}`);
  const prefixed =
    locale === defaultLocale
      ? clean
      : `/${locale}${clean === "/" ? "/" : clean}`;
  return prefixed + tail.join("");
}

// Pages whose headline, intro, section headings, and SEO text are written in every language. All other pages
// (case studies, the training catalogue and course syllabi, app pages, the skills and experience detail) show localized chrome around
// English content, so they canonicalize to English and carry no language alternates.
export const translatedPaths = [
  "/",
  "/about",
  "/contact",
  "/projects",
  "/forward-deployed-engineer",
  "/genai-developer",
  "/full-stack-developer",
] as const;
export function isTranslatedPath(path: string) {
  const clean = withSlash(stripLocale(path)).replace(/(.)\/$/, "$1");
  return (translatedPaths as readonly string[]).includes(clean);
}

// A language-prefixed URL of a page that is not translated: the English page inside translated chrome. Search
// engines are told not to index it (the English URL is the page), so it has no canonical or hreflang of its own.
export function isUntranslatedCopy(path: string) {
  return localeFromPath(path) !== defaultLocale && !isTranslatedPath(path);
}

export type Alternate = { hreflang: string; path: string };

// hreflang entries for a translated page: every language plus regional variants, and x-default (English).
export function alternatesFor(path: string): Alternate[] {
  if (!isTranslatedPath(path)) return [];
  const base = stripLocale(path);
  return [
    ...localeCodes.flatMap((code) => {
      const info = locales[code];
      return [info.hreflang, ...info.regions].map((hreflang) => ({
        hreflang,
        path: localePath(base, code),
      }));
    }),
    { hreflang: "x-default", path: localePath(base, defaultLocale) },
  ];
}

// Replaces {name} placeholders; unknown names are left visible so a missing value is obvious in tests.
export function fmt(
  template: string,
  values: Record<string, string | number> = {},
) {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match,
  );
}

// Numbers in running text follow the locale's grouping (e.g. 200.000 in German), using a fixed locale tag
// so prerendered HTML and hydration always agree.
export function formatNumber(value: number, locale: Locale) {
  return value.toLocaleString(locales[locale].og.replace("_", "-"));
}

// "A, B and C" in English (kept exactly as the site has always written it); other languages use the
// platform's list format with their own conjunction. A fixed locale tag keeps server and browser identical.
export function formatList(items: string[], locale: Locale) {
  if (locale === defaultLocale)
    return items.length < 2
      ? (items[0] ?? "")
      : `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
  return new Intl.ListFormat(locales[locale].og.replace("_", "-"), {
    style: "long",
    type: "conjunction",
  }).format(items);
}

// ---------------------------------------------------------------------------------------------------------
// Choosing a language for a first-time visitor
// ---------------------------------------------------------------------------------------------------------

export const LANGUAGE_STORAGE_KEY = "portfolio-language";

// Remembers an explicit choice from the language switcher (including English), so the browser-language
// redirect never overrides what the visitor picked.
export function rememberLanguage(locale: Locale) {
  try {
    localStorage.setItem(LANGUAGE_STORAGE_KEY, locale);
  } catch {
    /* Without storage the visitor is simply offered their browser language again. */
  }
}

export type LanguageRedirectInput = {
  pathname: string;
  search: string;
  hash: string;
  // navigator.languages, most preferred first.
  languages: readonly string[];
  // The language the visitor picked earlier, if any.
  stored: string | null;
  userAgent: string;
  // Non-default language codes, and the page paths that exist in every language.
  supported: readonly string[];
  translated: readonly string[];
};

// Where to send a first-time visitor whose browser prefers another language, or null to stay put.
// It also runs inline in <head> before first paint (see languageRedirectScript), so it must stay
// self-contained: no imports or module-level references inside its body.
//
// Deliberately conservative, because redirects by language can hurt search crawlers and surprise people:
// - only the English root URLs of translated pages move (a case study link someone shared stays as it is);
// - a language the visitor picked in the switcher always wins, and English is a valid choice;
// - the first language in the browser's preference list decides, so "English, then Japanese" stays English;
// - dock previews, bots, and crawlers (which also send en-US) are never redirected.
export function languageRedirect(input: LanguageRedirectInput): string | null {
  if (input.stored !== null) return null;
  if (/[?&]preview=1(&|$)/.test(input.search)) return null;
  if (
    /bot|crawl|spider|slurp|lighthouse|headless|facebookexternalhit/i.test(
      input.userAgent,
    )
  )
    return null;
  const first = input.pathname.split("/")[1] ?? "";
  if (input.supported.indexOf(first) !== -1) return null;
  const clean =
    input.pathname === "/" ? "/" : input.pathname.replace(/\/+$/, "") + "/";
  const path = clean === "/" ? "/" : clean.slice(0, -1);
  if (input.translated.indexOf(path) === -1) return null;
  for (let i = 0; i < input.languages.length; i++) {
    const base = String(input.languages[i]).toLowerCase().split("-")[0] ?? "";
    if (base === "en") return null;
    if (input.supported.indexOf(base) !== -1)
      return "/" + base + clean + input.search + input.hash;
  }
  return null;
}

const supportedNonDefault = localeCodes.filter(
  (code) => code !== defaultLocale,
);
export const languageRedirectScript = `try{var r=(${languageRedirect.toString()})({pathname:location.pathname,search:location.search,hash:location.hash,languages:navigator.languages&&navigator.languages.length?navigator.languages:[navigator.language||""],stored:(function(){try{return localStorage.getItem(${JSON.stringify(LANGUAGE_STORAGE_KEY)})}catch(e){return null}})(),userAgent:navigator.userAgent,supported:${JSON.stringify(supportedNonDefault)},translated:${JSON.stringify(translatedPaths)}});if(r)location.replace(r)}catch(e){}`;

// ---------------------------------------------------------------------------------------------------------
// Google Translate for languages the site doesn't publish itself
// ---------------------------------------------------------------------------------------------------------

// Native names, so each link is readable by the people who want it. Languages the site already offers are left out.
export const googleTranslateLanguages = [
  { code: "ta", native: "தமிழ்" },
  { code: "bn", native: "বাংলা" },
  { code: "te", native: "తెలుగు" },
  { code: "mr", native: "मराठी" },
  { code: "gu", native: "ગુજરાતી" },
  { code: "kn", native: "ಕನ್ನಡ" },
  { code: "pa", native: "ਪੰਜਾਬੀ" },
  { code: "ur", native: "اردو" },
  { code: "ko", native: "한국어" },
  { code: "th", native: "ไทย" },
  { code: "vi", native: "Tiếng Việt" },
  { code: "id", native: "Bahasa Indonesia" },
  { code: "zh-TW", native: "繁體中文" },
  { code: "ar", native: "العربية" },
  { code: "pt", native: "Português" },
  { code: "ru", native: "Русский" },
  { code: "tr", native: "Türkçe" },
  { code: "pl", native: "Polski" },
] as const;

// Google's translation proxy serves any public site under <host with . as - and - as -->.translate.goog, so
// no Google script ever loads on this site: the visitor chooses to leave for Google's service, and the
// English original is the source page.
export function googleTranslateUrl(
  siteUrl: string,
  pathname: string,
  target: string,
) {
  const host = new URL(siteUrl).host.replace(/-/g, "--").replace(/\./g, "-");
  return `https://${host}.translate.goog${stripLocale(pathname)}?_x_tr_sl=en&_x_tr_tl=${target}&_x_tr_hl=${target}&_x_tr_pto=wapp`;
}
