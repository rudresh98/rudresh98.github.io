import { Link } from "@tanstack/react-router";
import { ArrowRight, Check, Plus } from "@/folio/components/icons";
import { ResumeThumbnail } from "@/folio/components/resume/resume-thumbnail";
import { TEMPLATES } from "@/folio/components/resume/templates/registry";
import {
  CurvedCtaArrow,
  EditorialUnderline,
  SpecimenPointerLeft,
  SpecimenPointerRight,
  StepFlowArrow,
} from "@/folio/components/site/editorial-arrows";
import { SiteFooter } from "@/folio/components/site/site-footer";
import { SiteHeader } from "@/folio/components/site/site-header";
import { UseTemplateButton } from "@/folio/components/use-template-button";
import { sampleWithDesign } from "@/folio/lib/resume/sample";

const STEPS = [
  {
    code: "01",
    title: "Select a structure",
    body: "Twenty-four layouts across Simple, Modern, Executive, Creative, and Compact styles. Switch anytime without retyping.",
  },
  {
    code: "02",
    title: "Draft or import",
    body: "Type directly or import an existing PDF, DOCX, or TXT resume locally in your browser. Prefix any line with a dash for bullets.",
  },
  {
    code: "03",
    title: "Dial in geometry",
    body: "Adjust margins in millimeters, font size in points, line height, entry spacing, inline gaps, and skills layouts live.",
  },
  {
    code: "04",
    title: "Export clean PDF",
    body: "Print directly to selectable, ATS-readable PDF at true A4 or US Letter dimensions with zero watermarks.",
  },
];

const CAPABILITIES = [
  {
    label: "Live paper canvas",
    detail:
      "Every edit renders immediately at true A4 or US Letter scale with automatic page-break indicators.",
  },
  {
    label: "Exact margin & gap sliders",
    detail:
      "Control left/right and top/bottom margins, line height, section gaps, entry spacing, and inline item gaps.",
  },
  {
    label: "ATS-readable typography",
    detail:
      "Real selectable text and standard semantic headings — never rasterized images.",
  },
  {
    label: "Flexible skills & headers",
    detail:
      "Render skills as single-line, bullets, grouped rows, tags, or 2-column grids. Toggle contact icons and alignment.",
  },
  {
    label: "Section reordering",
    detail:
      "Move sections up or down, rename headings, or hide sections per application.",
  },
  {
    label: "Private local storage",
    detail:
      "No cloud tracking. Your resume lives exclusively in your browser; a Google sign-in is needed only to download the PDF.",
  },
];

const FAQ = [
  {
    q: "Is Folio completely free?",
    a: "Yes. Every template, spacing control, and PDF export is free with no watermark and no export limit. Downloading the PDF needs a free Google sign-in.",
  },
  {
    q: "Where is my resume saved?",
    a: "In your browser’s local storage on this device. Your resume is never sent to a server; Google sign-in only unlocks the PDF download. Keep a PDF copy of anything important before clearing browser data.",
  },
  {
    q: "How do I export a PDF?",
    a: "Click “Download PDF” in the editor and sign in with Google when asked, then pick “Save as PDF” in the print dialog. Turn off browser headers and footers for edge-to-edge output.",
  },
  {
    q: "Will applicant tracking systems parse it?",
    a: "Yes. Folio outputs selectable text with semantic section headings. For strict legacy ATS portals, choose one of the single-column Simple or Executive templates.",
  },
  {
    q: "Can I switch templates after writing my resume?",
    a: "Yes. Content and design are stored separately, so switching templates immediately reflows your existing text.",
  },
];

const HERO_SPECIMEN = sampleWithDesign({
  template: "executive",
  accent: "#111315",
  font: "source-serif",
});

const HERO_SECONDARY_SPECIMEN = sampleWithDesign({
  template: "atlantic",
  accent: "#b4361e",
  font: "plex",
});

const SHOWCASE_IDS = ["atlantic", "executive", "mercury", "cobalt"] as const;

export function LandingPage() {
  const featured = SHOWCASE_IDS.map(
    (id) => TEMPLATES.find((t) => t.id === id) ?? TEMPLATES[0],
  );

  return (
    <>
      <SiteHeader />
      <main className="flex-1 overflow-x-clip">
        {/* Hero */}
        <section className="border-b border-line">
          <div className="mx-auto grid max-w-6xl lg:grid-cols-[1.08fr_0.92fr]">
            <div className="flex flex-col justify-center px-5 py-16 sm:px-8 lg:border-r lg:border-line lg:py-22 lg:pr-12">
              <h1 className="font-display text-[2.65rem] leading-[1.04] font-semibold tracking-[-0.03em] text-ink sm:text-[3.5rem] lg:text-[4rem]">
                Typeset your resume with{" "}
                <span className="relative inline-block">
                  architectural precision
                  <EditorialUnderline className="absolute -bottom-2 left-0 h-3 w-full text-accent" />
                </span>
                .
              </h1>
              <p className="mt-7 max-w-[54ch] text-lg leading-relaxed text-ink-muted">
                Write once or import your existing PDF, control margins, line
                height, and spacing to the millimeter, and export an
                ATS-readable PDF directly from your browser.
              </p>

              {/* CTA cluster with proofreader arrow */}
              <div className="mt-9 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/resume-builder/editor"
                  className="group inline-flex h-12 items-center gap-2.5 rounded-md bg-ink px-6 text-sm font-semibold text-paper shadow-[0_10px_24px_-12px_rgba(29,27,24,0.65)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent"
                >
                  Open editor
                  <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
                <Link
                  to="/resume-builder/templates"
                  className="inline-flex h-12 items-center rounded-md border border-line-strong bg-surface px-6 text-sm font-semibold text-ink transition-colors duration-150 hover:bg-paper-deep"
                >
                  Browse 24 templates
                </Link>
              </div>

              {/* Editorial callout note pointing up-left to Open editor */}
              <div className="mt-3.5 hidden items-center gap-2 pl-2 sm:flex">
                <CurvedCtaArrow className="size-10 -scale-y-100 text-accent" />
                <span className="font-display text-sm italic text-ink-muted">
                  Free forever · Google sign-in to download
                </span>
              </div>

              <ul className="mt-9 grid grid-cols-1 gap-2.5 border-t border-line pt-6 text-sm text-ink-muted sm:grid-cols-3">
                {[
                  "Unlimited PDF exports",
                  "Zero watermarks",
                  "Stored locally in browser",
                ].map((item) => (
                  <li key={item} className="inline-flex items-center gap-2">
                    <Check className="size-4 shrink-0 text-accent" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Proofing Table Specimen Stage with Editorial Callout Arrows */}
            <div className="relative flex flex-col justify-between bg-paper-deep px-5 py-12 sm:px-8 lg:p-10">
              <div className="mb-6 flex items-center justify-between font-mono text-[0.72rem] tracking-[0.06em] text-ink-muted">
                <span>A4 · 210 × 297 MM</span>
                <span>24 LIVE TEMPLATES</span>
              </div>

              <div className="relative mx-auto my-2 flex w-full max-w-[390px] items-center justify-center py-4">
                {/* Secondary fanned sheet behind the hero specimen */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -left-3 top-6 hidden -rotate-5 border border-line-strong/40 bg-white p-1 opacity-75 shadow-[0_18px_36px_-18px_rgba(29,27,24,0.28)] sm:block"
                >
                  <ResumeThumbnail
                    resume={HERO_SECONDARY_SPECIMEN}
                    width={220}
                  />
                </div>

                {/* Primary Hero Specimen */}
                <div className="relative z-10 border border-line-strong bg-white p-1.5 shadow-[0_26px_50px_-18px_rgba(29,27,24,0.32)] transition-transform duration-300 hover:-translate-y-1">
                  <ResumeThumbnail resume={HERO_SPECIMEN} width={300} />
                </div>

                {/* Top-right proofreader callout */}
                <div className="pointer-events-none absolute -top-2 -right-2 z-20 hidden flex-col items-end sm:flex">
                  <span className="rounded-md border border-line-strong bg-surface px-2.5 py-1 font-display text-xs italic text-ink shadow-[0_8px_18px_-8px_rgba(29,27,24,0.22)]">
                    Exact mm margins &amp; pt type
                  </span>
                  <SpecimenPointerLeft className="mr-6 mt-0.5 h-7 w-13 text-accent" />
                </div>

                {/* Bottom-left proofreader callout */}
                <div className="pointer-events-none absolute -bottom-1 -left-2 z-20 hidden flex-col items-start sm:flex">
                  <SpecimenPointerRight className="mb-0.5 ml-8 h-7 w-13 text-accent" />
                  <span className="rounded-md border border-line-strong bg-surface px-2.5 py-1 font-display text-xs italic text-ink shadow-[0_8px_18px_-8px_rgba(29,27,24,0.22)]">
                    Selectable ATS-ready text
                  </span>
                </div>
              </div>

              <div className="mt-7 flex items-center justify-between border-t border-line-strong/30 pt-4 text-xs text-ink-muted">
                <span className="font-mono">Template: Executive</span>
                <Link
                  to="/resume-builder/editor"
                  className="group inline-flex items-center gap-1.5 font-semibold text-ink underline decoration-line-strong underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                >
                  Customize this layout
                  <ArrowRight className="size-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Workflow with flowing connector arrows */}
        <section
          id="how-it-works"
          className="scroll-mt-16 border-b border-line bg-surface"
        >
          <div className="mx-auto max-w-6xl px-5 py-18 sm:px-8 lg:py-24">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <h2 className="max-w-xl font-display text-3xl leading-tight font-semibold tracking-[-0.025em] text-ink sm:text-4xl">
                Four steps from first draft to print-ready PDF.
              </h2>
              <p className="font-mono text-xs text-ink-muted">
                No account to build · 100% in-browser
              </p>
            </div>

            <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {STEPS.map((step, index) => (
                <li
                  key={step.code}
                  className="relative flex flex-col justify-between rounded-md border border-line bg-paper/55 p-6 transition-colors duration-200 hover:border-line-strong hover:bg-surface"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-7 items-center rounded border border-line-strong bg-surface px-2 font-mono text-xs font-medium text-accent">
                        {step.code}
                      </span>
                      {index < STEPS.length - 1 ? (
                        <StepFlowArrow className="hidden h-4 w-10 text-accent lg:block" />
                      ) : null}
                    </div>
                    <h3 className="mt-5 text-base font-semibold tracking-tight text-ink">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                      {step.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Template Showcase */}
        <section className="border-b border-line bg-paper">
          <div className="mx-auto max-w-6xl px-5 py-18 sm:px-8 lg:py-24">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <h2 className="font-display text-3xl leading-tight font-semibold tracking-[-0.025em] text-ink sm:text-4xl">
                  Twenty-four structural layouts.
                </h2>
                <p className="mt-2.5 max-w-[52ch] text-sm leading-relaxed text-ink-muted">
                  Pick any template to open it live in the editor — switch
                  styles later without losing a single line of text.
                </p>
              </div>
              <Link
                to="/resume-builder/templates"
                className="group inline-flex items-center gap-1.5 text-sm font-semibold text-ink underline decoration-line-strong underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
              >
                Explore all 24 templates
                <ArrowRight className="size-4 transition-transform duration-150 group-hover:translate-x-1" />
              </Link>
            </div>

            <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {featured.map((t) => (
                <li
                  key={t.id}
                  className="overflow-hidden rounded-md border border-line bg-surface transition-all duration-200 hover:-translate-y-1 hover:border-line-strong hover:shadow-[0_18px_36px_-18px_rgba(29,27,24,0.28)]"
                >
                  <UseTemplateButton
                    design={{ template: t.id, ...t.showcase }}
                    className="group block w-full text-left"
                  >
                    <div className="flex justify-center border-b border-line bg-paper-deep px-4 pt-6">
                      <ResumeThumbnail
                        resume={sampleWithDesign({
                          template: t.id,
                          ...t.showcase,
                        })}
                        width={210}
                        className="h-[225px]! border border-b-0 border-line-strong shadow-[0_10px_24px_-12px_rgba(29,27,24,0.25)] transition-transform duration-200 group-hover:-translate-y-1.5"
                      />
                    </div>
                    <div className="p-4">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-base font-semibold text-ink">
                          {t.name}
                        </span>
                        <span className="inline-flex items-center gap-1 font-mono text-[0.7rem] text-ink-muted uppercase transition-colors group-hover:text-accent">
                          {t.category}
                          <ArrowRight className="size-3 opacity-0 transition-all duration-150 group-hover:translate-x-0.5 group-hover:opacity-100" />
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-ink-muted">{t.layout}</p>
                    </div>
                  </UseTemplateButton>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Capabilities — Asymmetric Editorial Ledger */}
        <section className="border-b border-line bg-surface">
          <div className="mx-auto grid max-w-6xl gap-12 px-5 py-18 sm:px-8 lg:grid-cols-[0.82fr_1.18fr] lg:py-24">
            <div className="flex flex-col justify-between gap-8">
              <div>
                <h2 className="font-display text-3xl leading-tight font-semibold tracking-[-0.025em] text-ink sm:text-4xl">
                  Built for control, stripped of noise.
                </h2>
                <p className="mt-4 max-w-[44ch] text-base leading-relaxed text-ink-muted">
                  Every slider maps to real print units. Tune margins,
                  typography, and rhythm while watching the exact PDF sheet
                  respond live.
                </p>
              </div>
              <div className="hidden items-center gap-3 lg:flex">
                <span className="font-display text-sm italic text-ink-muted">
                  See every control in action
                </span>
                <StepFlowArrow className="h-4 w-10 text-accent" />
                <Link
                  to="/resume-builder/editor"
                  className="text-sm font-semibold text-ink underline decoration-line-strong underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                >
                  Launch studio
                </Link>
              </div>
            </div>

            <dl className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
              {CAPABILITIES.map((item) => (
                <div key={item.label} className="border-t border-line pt-4">
                  <dt className="text-base font-semibold text-ink">
                    {item.label}
                  </dt>
                  <dd className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {item.detail}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* FAQ */}
        <section
          id="faq"
          className="scroll-mt-16 border-b border-line bg-paper"
        >
          <div className="mx-auto grid max-w-6xl gap-10 px-5 py-18 sm:px-8 lg:grid-cols-[0.8fr_1.4fr] lg:py-24">
            <div>
              <h2 className="font-display text-3xl leading-tight font-semibold tracking-[-0.025em] text-ink sm:text-4xl">
                Common questions.
              </h2>
              <p className="mt-3 max-w-[34ch] text-sm leading-relaxed text-ink-muted">
                Everything you need to know about privacy, PDF export, and ATS
                parsing.
              </p>
            </div>
            <div className="divide-y divide-line border-y border-line">
              {FAQ.map((item) => (
                <details key={item.q} className="group py-5">
                  <summary className="flex list-none items-center justify-between gap-6 text-base font-semibold text-ink [&::-webkit-details-marker]:hidden">
                    {item.q}
                    <span
                      className="inline-flex size-7 shrink-0 items-center justify-center rounded-md border border-line-strong bg-surface text-ink-muted transition-transform duration-150 group-open:rotate-45"
                      aria-hidden
                    >
                      <Plus className="size-3.5" />
                    </span>
                  </summary>
                  <p className="mt-3 max-w-[65ch] text-sm leading-relaxed text-ink-muted">
                    {item.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Closing CTA */}
        <section className="bg-ink text-paper dark:border-t dark:border-line dark:bg-paper-deep dark:text-ink">
          <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 px-5 py-16 sm:px-8 md:flex-row md:items-center lg:py-20">
            <div>
              <h2 className="max-w-xl font-display text-3xl leading-tight font-semibold tracking-[-0.025em] sm:text-4xl">
                Start setting your next resume.
              </h2>
              <p className="mt-2.5 text-sm text-paper/75 dark:text-ink-muted">
                Import an existing PDF or start from a clean specimen in
                seconds.
              </p>
            </div>
            <div className="flex items-center gap-4">
              <CurvedCtaArrow className="hidden h-9 w-16 text-accent sm:block" />
              <Link
                to="/resume-builder/editor"
                className="group inline-flex h-12 shrink-0 items-center gap-2.5 rounded-md bg-paper px-6 text-sm font-semibold text-ink transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent hover:text-white dark:bg-ink dark:text-paper dark:hover:bg-accent dark:hover:text-paper"
              >
                Open editor
                <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
