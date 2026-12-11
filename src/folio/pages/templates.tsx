import { Link } from "@tanstack/react-router";
import { ArrowRight } from "@/folio/components/icons";
import { TEMPLATES } from "@/folio/components/resume/templates/registry";
import {
  CurvedCtaArrow,
  EditorialUnderline,
} from "@/folio/components/site/editorial-arrows";
import { SiteFooter } from "@/folio/components/site/site-footer";
import { SiteHeader } from "@/folio/components/site/site-header";
import { TemplateGallery } from "@/folio/components/templates/template-gallery";

export function TemplatesPage() {
  return (
    <>
      <SiteHeader />
      <main className="relative isolate flex-1 overflow-x-clip">
        {/* Proofing-table backdrop: grain, drafting grid, and a warm wash behind the header */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
        >
          <div className="absolute inset-0 bg-paper-grain" />
          <div className="absolute inset-x-0 top-0 h-[760px] bg-proof-grid" />
          <div className="absolute -top-48 right-[-8%] size-[620px] rounded-full bg-accent-soft/80 blur-3xl" />
          {/* Same grid, flipped, bookending the closing nudge */}
          <div className="absolute inset-x-0 bottom-0 h-[420px] -scale-y-100 bg-proof-grid" />
        </div>

        <div className="mx-auto max-w-6xl px-5 pt-14 pb-24 sm:px-8 lg:pt-18">
          <header className="relative border-b border-line pb-8">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-medium tracking-[0.14em] text-accent uppercase">
                Template Library · {TEMPLATES.length} Layouts
              </p>
              <h1 className="mt-3 font-display text-4xl leading-[1.06] font-semibold tracking-[-0.03em] text-ink sm:text-5xl">
                Choose a structural{" "}
                <span className="whitespace-nowrap">
                  <span className="relative inline-block">
                    starting point
                    <EditorialUnderline className="absolute -bottom-1.5 left-0 h-2.5 w-full text-accent" />
                  </span>
                  .
                </span>
              </h1>
              <p className="mt-5 max-w-[60ch] text-base leading-relaxed text-ink-muted">
                Every template reads from the same resume data, so you can
                switch at any time without retyping. Adjust margins, spacing,
                typography, and colors in the editor.
              </p>
            </div>

            {/* Margin note sweeping down onto the search field */}
            <div className="pointer-events-none absolute right-48 -bottom-8 hidden items-start gap-1.5 lg:flex">
              <span className="-rotate-2 rounded-md border border-line-strong bg-surface px-2.5 py-1 font-display text-xs italic text-ink shadow-[0_8px_18px_-8px_rgba(29,27,24,0.22)]">
                Try &ldquo;sidebar&rdquo; or &ldquo;two columns&rdquo;
              </span>
              <CurvedCtaArrow className="mt-3 h-10 w-16 text-accent" />
            </div>
          </header>

          <TemplateGallery />

          {/* Closing nudge with proofreader arrow */}
          <aside className="mt-16 flex flex-col items-start justify-between gap-6 border-t border-line pt-10 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-display text-2xl leading-tight font-semibold tracking-[-0.02em] text-ink sm:text-3xl">
                Still deciding? Start with any layout.
              </h2>
              <p className="mt-2 text-sm text-ink-muted">
                Switching templates later keeps every line you&rsquo;ve written.
              </p>
            </div>
            <div className="flex items-center gap-4">
              <span className="hidden font-display text-sm italic text-ink-muted md:inline">
                One click away
              </span>
              <CurvedCtaArrow className="hidden h-9 w-16 text-accent sm:block" />
              <Link
                to="/resume-builder/editor"
                className="group inline-flex h-12 shrink-0 items-center gap-2.5 rounded-md bg-ink px-6 text-sm font-semibold text-paper shadow-[0_10px_24px_-12px_rgba(29,27,24,0.65)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent"
              >
                Open editor
                <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </aside>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
