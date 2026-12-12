import { createFileRoute, Link, useRouter } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  BookmarkPlus,
  Download,
  FileJson,
  FileText,
  LogIn,
  LogOut,
  Trash2,
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/components/portfolio/auth";
import { Page, PageIntro } from "@/components/portfolio/content";
import { useI18n } from "@/components/portfolio/i18n";
import { authCopy, initials } from "@/lib/auth";
import {
  activateSavedResume,
  deleteSavedResume,
  listSavedResumes,
  readActiveResume,
  resumeSummary,
  saveResumeSnapshot,
  type SavedResumeRecord,
} from "@/lib/saved-resumes";
import type { Resume } from "@/folio/lib/resume/types";
import { breadcrumbJsonLd, pageHead, pageSeo } from "@/lib/seo";

const seo = pageSeo["/account"];

export const Route = createFileRoute("/account")({
  head: () =>
    pageHead(seo.title, seo.description, "/account", {
      fullTitle: true,
      noindex: true,
      jsonLd: [
        breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Account", path: "/account" },
        ]),
      ],
    }),
  component: AccountPage,
});

function formatSavedDate(iso: string) {
  const parsed = new Date(iso);
  if (Number.isNaN(parsed.getTime())) return "Saved on this device";
  return parsed.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function downloadResumeJson(resume: Resume, label: string) {
  const slug =
    label
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "") || "resume";
  const blob = new Blob([JSON.stringify(resume, null, 2)], {
    type: "application/json",
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${slug}-folio-resume.json`;
  document.body.append(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function ResumeCard({
  title,
  badge,
  savedAt,
  resume,
  onOpenEditor,
  onDownloadPdf,
  onExportJson,
  onSaveCopy,
  onDelete,
}: {
  title: string;
  badge: string;
  savedAt?: string;
  resume: Resume;
  onOpenEditor: () => void;
  onDownloadPdf: () => void;
  onExportJson: () => void;
  onSaveCopy?: () => void;
  onDelete?: () => void;
}) {
  const summary = resumeSummary(resume);
  return (
    <article className="flex flex-col justify-between rounded-lg border border-border bg-card p-5 md:p-6">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-2.5 py-0.5 text-[0.7rem] font-semibold uppercase tracking-wider text-primary">
            {badge}
          </span>
          <span className="text-xs text-muted-foreground">
            {savedAt ? formatSavedDate(savedAt) : "Active browser draft"}
          </span>
        </div>
        <h3 className="mt-4 text-lg font-bold tracking-tight">{title}</h3>
        {summary.title && (
          <p className="mt-1 text-sm text-muted-foreground">{summary.title}</p>
        )}
        <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 border-t border-border pt-4 text-xs">
          <div>
            <dt className="text-muted-foreground">Template</dt>
            <dd className="mt-0.5 font-semibold capitalize">
              {summary.template}
            </dd>
          </div>
          <div>
            <dt className="text-muted-foreground">Paper</dt>
            <dd className="mt-0.5 font-semibold">{summary.paper}</dd>
          </div>
          <div>
            <dt className="text-muted-foreground">Sections</dt>
            <dd className="mt-0.5 font-semibold">
              {summary.experienceCount} exp · {summary.projectCount} proj ·{" "}
              {summary.skillCount} skills
            </dd>
          </div>
          {summary.email && (
            <div>
              <dt className="text-muted-foreground">Email</dt>
              <dd className="mt-0.5 truncate font-semibold">{summary.email}</dd>
            </div>
          )}
        </dl>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-border pt-4">
        <Button size="sm" onClick={onOpenEditor} className="shadow-none">
          <FileText />
          Open in Editor
        </Button>
        <Button
          size="sm"
          variant="outline"
          onClick={onDownloadPdf}
          className="shadow-none"
        >
          <Download />
          Download PDF
        </Button>
        {onSaveCopy && (
          <Button
            size="sm"
            variant="ghost"
            onClick={onSaveCopy}
            className="shadow-none"
          >
            <BookmarkPlus />
            Save snapshot
          </Button>
        )}
        <Button
          size="sm"
          variant="ghost"
          onClick={onExportJson}
          className="shadow-none"
        >
          <FileJson />
          Export JSON
        </Button>
        {onDelete && (
          <Button
            size="sm"
            variant="ghost"
            onClick={onDelete}
            aria-label={`Delete saved resume ${title}`}
            className="ml-auto text-muted-foreground shadow-none hover:text-destructive"
          >
            <Trash2 />
            Delete
          </Button>
        )}
      </div>
    </article>
  );
}

function AccountPage() {
  const auth = useAuth();
  const router = useRouter({ warn: false });
  const { contentLang } = useI18n();
  const [activeResume, setActiveResume] = useState<Resume | null>(null);
  const [snapshots, setSnapshots] = useState<SavedResumeRecord[]>([]);
  const [statusMessage, setStatusMessage] = useState("");

  const refreshSaved = () => {
    setActiveResume(readActiveResume());
    setSnapshots(listSavedResumes(auth.user?.uid));
  };

  useEffect(() => {
    refreshSaved();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [auth.user?.uid]);

  const goToEditor = (download = false) => {
    const href = download
      ? "/resume-builder/editor?download=1"
      : "/resume-builder/editor";
    if (router) void router.navigate({ href });
    else window.location.assign(href);
  };

  const canViewResumes =
    auth.status === "signed-in" || auth.status === "disabled";

  return (
    <Page>
      <PageIntro
        eyebrow="Account"
        title="Your Account & Saved Resumes."
        description="Sign in with Google to view your profile and access your saved Folio resumes stored in this browser."
      />

      <div lang={contentLang} className="space-y-12 pb-16 pt-2">
        {!canViewResumes ? (
          <section
            aria-labelledby="account-signin-heading"
            className="rounded-lg border border-border bg-card p-6 md:p-8"
          >
            <div className="max-w-xl">
              <p className="eyebrow">Google sign-in</p>
              <h2
                id="account-signin-heading"
                className="mt-3 text-xl font-bold tracking-tight"
              >
                Sign in to see your saved resumes
              </h2>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                Signing in with Google connects your session to Folio Resume
                Builder so you can view and reopen your saved resumes on this
                device, download PDFs, and pre-fill your name and email on the
                Contact page.
              </p>

              {auth.error && (
                <p role="alert" className="mt-4 text-sm text-destructive">
                  {auth.error}
                </p>
              )}

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Button
                  type="button"
                  size="lg"
                  disabled={auth.pending || auth.status === "unknown"}
                  onPointerEnter={auth.warm}
                  onFocus={auth.warm}
                  onTouchStart={auth.warm}
                  onClick={auth.signIn}
                  className="shadow-none"
                >
                  <LogIn />
                  {auth.status === "unknown"
                    ? "Checking sign-in…"
                    : authCopy.signIn}
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="shadow-none"
                >
                  <Link to="/resume-builder">
                    Open Folio Resume Builder <ArrowUpRight />
                  </Link>
                </Button>
              </div>
            </div>
          </section>
        ) : (
          <>
            <section
              aria-labelledby="account-profile-heading"
              className="rounded-lg border border-border bg-card p-6 md:p-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-6">
                <div className="flex items-center gap-4">
                  {auth.user ? (
                    <Avatar className="size-12">
                      {auth.user.photoURL && (
                        <AvatarImage
                          src={auth.user.photoURL}
                          alt=""
                          referrerPolicy="no-referrer"
                        />
                      )}
                      <AvatarFallback className="text-sm font-semibold">
                        {initials(auth.user.name, auth.user.email)}
                      </AvatarFallback>
                    </Avatar>
                  ) : (
                    <div className="flex size-12 items-center justify-center rounded-full border border-border bg-background text-sm font-semibold">
                      <FileText className="size-5 text-primary" />
                    </div>
                  )}
                  <div>
                    <p className="eyebrow">
                      {auth.user ? "Signed in with Google" : "Local browser"}
                    </p>
                    <h2
                      id="account-profile-heading"
                      className="mt-1 text-lg font-bold"
                    >
                      {auth.user?.name || auth.user?.email || "Local workspace"}
                    </h2>
                    {auth.user?.email && auth.user.name && (
                      <p className="text-sm text-muted-foreground">
                        {auth.user.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <Button asChild variant="outline" className="shadow-none">
                    <Link to="/resume-builder/editor">
                      Open Folio Editor <ArrowUpRight />
                    </Link>
                  </Button>
                  {auth.user && (
                    <Button
                      type="button"
                      variant="ghost"
                      disabled={auth.pending}
                      onClick={auth.signOut}
                      className="shadow-none"
                    >
                      <LogOut />
                      {authCopy.signOut}
                    </Button>
                  )}
                </div>
              </div>
            </section>

            <section aria-labelledby="saved-resumes-heading">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="eyebrow">Folio Resume Builder</p>
                  <h2
                    id="saved-resumes-heading"
                    className="section-heading mt-2"
                  >
                    Your saved resumes
                  </h2>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Saved in this browser on this device. Reopen any draft in
                    Folio Editor or export a PDF or JSON backup.
                  </p>
                </div>
                {statusMessage && (
                  <p role="status" className="text-xs font-medium text-primary">
                    {statusMessage}
                  </p>
                )}
              </div>

              {!activeResume && snapshots.length === 0 ? (
                <div className="mt-8 rounded-lg border border-dashed border-border bg-card p-8 text-center">
                  <h3 className="text-base font-bold">
                    No saved resumes on this device yet
                  </h3>
                  <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted-foreground">
                    Start drafting or import an existing PDF or DOCX in Folio
                    Resume Builder. Any edits you make appear right here.
                  </p>
                  <div className="mt-6 flex flex-wrap justify-center gap-3">
                    <Button asChild className="shadow-none">
                      <Link to="/resume-builder/editor">
                        Create a resume <ArrowUpRight />
                      </Link>
                    </Button>
                    <Button asChild variant="outline" className="shadow-none">
                      <Link to="/resume-builder/templates">
                        Browse 24 templates
                      </Link>
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="mt-8 grid gap-6 md:grid-cols-2">
                  {activeResume && (
                    <ResumeCard
                      title={resumeSummary(activeResume).name}
                      badge="Current draft"
                      resume={activeResume}
                      onOpenEditor={() => goToEditor(false)}
                      onDownloadPdf={() => goToEditor(true)}
                      onExportJson={() =>
                        downloadResumeJson(
                          activeResume,
                          resumeSummary(activeResume).name,
                        )
                      }
                      onSaveCopy={() => {
                        const saved = saveResumeSnapshot(activeResume, {
                          ownerUid: auth.user?.uid ?? null,
                        });
                        refreshSaved();
                        setStatusMessage(`Saved snapshot “${saved.label}”.`);
                      }}
                    />
                  )}

                  {snapshots.map((record) => (
                    <ResumeCard
                      key={record.id}
                      title={record.label}
                      badge="Saved snapshot"
                      savedAt={record.savedAt}
                      resume={record.resume}
                      onOpenEditor={() => {
                        activateSavedResume(record.id);
                        goToEditor(false);
                      }}
                      onDownloadPdf={() => {
                        activateSavedResume(record.id);
                        goToEditor(true);
                      }}
                      onExportJson={() =>
                        downloadResumeJson(record.resume, record.label)
                      }
                      onDelete={() => {
                        deleteSavedResume(record.id);
                        refreshSaved();
                        setStatusMessage(`Removed “${record.label}”.`);
                      }}
                    />
                  ))}
                </div>
              )}
            </section>
          </>
        )}
      </div>
    </Page>
  );
}
