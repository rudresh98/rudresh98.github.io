import { Link } from "@tanstack/react-router";
import { ArrowRight, Install } from "@/folio/components/icons";
import { InstallButton } from "@/folio/components/install-button";
import { ThemeToggle } from "@/folio/components/theme-toggle";
import { FOLIO_TEMPLATE_COUNT } from "@/folio/lib/seo-data";
import { AccountButton } from "./account-button";
import { Logo } from "./logo";

const NAV = [
  { link: { to: "/resume-builder/templates" }, label: "Templates" },
  { link: { to: "/resume-builder", hash: "how-it-works" }, label: "Workflow" },
  { link: { to: "/resume-builder", hash: "faq" }, label: "FAQ" },
  { link: { to: "/account" }, label: "Account" },
] as const;

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-paper">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5 sm:px-8">
        <div className="flex items-center gap-8">
          <Logo />
          <nav
            aria-label="Main"
            className="hidden items-center gap-7 text-sm font-medium text-ink-muted md:flex"
          >
            {NAV.map((item) => (
              <Link
                key={item.label}
                {...item.link}
                className="transition-colors duration-150 hover:text-ink"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-3">
          <span className="hidden font-mono text-[0.72rem] tracking-[0.08em] text-ink-muted uppercase lg:inline">
            {FOLIO_TEMPLATE_COUNT} templates · Runs in your browser
          </span>
          <InstallButton className="inline-flex h-10 min-w-10 items-center justify-center gap-2 rounded-md border border-line px-3 text-sm font-medium text-ink-muted transition-colors duration-150 hover:border-line-strong hover:text-ink aria-expanded:border-line-strong aria-expanded:text-ink">
            <Install className="size-4" />
            <span className="hidden sm:inline">Install app</span>
          </InstallButton>
          <ThemeToggle className="size-10 rounded-md border border-line text-base text-ink-muted transition-colors duration-150 hover:border-line-strong hover:text-ink" />
          <AccountButton />
          <Link
            to="/resume-builder/editor"
            className="inline-flex h-10 items-center gap-2 rounded-md bg-ink px-4 text-sm font-medium text-paper transition-colors duration-150 hover:bg-accent"
          >
            Open editor
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </div>
    </header>
  );
}
