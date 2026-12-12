import { Link } from "@tanstack/react-router";
import { useLayoutEffect, type ReactNode } from "react";
import { UpdateNotice } from "@/folio/components/update-notice";
import { useResumeCloudSync } from "@/folio/lib/resume/cloud-sync";
import { applyTheme, resolveTheme } from "@/folio/lib/theme";

/** Stands in for the <body> of the original app: a full-height column with the update notice. */
export function FolioLayout({ children }: { children: ReactNode }) {
  useResumeCloudSync();
  // Arriving from a portfolio page without a reload skips the <head> script, so apply the theme here too.
  useLayoutEffect(() => {
    if (!document.documentElement.dataset.theme) applyTheme(resolveTheme());
  }, []);
  return (
    <div className="flex min-h-screen flex-col">
      {children}
      <UpdateNotice />
    </div>
  );
}

export function FolioNotFound() {
  return (
    <main className="flex flex-1 items-center justify-center px-5 py-24">
      <div className="max-w-md text-center">
        <p className="font-mono text-xs font-medium tracking-[0.14em] text-accent uppercase">
          404
        </p>
        <h1 className="mt-3 font-display text-3xl font-semibold tracking-[-0.02em] text-ink">
          This page isn&rsquo;t in Folio
        </h1>
        <p className="mt-3 text-sm text-ink-muted">
          Your resume is still saved on this device.
        </p>
        <Link
          to="/resume-builder"
          // This page can come from the portfolio's 404 shell, so load Folio's own document.
          reloadDocument
          className="mt-6 inline-flex h-10 items-center rounded-md bg-ink px-4 text-sm font-medium text-paper transition-colors duration-150 hover:bg-accent"
        >
          Back to Folio
        </Link>
      </div>
    </main>
  );
}
