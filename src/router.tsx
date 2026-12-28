import { QueryClient } from "@tanstack/react-query";
import {
  createRouter,
  type RouterHistory,
  type TrailingSlashOption,
} from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";
import {
  defaultLocale,
  localeFromPath,
  localePath,
  stripLocale,
} from "./lib/i18n";
import { loadAllMessages, loadMessages } from "./lib/messages";

// Async so the page's language is in memory before anything renders: the browser loads only the dictionary
// for the URL it opened (before hydration, so it matches the prerendered HTML), while the prerender, which
// serves every language, loads them all.
export const getRouter = async (options: { history?: RouterHistory } = {}) => {
  if (typeof window === "undefined") await loadAllMessages();
  else
    await loadMessages(
      localeFromPath(
        options.history?.location.pathname ?? window.location.pathname,
      ),
    );
  const queryClient = new QueryClient();

  const router = createRouter({
    routeTree,
    ...(options.history ? { history: options.history } : {}),
    context: { queryClient },
    // GitHub Pages serves each prerendered page as folder/index.html and 301-redirects /about to
    // /about/, so links must carry the trailing slash to reach the canonical URL without a redirect.
    // Typed as the full union so TanStack keeps route literals like to="/about" (it treats the union
    // as "never" at the type level); at runtime every rendered href still gets the slash.
    trailingSlash: "always" as TrailingSlashOption,
    // Languages live under a URL prefix (/ja/about/) but every route is defined once: the prefix is removed
    // before matching, and added back to every link built while the visitor is in that language, so each
    // language keeps its own crawlable URLs without duplicating the route tree.
    rewrite: {
      input: ({ url }) => {
        if (localeFromPath(url.pathname) === defaultLocale) return undefined;
        url.pathname = stripLocale(url.pathname);
        return url;
      },
      output: ({ url }) => {
        const locale = localeFromPath(router.latestLocation.publicHref);
        if (
          locale === defaultLocale ||
          localeFromPath(url.pathname) !== defaultLocale
        )
          return undefined;
        url.pathname = localePath(url.pathname, locale);
        return url;
      },
    },
    scrollRestoration: true,
    defaultPreload: "intent",
    defaultPreloadDelay: 30,
    defaultPreloadStaleTime: 0,
    defaultPendingMs: 0,
  });

  return router;
};
