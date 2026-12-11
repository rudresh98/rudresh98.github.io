import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { Share, X } from "@/folio/components/icons";
import { promptInstall, useInstallMethod } from "@/folio/lib/install-prompt";

/**
 * Installs Folio as an app. Chromium opens its own install dialog; Safari has
 * no install API, so the button shows the menu steps instead. Renders nothing
 * where installing is not possible or Folio is already installed.
 */
export function InstallButton({
  className = "",
  children,
}: {
  className?: string;
  /** The trigger's icon and label. */
  children: ReactNode;
}) {
  const method = useInstallMethod();
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!wrapperRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      triggerRef.current?.focus();
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  if (!method) return null;
  const showsSteps = method !== "prompt";

  return (
    <div ref={wrapperRef} className="relative print:hidden">
      <button
        ref={triggerRef}
        type="button"
        aria-label="Install app"
        aria-expanded={showsSteps ? open : undefined}
        aria-controls={showsSteps ? panelId : undefined}
        onClick={() =>
          showsSteps ? setOpen((value) => !value) : promptInstall()
        }
        className={className}
      >
        {children}
      </button>

      {showsSteps && open ? (
        <div
          id={panelId}
          role="dialog"
          aria-labelledby={`${panelId}-title`}
          className="fixed inset-x-3 bottom-3 z-40 rounded-lg border border-line-strong bg-surface p-4 text-left shadow-2xl sm:absolute sm:inset-x-auto sm:top-full sm:right-0 sm:bottom-auto sm:mt-2 sm:w-80"
        >
          <div className="flex items-center justify-between gap-3">
            <p
              id={`${panelId}-title`}
              className="font-mono text-[0.7rem] font-medium tracking-[0.12em] text-accent uppercase"
            >
              Install Folio
            </p>
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                triggerRef.current?.focus();
              }}
              aria-label="Close"
              className="inline-flex size-6 items-center justify-center rounded text-ink-muted transition-colors hover:bg-paper-deep hover:text-ink"
            >
              <X className="size-3.5" />
            </button>
          </div>

          {method === "ios" ? (
            <ol className="mt-3 space-y-2.5 text-sm leading-relaxed text-ink">
              <li className="flex gap-3">
                <span className="font-mono text-xs leading-relaxed text-accent">
                  01
                </span>
                <span>
                  Tap{" "}
                  <Share className="inline size-4 -translate-y-px text-ink-muted" />{" "}
                  <strong className="font-semibold">Share</strong> in the
                  browser toolbar.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="font-mono text-xs leading-relaxed text-accent">
                  02
                </span>
                <span>
                  Choose{" "}
                  <strong className="font-semibold">Add to Home Screen</strong>.
                </span>
              </li>
            </ol>
          ) : (
            <p className="mt-3 text-sm leading-relaxed text-ink">
              In the menu bar, choose{" "}
              <strong className="font-semibold">
                File&nbsp;›&nbsp;Add to Dock
              </strong>
              .
            </p>
          )}
          <p className="mt-3 text-xs leading-relaxed text-ink-muted">
            Folio then opens like an app and works offline. Your resume stays on
            this device.
          </p>
        </div>
      ) : null}
    </div>
  );
}
