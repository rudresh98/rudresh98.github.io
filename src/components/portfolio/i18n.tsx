import { createContext, Fragment, useContext, type ReactNode } from "react";
import { useRouterState } from "@tanstack/react-router";
import {
  defaultLocale,
  fmt,
  formatList,
  formatNumber,
  localeFromPath,
  type Locale,
} from "@/lib/i18n";
import { messagesFor, type Messages } from "@/lib/messages";

// The visitor's language comes from the URL they are on (/ja/about/), so prerendered HTML, hydration,
// and every client navigation agree without any extra state.
export function useRouteLocale(): Locale {
  return useRouterState({
    select: (s) => localeFromPath(s.location.publicHref),
  });
}

// The root route provides the language once; components read it from context, so they also render on their
// own (tests, previews) without a router and default to English.
const LocaleContext = createContext<Locale>(defaultLocale);
export function LocaleProvider({ children }: { children: ReactNode }) {
  return (
    <LocaleContext.Provider value={useRouteLocale()}>
      {children}
    </LocaleContext.Provider>
  );
}
export const useLocale = () => useContext(LocaleContext);

export function useI18n() {
  const locale = useLocale();
  const t: Messages = messagesFor(locale);
  return {
    locale,
    t,
    fmt,
    number: (value: number) => formatNumber(value, locale),
    // List with the language's own conjunction ("A, B and C" / "A、B、C"), deterministic across server and browser.
    list: (items: string[]) => formatList(items, locale),
    // Long-form content (case studies, syllabi, skills) is English-only: mark it so screen readers switch
    // pronunciation instead of reading English with, say, a Japanese voice.
    contentLang: locale === defaultLocale ? undefined : "en",
  };
}

// Renders a translated sentence that contains inline links: "See the {course} course." with course as a node.
export function RichText({
  template,
  parts,
}: {
  template: string;
  parts: Record<string, ReactNode>;
}) {
  const pieces = template.split(/(\{\w+\})/g);
  return (
    <>
      {pieces.map((piece, index) => {
        const match = /^\{(\w+)\}$/.exec(piece);
        return match && match[1]! in parts ? (
          <Fragment key={index}>{parts[match[1]!]}</Fragment>
        ) : (
          <Fragment key={index}>{piece}</Fragment>
        );
      })}
    </>
  );
}
