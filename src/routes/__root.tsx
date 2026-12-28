import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  useRouterState,
  Link,
  createRootRouteWithContext,
  redirect,
  useRouter,
  useLocation,
  HeadContent,
  Scripts,
  ScriptOnce,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";

import appCss from "../styles.css?url";
import manropeLatin from "@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { Header, Footer } from "@/components/portfolio/shell";
import { Dock } from "@/components/portfolio/dock";
import { CommandPaletteProvider } from "@/components/portfolio/command-palette";
import { Testimonials } from "@/components/portfolio/testimonials";
import { ShareLauncher } from "@/components/portfolio/share-launcher";
import { AccessibilityProvider } from "@/components/portfolio/accessibility";
import { AuthProvider } from "@/components/portfolio/auth";
import { Toaster } from "@/components/ui/sonner";
import { accessibilityBootScript } from "@/lib/accessibility";
import {
  defaultMeta,
  googleAnalyticsScript,
  site,
  siteJsonLd,
} from "@/lib/seo";
import { isFolioPath, isPreviewSearch } from "@/lib/navigation";
import { languageRedirectScript, localeFromPath, localePath } from "@/lib/i18n";
import { loadMessages, messagesFor } from "@/lib/messages";
import {
  LocaleProvider,
  useI18n,
  useRouteLocale,
} from "@/components/portfolio/i18n";
import portrait from "@/assets/rudresh-oza.webp";

function NotFoundComponent() {
  const { t } = useI18n();
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">
          {t.errors.notFoundTitle}
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          {t.errors.notFoundBody}
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            {t.errors.goHome}
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  const { t, locale } = useI18n();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          {t.errors.errorTitle}
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          {t.errors.errorBody}
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            {t.errors.tryAgain}
          </button>
          <a
            href={localePath("/", locale)}
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            {t.errors.goHome}
          </a>
        </div>
      </div>
    </div>
  );
}

// Whether this document was loaded as Folio (the resume builder) or as the portfolio. React keeps every
// stylesheet it has inserted, so a client-side jump between the two (back/forward, the 404 shell) would
// leave both designs' base styles on the page; such jumps load the other app's document instead.
const documentIsFolio =
  typeof window === "undefined"
    ? undefined
    : isFolioPath(window.location.pathname);

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()(
  {
    // The language comes from the URL prefix (/ja/...), so every route's head() can read it from context.
    beforeLoad: async ({ location, preload }) => {
      if (
        !preload &&
        documentIsFolio !== undefined &&
        isFolioPath(location.pathname) !== documentIsFolio
      )
        throw redirect({ href: location.publicHref, reloadDocument: true });
      const locale = localeFromPath(location.publicHref);
      // A client-side move into another language (back/forward) fetches that language before its head and
      // components read it; the opening page's language is already loaded by the router.
      await loadMessages(locale);
      return { locale };
    },
    head: ({ match, matches }) => ({
      meta: [
        { charSet: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        ...defaultMeta(match.context.locale),
        { "script:ld+json": siteJsonLd(portrait, match.context.locale) },
      ],
      // Folio's layout route supplies its own stylesheet, icons, and manifest.
      links: matches.some((m) => isFolioPath(m.pathname))
        ? []
        : [
            {
              rel: "stylesheet",
              href: appCss,
            },
            { rel: "icon", href: "/favicon.ico", sizes: "48x48" },
            {
              rel: "icon",
              href: "/icon-192.png",
              type: "image/png",
              sizes: "192x192",
            },
            { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
            { rel: "manifest", href: "/site.webmanifest" },
            // The fonts are self-hosted by the stylesheet, so no third-party CSS blocks the first paint;
            // the Latin file every page uses starts downloading alongside it.
            {
              rel: "preload",
              as: "font",
              type: "font/woff2",
              href: manropeLatin,
              crossOrigin: "anonymous",
            },
          ],
    }),
    shellComponent: RootShell,
    component: RootComponent,
    notFoundComponent: NotFoundComponent,
    errorComponent: ErrorComponent,
  },
);

function RootShell({ children }: { children: ReactNode }) {
  const locale = useRouteLocale();
  return (
    // The boot script sets accessibility attributes on <html> before React hydrates.
    <html lang={locale} suppressHydrationWarning>
      <head>
        <HeadContent />
        {/* First-time visitors whose browser prefers another language are sent to it before anything paints. */}
        <ScriptOnce>{languageRedirectScript}</ScriptOnce>
        <ScriptOnce>{accessibilityBootScript}</ScriptOnce>
        {/* Analytics only runs in the deployed build, so local development never adds page views. */}
        {import.meta.env.PROD && (
          <ScriptOnce>{googleAnalyticsScript}</ScriptOnce>
        )}
        {/* Head meta keeps one tag per name, so Search Console tokens render here to keep every owner verified. */}
        {site.googleSiteVerifications.map((token) => (
          <meta key={token} name="google-site-verification" content={token} />
        ))}
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const pathname = useRouterState({
    select: (s) => (s.resolvedLocation ?? s.location).pathname,
  });
  // Dock hover previews frame pages with ?preview=1: render the page alone, without dock or palette.
  const preview = useRouterState({
    select: (s) => isPreviewSearch(s.location.search),
  });
  useEffect(() => {
    document.documentElement.toggleAttribute("data-preview", preview);
  }, [preview]);
  const folio = isFolioPath(pathname);
  const locale = useRouteLocale();
  const t = messagesFor(locale);
  // The prerendered SPA shell is always English, so keep <html lang> in step with the URL after hydration.
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);
  const [animate, setAnimate] = useState(false);
  const previous = useRef<string | null>(null);

  useEffect(() => {
    if (previous.current !== null && previous.current !== pathname) {
      setAnimate(true);
    }
    previous.current = pathname;
  }, [pathname]);

  return (
    <LocaleProvider>
      <QueryClientProvider client={queryClient}>
        {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
        <AccessibilityProvider>
          {/* Dock previews never load Firebase: sign-in is off inside them. Folio uses it to gate its PDF download. */}
          <AuthProvider disabled={preview}>
            <CommandPaletteProvider disabled={preview || folio}>
              {folio ? (
                // Folio brings its own header and footer; the portfolio chrome would sit on top of the editor.
                <Outlet />
              ) : (
                <>
                  {/* First tab stop: lets keyboard and screen reader visitors skip the header. */}
                  {!preview && (
                    <a href="#main-content" className="skip-link">
                      {t.chrome.skipToContent}
                    </a>
                  )}
                  <Header />
                  <div
                    key={pathname}
                    className={animate ? "page-transition" : undefined}
                  >
                    <Outlet />
                  </div>
                  <Testimonials />
                  <Footer />
                  {!preview && <Dock />}
                  {!preview && <ShareLauncher pathname={pathname} />}
                  {/* Top center keeps sign-in messages clear of the bottom dock. */}
                  {!preview && <Toaster position="top-center" />}
                </>
              )}
            </CommandPaletteProvider>
          </AuthProvider>
        </AccessibilityProvider>
      </QueryClientProvider>
    </LocaleProvider>
  );
}
