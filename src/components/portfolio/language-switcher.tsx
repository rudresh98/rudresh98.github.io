import { useRouterState } from "@tanstack/react-router";
import { Check, Languages } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  googleTranslateLanguages,
  googleTranslateUrl,
  localeList,
  localePath,
  locales,
  rememberLanguage,
  type Locale,
} from "@/lib/i18n";
import { site } from "@/lib/seo";
import { cn } from "@/lib/utils";
import { useI18n } from "./i18n";

// The page the visitor is on, in another language. Every page exists in every language (untranslated detail
// pages keep English content), so the switcher never lands on a 404.
function useLocaleHref() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  return (code: Locale) => localePath(pathname, code);
}
// Machine translation of the English original into a language the site doesn't publish itself.
function useGoogleTranslateHref() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  return (target: string) => googleTranslateUrl(site.url, pathname, target);
}

// A real link per language with lang and hreflang, so assistive tech announces each name in its own language
// and the switch is a normal navigation (it loads that language's prerendered page).
export function LanguageMenu({ className }: { className?: string }) {
  const { locale, t } = useI18n();
  const href = useLocaleHref();
  const googleHref = useGoogleTranslateHref();
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          className={cn("header-language", className)}
          aria-label={`${t.chrome.language}: ${locales[locale].native}`}
          title={t.chrome.languageMenu}
        >
          <Languages aria-hidden="true" />
          <span className="header-language-code" aria-hidden="true">
            {locale.toUpperCase()}
          </span>
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="language-menu">
        {localeList.map((info) => (
          <DropdownMenuItem key={info.code} asChild>
            <a
              href={href(info.code)}
              lang={info.hreflang}
              hrefLang={info.hreflang}
              aria-current={info.code === locale ? "true" : undefined}
              className="language-menu-item"
              onClick={() => rememberLanguage(info.code)}
            >
              <span>{info.native}</span>
              {info.code === locale && (
                <Check aria-hidden="true" className="size-4" />
              )}
            </a>
          </DropdownMenuItem>
        ))}
        <DropdownMenuSeparator />
        <DropdownMenuSub>
          <DropdownMenuSubTrigger>
            {t.chrome.googleTranslate}
          </DropdownMenuSubTrigger>
          <DropdownMenuSubContent className="language-menu max-h-80 overflow-y-auto">
            <p className="language-menu-note">{t.chrome.googleTranslateNote}</p>
            {googleTranslateLanguages.map((language) => (
              <DropdownMenuItem key={language.code} asChild>
                <a
                  href={googleHref(language.code)}
                  lang={language.code}
                  hrefLang={language.code}
                  rel="noopener"
                  className="language-menu-item"
                >
                  <span>{language.native}</span>
                </a>
              </DropdownMenuItem>
            ))}
          </DropdownMenuSubContent>
        </DropdownMenuSub>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

// Always-rendered list in the footer: crawlable links to every language and a no-JavaScript way to switch.
export function LanguageLinks() {
  const { locale, t } = useI18n();
  const href = useLocaleHref();
  const googleHref = useGoogleTranslateHref();
  return (
    <nav
      aria-label={t.chrome.language}
      className="language-links mt-5 flex flex-wrap gap-x-4 gap-y-2 border-t border-border pt-5 text-xs"
    >
      <span className="text-muted-foreground">{t.chrome.language}:</span>
      {localeList.map((info) => (
        <a
          key={info.code}
          href={href(info.code)}
          lang={info.hreflang}
          hrefLang={info.hreflang}
          aria-current={info.code === locale ? "true" : undefined}
          className={info.code === locale ? "font-bold" : undefined}
          onClick={() => rememberLanguage(info.code)}
        >
          {info.native}
        </a>
      ))}
      {/* Native disclosure: no script, keyboard and screen reader friendly. */}
      <details className="language-more basis-full">
        <summary className="cursor-pointer text-muted-foreground">
          {t.chrome.googleTranslate}
        </summary>
        <p className="mt-2 text-[0.6875rem] text-muted-foreground">
          {t.chrome.googleTranslateNote}
        </p>
        <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-2">
          {googleTranslateLanguages.map((language) => (
            <li key={language.code}>
              <a
                href={googleHref(language.code)}
                lang={language.code}
                hrefLang={language.code}
                rel="noopener"
              >
                {language.native}
              </a>
            </li>
          ))}
        </ul>
      </details>
    </nav>
  );
}
