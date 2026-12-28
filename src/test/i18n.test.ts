import { describe, expect, it } from "vitest";
import {
  alternatesFor,
  defaultLocale,
  fmt,
  googleTranslateLanguages,
  googleTranslateUrl,
  isTranslatedPath,
  isUntranslatedCopy,
  languageRedirect,
  languageRedirectScript,
  localeCodes,
  localeFromPath,
  localePath,
  stripLocale,
  translatedPaths,
} from "@/lib/i18n";
import { messages } from "@/lib/messages/all";
import { en } from "@/lib/messages/en";
import {
  canonicalUrl,
  llmsTxt,
  pageHead,
  pageSeo,
  seoText,
  sitemapXml,
} from "@/lib/seo";
import { getAboutFaqs, getContactFaqs, getTrainingFaqs } from "@/lib/faq";
import { roleFaqs, roleText, roles } from "@/lib/roles";
import { commandIndex } from "@/lib/navigation";
import { shareLinkFor } from "@/lib/share";

const placeholders = (text: string) => (text.match(/\{\w+\}/g) ?? []).sort();
// Walks two message trees together, reporting any difference in shape or placeholders.
function compare(a: unknown, b: unknown, path: string, out: string[]) {
  if (typeof a === "string") {
    if (typeof b !== "string") return void out.push(`${path}: not a string`);
    if (placeholders(a).join() !== placeholders(b).join())
      out.push(`${path}: placeholders differ`);
    if (!b.trim()) out.push(`${path}: empty`);
  } else if (Array.isArray(a)) {
    if (!Array.isArray(b) || a.length !== b.length)
      return void out.push(`${path}: array length`);
    a.forEach((item, i) => compare(item, b[i], `${path}[${i}]`, out));
  } else if (typeof a === "object" && a !== null) {
    const other = (b ?? {}) as Record<string, unknown>;
    for (const key of Object.keys(a))
      compare(
        (a as Record<string, unknown>)[key],
        other[key],
        `${path}.${key}`,
        out,
      );
    for (const key of Object.keys(other))
      if (!(key in a)) out.push(`${path}.${key}: extra key`);
  }
}

describe("Language URLs", () => {
  it("keeps English at the root and prefixes every other language", () => {
    expect(localePath("/about", "en")).toBe("/about/");
    expect(localePath("/", "ja")).toBe("/ja/");
    expect(localePath("/about", "zh")).toBe("/zh/about/");
    expect(localePath("/projects/music-ai/", "de")).toBe(
      "/de/projects/music-ai/",
    );
    expect(localePath("/ja/about/", "fr")).toBe("/fr/about/");
    expect(localePath("/contact?x=1", "sv")).toBe("/sv/contact/?x=1");
  });
  it("reads and removes the language prefix", () => {
    expect(localeFromPath("/ms/contact/")).toBe("ms");
    expect(localeFromPath("/contact/")).toBe(defaultLocale);
    expect(localeFromPath("/items/")).toBe(defaultLocale);
    expect(stripLocale("/ja/about/")).toBe("/about/");
    expect(stripLocale("/ja")).toBe("/");
    expect(stripLocale("/ja/")).toBe("/");
    expect(stripLocale("/about/")).toBe("/about/");
  });
  it("replaces placeholders and leaves unknown ones visible", () => {
    expect(fmt("{a} and {b}", { a: 1 })).toBe("1 and {b}");
  });
});

describe("Messages", () => {
  for (const code of localeCodes) {
    it(`${code} has every key, in the same shape, with the same placeholders`, () => {
      const problems: string[] = [];
      compare(en, messages[code], code, problems);
      expect(problems).toEqual([]);
    });
  }
  it("keeps search titles and descriptions inside the result-snippet limits", () => {
    for (const code of localeCodes)
      for (const path of translatedPaths) {
        const { title, description } = seoText(path, code);
        expect(title.length, `${code} ${path} title`).toBeLessThanOrEqual(60);
        expect(
          description.length,
          `${code} ${path} description`,
        ).toBeLessThanOrEqual(160);
        expect(`${code} ${path} ${title}`).not.toMatch(/\{\w+\}/);
        expect(`${code} ${path} ${description}`).not.toMatch(/\{\w+\}/);
      }
  });
  it("translates every translated page's search text, not just English", () => {
    for (const code of localeCodes.filter((c) => c !== "en"))
      for (const path of translatedPaths)
        expect(seoText(path, code).title, `${code} ${path}`).not.toBe(
          pageSeo[path].title,
        );
  });
  it("leaves no placeholder unfilled in generated FAQ and role copy", () => {
    for (const code of localeCodes) {
      const generated = [
        ...getAboutFaqs(code),
        ...getContactFaqs(code),
        ...getTrainingFaqs(code),
        ...roles.flatMap((role) => roleFaqs(role, code)),
        ...roles.map((role) => ({
          question: roleText(role, code).title,
          answer: roleText(role, code).intro,
        })),
      ];
      for (const faq of generated)
        expect(`${faq.question} ${faq.answer}`, code).not.toMatch(/\{\w+\}/);
    }
  });
  it("renders the English FAQ copy exactly as before", () => {
    expect(getAboutFaqs("en")[1]!.answer).toContain("Jaipur, India");
    expect(getContactFaqs("en")).toHaveLength(3);
    expect(roleFaqs(roles[0]!, "en")[1]!.answer).toContain(
      "the United States, Canada, the United Kingdom",
    );
  });
});

describe("Language SEO", () => {
  it("points a translated page at its own URL, every language, and x-default", () => {
    const head = pageHead("t", "d", "/about", {
      locale: "ja",
      fullTitle: true,
    });
    expect(head.links).toContainEqual({
      rel: "canonical",
      href: "https://rudresh98.github.io/ja/about/",
    });
    expect(head.links).toContainEqual({
      rel: "alternate",
      hreflang: "x-default",
      href: "https://rudresh98.github.io/about/",
    });
    for (const hreflang of [
      "en",
      "zh-Hans",
      "zh-SG",
      "zh-MY",
      "ja",
      "ms-MY",
      "de-CH",
      "sv",
    ])
      expect(head.links).toContainEqual(
        expect.objectContaining({ rel: "alternate", hreflang }),
      );
    expect(head.meta).toContainEqual({
      property: "og:locale",
      content: "ja_JP",
    });
    expect(head.meta).toContainEqual({
      title: seoText("/about", "ja").title,
    });
  });
  it("keeps a language-prefixed copy of an English-only page out of the index", () => {
    expect(isUntranslatedCopy("/de/projects/music-ai/")).toBe(true);
    expect(isUntranslatedCopy("/projects/music-ai/")).toBe(false);
    expect(isUntranslatedCopy("/de/about/")).toBe(false);
    const copy = pageHead("Case", "d", "/projects/music-ai", { locale: "de" });
    expect(copy.links).toEqual([]);
    expect(copy.meta).toContainEqual({
      name: "robots",
      content: "noindex, follow",
    });
    expect(copy.meta).toContainEqual({
      property: "og:locale",
      content: "en_US",
    });
    // The English URL is the page: indexable, with its own canonical and no alternates.
    const english = pageHead("Case", "d", "/projects/music-ai");
    expect(english.links).toEqual([
      {
        rel: "canonical",
        href: "https://rudresh98.github.io/projects/music-ai/",
      },
    ]);
    expect(english.meta).not.toContainEqual({
      name: "robots",
      content: "noindex, follow",
    });
  });
  it("lists a self-referencing alternate set for every language in the sitemap", () => {
    const xml = sitemapXml();
    expect(xml).toContain('xmlns:xhtml="http://www.w3.org/1999/xhtml"');
    for (const code of localeCodes)
      expect(xml).toContain(
        `<loc>${canonicalUrl(localePath("/about", code))}</loc>`,
      );
    expect(xml).not.toContain("/ja/projects/music-ai/");
    expect(xml).toContain(
      'hreflang="x-default" href="https://rudresh98.github.io/about/"',
    );
    for (const path of translatedPaths)
      expect(isTranslatedPath(path)).toBe(true);
    expect(alternatesFor("/projects/music-ai/")).toEqual([]);
  });
  it("tells answer engines which languages exist", () => {
    const text = llmsTxt();
    expect(text).toContain("## Languages");
    expect(text).toContain("https://rudresh98.github.io/ja/");
    expect(text).toContain(
      "https://rudresh98.github.io/zh/forward-deployed-engineer/",
    );
  });
});

describe("Language-aware navigation and sharing", () => {
  it("builds ⌘K destinations in the visitor's language but keeps English plain", () => {
    const hrefs = (code: Parameters<typeof commandIndex>[0]) =>
      commandIndex(code)
        .filter((e) => !e.external)
        .map((e) => e.href);
    expect(hrefs("en")).toContain("/about");
    expect(hrefs("ja")).toContain("/ja/about/");
    expect(hrefs("ja")).toContain("/ja/projects/mealboy/");
    expect(
      commandIndex("de").find((e) => e.id === "page:/contact")!.label,
    ).toBe(messages.de.nav["/contact"].label);
  });
  it("shares the homepage in the language the visitor is reading", () => {
    expect(shareLinkFor("/about", "en").url).toBe(
      "https://rudresh98.github.io/",
    );
    expect(shareLinkFor("/about", "ja").url).toBe(
      "https://rudresh98.github.io/ja/",
    );
  });
});

describe("Browser-language redirect", () => {
  const base = {
    pathname: "/",
    search: "",
    hash: "",
    languages: ["ja-JP", "en-US"],
    stored: null,
    userAgent: "Mozilla/5.0 (Macintosh) Safari/605",
    supported: localeCodes.filter((code) => code !== "en"),
    translated: translatedPaths,
  };
  it("sends a first-time visitor to their browser's language on a translated page", () => {
    expect(languageRedirect(base)).toBe("/ja/");
    expect(
      languageRedirect({ ...base, pathname: "/about/", languages: ["de-CH"] }),
    ).toBe("/de/about/");
    expect(
      languageRedirect({ ...base, pathname: "/contact", languages: ["hi-IN"] }),
    ).toBe("/hi/contact/");
    // Singapore and Malaysia: Simplified Chinese and Malay variants resolve to the site's languages.
    expect(languageRedirect({ ...base, languages: ["zh-SG"] })).toBe("/zh/");
    expect(languageRedirect({ ...base, languages: ["ms-MY"] })).toBe("/ms/");
    // Search and hash survive the move.
    expect(languageRedirect({ ...base, search: "?ref=x", hash: "#faq" })).toBe(
      "/ja/?ref=x#faq",
    );
  });
  it("lets the first-preference language decide", () => {
    expect(
      languageRedirect({ ...base, languages: ["en-GB", "ja"] }),
    ).toBeNull();
    expect(languageRedirect({ ...base, languages: ["fr", "en"] })).toBe("/fr/");
    expect(languageRedirect({ ...base, languages: ["ko-KR", "ja"] })).toBe(
      "/ja/",
    );
    expect(languageRedirect({ ...base, languages: ["ko-KR"] })).toBeNull();
  });
  it("never overrides a visitor's own choice, other pages, previews, or crawlers", () => {
    expect(languageRedirect({ ...base, stored: "en" })).toBeNull();
    expect(languageRedirect({ ...base, stored: "ja" })).toBeNull();
    expect(languageRedirect({ ...base, pathname: "/ja/about/" })).toBeNull();
    expect(
      languageRedirect({ ...base, pathname: "/projects/music-ai/" }),
    ).toBeNull();
    expect(languageRedirect({ ...base, search: "?preview=1" })).toBeNull();
    expect(
      languageRedirect({
        ...base,
        userAgent:
          "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)",
      }),
    ).toBeNull();
  });
  it("ships as a self-contained inline script that runs without module scope", () => {
    expect(languageRedirectScript).toContain("location.replace");
    // The embedded function must not reference anything outside its own body.
    const run = (languages: string[], stored: string | null, path = "/") => {
      let moved = "";
      const fn = new Function(
        "location",
        "navigator",
        "localStorage",
        languageRedirectScript,
      );
      fn(
        {
          pathname: path,
          search: "",
          hash: "",
          replace: (to: string) => (moved = to),
        },
        { languages, language: languages[0], userAgent: "Safari" },
        { getItem: () => stored },
      );
      return moved;
    };
    expect(run(["ja"], null)).toBe("/ja/");
    expect(run(["ja"], "en")).toBe("");
    expect(run(["en-US"], null)).toBe("");
  });
});

describe("Google Translate links", () => {
  it("builds translate.goog URLs from the English original", () => {
    expect(
      googleTranslateUrl("https://rudresh98.github.io", "/ja/about/", "ta"),
    ).toBe(
      "https://rudresh98-github-io.translate.goog/about/?_x_tr_sl=en&_x_tr_tl=ta&_x_tr_hl=ta&_x_tr_pto=wapp",
    );
    expect(
      googleTranslateUrl("https://my-site.example.com", "/", "ko"),
    ).toContain("https://my--site-example-com.translate.goog/");
  });
  it("offers only languages the site does not publish itself", () => {
    for (const language of googleTranslateLanguages)
      expect(localeCodes as readonly string[]).not.toContain(language.code);
    expect(googleTranslateLanguages.map((l) => l.code)).toContain("ta");
  });
});
