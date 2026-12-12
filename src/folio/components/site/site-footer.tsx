import { Link } from "@tanstack/react-router";
import { profile } from "@/lib/portfolio";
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
          <p className="mt-4 text-xs text-ink-muted">
            Developed by{" "}
            <Link
              to="/"
              className="font-semibold text-ink underline decoration-line-strong underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
            >
              {profile.name}
            </Link>{" "}
            · {profile.role}
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-medium text-ink-muted">
            <Link to="/" className="transition-colors hover:text-ink">
              Portfolio
            </Link>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-ink"
            >
              GitHub
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-ink"
            >
              LinkedIn
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="transition-colors hover:text-ink"
            >
              Email
            </a>
          </div>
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
            <Link
              to="/projects/$projectId"
              params={{ projectId: "resume-builder" }}
              className="text-ink-muted transition-colors hover:text-ink"
            >
              Case Study
            </Link>
            <Link
              to="/contact"
              className="text-ink-muted transition-colors hover:text-ink"
            >
              Contact
            </Link>
          </nav>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-4 font-mono text-xs text-ink-muted sm:px-8">
          <span>
            FOLIO STUDIO · DEVELOPED BY{" "}
            <Link
              to="/"
              className="text-ink underline decoration-line-strong underline-offset-4 transition-colors hover:text-accent"
            >
              RUDRESH OZA
            </Link>
          </span>
          <span>SAVED LOCALLY · FREE TO EXPORT</span>
        </div>
      </div>
    </footer>
  );
}
