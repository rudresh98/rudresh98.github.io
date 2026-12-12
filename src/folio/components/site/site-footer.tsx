import { Link } from "@tanstack/react-router";
import { Logo } from "./logo";

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-surface">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 sm:px-8 md:grid-cols-[1.4fr_1fr]">
        <div className="max-w-sm">
          <Logo />
          <p className="mt-3 text-sm leading-relaxed text-ink-muted">
            Precision resume typesetting in your browser. Google sign-in only to
            download, zero watermarks, selectable ATS-safe PDF output.
          </p>
        </div>
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-start md:justify-end md:gap-16">
          <nav
            aria-label="Footer"
            className="grid grid-cols-2 gap-x-12 gap-y-2.5 text-sm font-medium"
          >
            <Link
              to="/resume-builder/editor"
              className="text-ink-muted transition-colors hover:text-ink"
            >
              Editor
            </Link>
            <Link
              to="/resume-builder/templates"
              className="text-ink-muted transition-colors hover:text-ink"
            >
              Templates
            </Link>
            <Link
              to="/resume-builder"
              hash="how-it-works"
              className="text-ink-muted transition-colors hover:text-ink"
            >
              Workflow
            </Link>
            <Link
              to="/resume-builder"
              hash="faq"
              className="text-ink-muted transition-colors hover:text-ink"
            >
              FAQ
            </Link>
            <Link
              to="/account"
              className="text-ink-muted transition-colors hover:text-ink"
            >
              Account
            </Link>
          </nav>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-4 font-mono text-xs text-ink-muted sm:px-8">
          <span>FOLIO STUDIO</span>
          <span>SAVED LOCALLY · FREE TO EXPORT</span>
        </div>
      </div>
    </footer>
  );
}
