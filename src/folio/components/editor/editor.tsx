import {
  startTransition,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  ViewTransition,
} from "react";
import { Link } from "@tanstack/react-router";
import {
  Download,
  FileText,
  HelpCircle,
  Install,
  LayoutGrid,
  Rotate,
  Sliders,
  Swatch,
  Trash,
  Upload,
} from "@/folio/components/icons";
import { InstallButton } from "@/folio/components/install-button";
import { ResumeDocument } from "@/folio/components/resume/resume-document";
import { Logo } from "@/folio/components/site/logo";
import { ThemeToggle } from "@/folio/components/theme-toggle";
import { downloadNeedsSignIn } from "@/folio/lib/download-gate";
import { useAuth } from "@/components/portfolio/auth";
import { saveActiveResumeSnapshotForUser } from "@/lib/saved-resumes";
import { getPaper } from "@/folio/lib/resume/design-options";
import {
  clearResume,
  resetToSample,
  useResume,
} from "@/folio/lib/resume/store";
import { ContentPanel } from "./content-panel";
import { LayoutPanel, StylePanel, TemplatesPanel } from "./design-panel";
import { ImportResumeModal } from "./import-resume-modal";
import { OnboardingTour, type TourStep } from "./onboarding-tour";
import { PreviewPane } from "./preview-pane";
import { SignInDialog } from "./sign-in-dialog";

const TOUR_STORAGE_KEY = "folio:onboarding-tour:v1";

type RailTab = "content" | "templates" | "layout" | "style";
type MobileView = "edit" | "preview";

const RAIL_ITEMS = [
  {
    id: "content",
    label: "Content",
    subtitle: "Personal details & sections",
    Icon: FileText,
  },
  {
    id: "templates",
    label: "Templates",
    subtitle: "24 structural layouts",
    Icon: LayoutGrid,
  },
  {
    id: "layout",
    label: "Layout",
    subtitle: "Margins, spacing, color & type",
    Icon: Sliders,
  },
  {
    id: "style",
    label: "Style",
    subtitle: "Headers, entries, skills & lists",
    Icon: Swatch,
  },
] as const;

function downloadPdf(name: string): boolean {
  const previous = document.title;
  document.title = name.trim() ? `${name.trim()} – Resume` : "Resume";
  let printed = false;
  const onBeforePrint = () => {
    printed = true;
  };
  let restored = false;
  const restoreTitle = () => {
    if (restored) return;
    restored = true;
    document.title = previous;
    window.removeEventListener("afterprint", restoreTitle);
  };
  window.addEventListener("beforeprint", onBeforePrint);
  window.addEventListener("afterprint", restoreTitle);
  try {
    window.print();
  } finally {
    window.removeEventListener("beforeprint", onBeforePrint);
    // Browsers where window.print() is non-blocking (Safari, mobile) read the title asynchronously.
    window.setTimeout(restoreTitle, 1500);
  }
  return printed;
}

export function Editor() {
  const resume = useResume();
  const [tab, setTab] = useState<RailTab>("content");
  const [mobileView, setMobileView] = useState<MobileView>("edit");
  const [tourOpen, setTourOpen] = useState(false);
  const [importOpen, setImportOpen] = useState(false);
  const [signInOpen, setSignInOpen] = useState(false);
  const awaitingPostSignInPrint = useRef(false);
  const autoDownloadHandled = useRef(false);
  const auth = useAuth();
  const paper = getPaper(resume.design.paper);
  const activeMeta =
    RAIL_ITEMS.find((item) => item.id === tab) ?? RAIL_ITEMS[0];

  useEffect(() => {
    try {
      if (localStorage.getItem(TOUR_STORAGE_KEY) !== "done") {
        const timer = window.setTimeout(() => setTourOpen(true), 250);
        return () => window.clearTimeout(timer);
      }
    } catch {
      // Ignore storage errors in restricted browsing contexts.
    }
  }, []);

  // Keep the signed-in visitor's latest resume synced to their local saved-resumes list.
  useEffect(() => {
    if (auth.status === "signed-in" && auth.user) {
      saveActiveResumeSnapshotForUser(resume, auth.user.uid);
    }
  }, [auth.status, auth.user, resume]);

  const resumeName = resume.basics.name;
  const triggerPrint = useCallback(() => {
    if (auth.status === "signed-in" && auth.user) {
      saveActiveResumeSnapshotForUser(resume, auth.user.uid);
    }
    return downloadPdf(resumeName);
  }, [auth.status, auth.user, resume, resumeName]);

  // Asking to download signs the visitor in first; the PDF opens as soon as they are.
  const requestDownload = useCallback(() => {
    if (downloadNeedsSignIn(auth.status)) {
      auth.warm();
      awaitingPostSignInPrint.current = true;
      setSignInOpen(true);
    } else {
      triggerPrint();
    }
  }, [auth, triggerPrint]);

  useEffect(() => {
    if (
      signInOpen &&
      awaitingPostSignInPrint.current &&
      auth.status === "signed-in"
    ) {
      awaitingPostSignInPrint.current = false;
      const frame = window.requestAnimationFrame(() => {
        const printed = triggerPrint();
        // If the browser blocked async window.print() after the OAuth popup, keep the dialog
        // open in "ready" mode so one direct click opens the print dialog synchronously.
        if (printed) setSignInOpen(false);
      });
      return () => window.cancelAnimationFrame(frame);
    }
    return undefined;
  }, [signInOpen, auth.status, triggerPrint]);

  useEffect(() => {
    if (autoDownloadHandled.current || auth.status === "unknown") return;
    const params = new URLSearchParams(window.location.search);
    if (params.get("download") !== "1") return;
    autoDownloadHandled.current = true;
    params.delete("download");
    const nextSearch = params.toString();
    window.history.replaceState(
      null,
      "",
      `${window.location.pathname}${nextSearch ? `?${nextSearch}` : ""}${window.location.hash}`,
    );
    if (downloadNeedsSignIn(auth.status)) {
      auth.warm();
      awaitingPostSignInPrint.current = true;
      setSignInOpen(true);
    } else {
      const printed = triggerPrint();
      if (!printed) setSignInOpen(true);
    }
  }, [auth, triggerPrint]);

  const handleCloseTour = useCallback(() => {
    setTourOpen(false);
    try {
      localStorage.setItem(TOUR_STORAGE_KEY, "done");
    } catch {
      // Ignore storage errors in restricted browsing contexts.
    }
  }, []);

  const tourSteps = useMemo<TourStep[]>(
    () => [
      {
        target: '[data-tour="studio-rail"]',
        title: "Welcome to Folio Studio",
        description:
          "Use this rail to switch between your resume Content, 24 Templates, Layout geometry, and Style details.",
        placement: "right",
        beforeShow: () => {
          setMobileView("edit");
          setTab("content");
        },
      },
      {
        target: '[data-tour="inspector-panel"]',
        title: "Draft & reorder your content",
        description:
          "Edit personal details, experience, education, and skills here. Everything saves automatically to your browser.",
        placement: "right",
        beforeShow: () => {
          setMobileView("edit");
          setTab("content");
        },
      },
      {
        target: "#tab-templates",
        title: "Switch templates anytime",
        description:
          "Content and design are separate — try any of the 24 structural layouts without retyping a single word.",
        placement: "right",
        beforeShow: () => {
          setMobileView("edit");
          setTab("templates");
        },
      },
      {
        target: "#tab-layout",
        title: "Dial in margins & typography",
        description:
          "Fine-tune page margins, font size, line height, accent color, and spacing to fit your resume cleanly.",
        placement: "right",
        beforeShow: () => {
          setMobileView("edit");
          setTab("layout");
        },
      },
      {
        target: '[data-tour="preview-pane"]',
        title: "Live paper preview",
        description:
          "Every edit updates immediately at true A4 or US Letter dimensions with automatic page-break indicators.",
        placement: "left",
        beforeShow: () => {
          setMobileView("preview");
        },
      },
      {
        target: '[data-tour="download-pdf"]',
        title: "Export a clean PDF",
        description:
          "When you’re ready, click Download PDF, sign in with Google, then choose “Save as PDF” for a selectable, ATS-readable file.",
        placement: "bottom",
        beforeShow: () => {
          setTab("content");
          setMobileView("edit");
        },
      },
    ],
    [],
  );

  return (
    <>
      <div className="flex h-dvh flex-col bg-paper print:hidden">
        {/* Studio utility top bar */}
        <header className="flex h-14 shrink-0 items-center justify-between gap-3 border-b border-line bg-surface px-4">
          <div className="flex items-center gap-3.5">
            <Logo />
            <span
              className="hidden h-4 w-px bg-line md:inline-block"
              aria-hidden
            />
            <div className="hidden items-center gap-2 md:flex">
              <span className="inline-flex items-center gap-1.5 rounded border border-line bg-paper px-2 py-0.5 font-mono text-[0.7rem] text-ink capitalize">
                <span className="size-1.5 rounded-full bg-accent" aria-hidden />
                {resume.design.template}
              </span>
              <span className="hidden font-mono text-[0.7rem] tracking-[0.06em] text-ink-muted uppercase lg:inline">
                Saved locally
              </span>
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setImportOpen(true)}
              className="inline-flex h-8 items-center gap-1.5 rounded-md px-2.5 text-xs font-medium text-ink transition-colors duration-150 hover:bg-paper-deep"
            >
              <Upload className="size-3.5 text-accent" />
              <span className="hidden sm:inline">Import</span>
            </button>
            <button
              type="button"
              onClick={() => setTourOpen(true)}
              className="inline-flex h-8 items-center gap-1.5 rounded-md px-2.5 text-xs font-medium text-ink-muted transition-colors duration-150 hover:bg-paper-deep hover:text-ink"
            >
              <HelpCircle className="size-3.5" />
              <span className="hidden sm:inline">Tour</span>
            </button>
            {/* Phones get it from the site header; here it would push Download PDF onto two lines. */}
            <div className="hidden sm:contents">
              <InstallButton className="inline-flex h-8 items-center gap-1.5 rounded-md px-2.5 text-xs font-medium text-ink-muted transition-colors duration-150 hover:bg-paper-deep hover:text-ink aria-expanded:bg-paper-deep aria-expanded:text-ink">
                <Install className="size-3.5" />
                <span className="hidden lg:inline">Install</span>
              </InstallButton>
            </div>
            <ThemeToggle className="size-8 rounded-md text-sm text-ink-muted transition-colors duration-150 hover:bg-paper-deep hover:text-ink" />
            <Link
              to="/account"
              className="inline-flex h-8 items-center gap-1.5 rounded-md px-2.5 text-xs font-medium text-ink-muted transition-colors duration-150 hover:bg-paper-deep hover:text-ink"
            >
              <span>
                {auth.status === "signed-in" && auth.user
                  ? auth.user.name.split(/\s+/)[0] || "Account"
                  : "Account"}
              </span>
            </Link>
            <span
              className="mx-1 hidden h-4 w-px bg-line sm:block"
              aria-hidden
            />
            <button
              type="button"
              onClick={resetToSample}
              className="hidden h-8 items-center gap-1.5 rounded-md px-2.5 text-xs font-medium text-ink-muted transition-colors duration-150 hover:bg-paper-deep hover:text-ink sm:inline-flex"
            >
              <Rotate className="size-3.5" />
              Load example
            </button>
            <button
              type="button"
              onClick={() => {
                if (
                  window.confirm(
                    "Clear every field? Your design settings are kept.",
                  )
                ) {
                  clearResume();
                }
              }}
              className="hidden h-8 items-center gap-1.5 rounded-md px-2.5 text-xs font-medium text-ink-muted transition-colors duration-150 hover:bg-accent-soft hover:text-accent sm:inline-flex"
            >
              <Trash className="size-3.5" />
              Clear
            </button>
            <button
              type="button"
              data-tour="download-pdf"
              onMouseEnter={auth.warm}
              onFocus={auth.warm}
              onTouchStart={auth.warm}
              onClick={requestDownload}
              title="Choose “Save as PDF” as the destination in the print dialog"
              className="ml-1.5 inline-flex h-8 items-center gap-2 rounded-md bg-ink px-3.5 text-xs font-semibold text-paper transition-colors duration-150 hover:bg-accent"
            >
              <Download className="size-3.5" />
              Download PDF
            </button>
          </div>
        </header>

        {/* Mobile Edit / Preview switcher */}
        <div className="flex shrink-0 items-center justify-between border-b border-line bg-surface px-3 py-2 lg:hidden">
          <div
            className="grid w-full grid-cols-2 gap-1 rounded-md border border-line bg-paper-deep p-1"
            role="group"
            aria-label="Workspace view"
          >
            {(["edit", "preview"] as const).map((view) => (
              <button
                key={view}
                type="button"
                aria-pressed={mobileView === view}
                onClick={() => setMobileView(view)}
                className="h-8 rounded-[4px] text-xs font-medium text-ink-muted capitalize transition-colors aria-pressed:bg-surface aria-pressed:text-ink aria-pressed:ring-1 aria-pressed:ring-line-strong"
              >
                {view}
              </button>
            ))}
          </div>
        </div>

        {/* 3-Rail Studio Workspace */}
        <div className="flex min-h-0 flex-1">
          {/* Left studio rail (desktop) + Inspector pane */}
          <div
            className={`min-h-0 w-full shrink-0 flex-col border-r border-line bg-paper lg:w-auto lg:flex-row ${
              mobileView === "edit" ? "flex" : "hidden lg:flex"
            }`}
          >
            {/* Studio Icon Rail */}
            <nav
              role="tablist"
              aria-label="Editor sections"
              data-tour="studio-rail"
              className="flex shrink-0 flex-row justify-around border-b border-line bg-surface p-1.5 lg:w-[74px] lg:flex-col lg:justify-start lg:gap-1.5 lg:border-r lg:border-b-0 lg:p-2"
            >
              {RAIL_ITEMS.map(({ id, label, Icon }) => {
                const selected = tab === id;
                return (
                  <button
                    key={id}
                    type="button"
                    role="tab"
                    id={`tab-${id}`}
                    aria-selected={selected}
                    aria-controls={`panel-${id}`}
                    onClick={() => startTransition(() => setTab(id))}
                    className={`relative flex flex-1 flex-col items-center justify-center gap-1 rounded-md py-2 text-[0.7rem] font-medium transition-colors duration-150 lg:flex-none lg:py-2.5 ${
                      selected
                        ? "text-paper"
                        : "text-ink-muted hover:bg-paper-deep hover:text-ink"
                    }`}
                  >
                    {selected ? (
                      <ViewTransition
                        name="editor-rail-pill"
                        share="tab-pill"
                        default="none"
                      >
                        <span
                          aria-hidden
                          className="absolute inset-0 rounded-md bg-ink shadow-[0_6px_14px_-8px_rgba(29,27,24,0.7)]"
                        >
                          <span className="absolute top-1.5 right-1.5 size-1.5 rounded-full bg-accent" />
                        </span>
                      </ViewTransition>
                    ) : null}
                    <Icon className="relative z-10 size-4.5" />
                    <span className="relative z-10">{label}</span>
                  </button>
                );
              })}
            </nav>

            {/* Focused Inspector Panel */}
            <div
              data-tour="inspector-panel"
              className="flex min-h-0 flex-1 flex-col lg:w-[410px] xl:w-[450px]"
            >
              <div className="flex shrink-0 items-baseline justify-between gap-3 border-b border-line bg-surface px-4 py-3.5">
                <h1 className="font-display text-base font-semibold tracking-tight text-ink">
                  {activeMeta.label}
                </h1>
                <span className="font-mono text-[0.7rem] text-ink-muted">
                  {activeMeta.subtitle}
                </span>
              </div>
              <div
                role="tabpanel"
                id={`panel-${tab}`}
                aria-labelledby={`tab-${tab}`}
                className="min-h-0 flex-1 overflow-y-auto p-4"
              >
                <ViewTransition
                  key={tab}
                  enter="panel-enter"
                  exit="panel-exit"
                  default="none"
                >
                  <div>
                    {tab === "content" && <ContentPanel resume={resume} />}
                    {tab === "templates" && (
                      <TemplatesPanel design={resume.design} />
                    )}
                    {tab === "layout" && <LayoutPanel design={resume.design} />}
                    {tab === "style" && (
                      <StylePanel style={resume.design.style} />
                    )}
                  </div>
                </ViewTransition>
              </div>
            </div>
          </div>

          {/* Live Paper Canvas */}
          <div
            data-tour="preview-pane"
            className={`min-h-0 min-w-0 flex-1 lg:block ${
              mobileView === "preview" ? "block" : "hidden"
            }`}
          >
            <PreviewPane resume={resume} />
          </div>
        </div>
      </div>

      <OnboardingTour
        steps={tourSteps}
        open={tourOpen}
        onClose={handleCloseTour}
      />

      {importOpen ? (
        <ImportResumeModal
          open={importOpen}
          currentTemplate={resume.design.template}
          onClose={() => setImportOpen(false)}
        />
      ) : null}

      <SignInDialog
        open={signInOpen}
        status={auth.status}
        pending={auth.pending}
        error={auth.error}
        onSignIn={auth.signIn}
        onDownload={triggerPrint}
        onWarm={auth.warm}
        onClose={() => {
          awaitingPostSignInPrint.current = false;
          setSignInOpen(false);
        }}
      />

      {/* Print-only resume at true paper size */}
      <div className="hidden print:block">
        <style>{`@page { size: ${paper.width} ${paper.height}; margin: 0; }`}</style>
        <ResumeDocument resume={resume} />
      </div>
    </>
  );
}
