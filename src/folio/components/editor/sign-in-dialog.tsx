import { useEffect } from "react";
import { X } from "@/folio/components/icons";
import { gateCopy } from "@/folio/lib/download-gate";
import type { AuthStatus } from "@/lib/auth";

type SignInDialogProps = {
  open: boolean;
  status: AuthStatus;
  pending: boolean;
  error: string | null;
  onSignIn: () => void;
  onDownload?: () => void;
  onWarm: () => void;
  onClose: () => void;
};

function GoogleMark() {
  return (
    <svg viewBox="0 0 24 24" className="size-4" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.5 12.27c0-.85-.08-1.67-.22-2.45H12v4.64h6.45a5.52 5.52 0 0 1-2.39 3.62v3h3.87c2.27-2.09 3.57-5.17 3.57-8.81Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.07 7.93-2.92l-3.87-3c-1.07.72-2.44 1.15-4.06 1.15-3.12 0-5.77-2.11-6.71-4.94H1.29v3.1A12 12 0 0 0 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.29 14.29a7.2 7.2 0 0 1 0-4.58v-3.1H1.29a12 12 0 0 0 0 10.78l4-3.1Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.77c1.76 0 3.34.61 4.58 1.8l3.43-3.43C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.29 6.61l4 3.1C6.23 6.88 8.88 4.77 12 4.77Z"
      />
    </svg>
  );
}

export function SignInDialog({
  open,
  status,
  pending,
  error,
  onSignIn,
  onDownload,
  onWarm,
  onClose,
}: SignInDialogProps) {
  useEffect(() => {
    if (!open) return;
    onWarm();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onWarm, onClose]);

  if (!open) return null;

  const checking = status === "unknown";
  const ready = status === "signed-in";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/55 p-4 print:hidden"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="sign-in-dialog-title"
        className="w-full max-w-md rounded-lg border border-line-strong bg-surface p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-[0.7rem] font-medium tracking-[0.12em] text-accent uppercase">
              {ready ? gateCopy.readyEyebrow : gateCopy.eyebrow}
            </p>
            <h2
              id="sign-in-dialog-title"
              className="mt-1 text-lg font-semibold tracking-tight text-ink"
            >
              {ready ? gateCopy.readyTitle : gateCopy.title}
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-ink-muted">
              {ready ? gateCopy.readyBody : gateCopy.body}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={gateCopy.close}
            className="inline-flex size-7 shrink-0 items-center justify-center rounded text-ink-muted transition-colors hover:bg-paper-deep hover:text-ink"
          >
            <X className="size-4" />
          </button>
        </div>

        {error && (
          <p role="alert" className="mt-4 text-xs text-accent">
            {error}
          </p>
        )}

        {ready ? (
          <button
            type="button"
            autoFocus
            onClick={() => {
              onDownload?.();
              onClose();
            }}
            className="mt-5 inline-flex h-10 w-full items-center justify-center gap-2.5 rounded-md bg-ink px-4 text-sm font-semibold text-paper transition-colors duration-150 hover:bg-accent"
          >
            {gateCopy.readyButton}
          </button>
        ) : (
          <button
            type="button"
            autoFocus
            disabled={checking || pending}
            onClick={onSignIn}
            onMouseEnter={onWarm}
            onFocus={onWarm}
            onTouchStart={onWarm}
            className="mt-5 inline-flex h-10 w-full items-center justify-center gap-2.5 rounded-md bg-ink px-4 text-sm font-semibold text-paper transition-colors duration-150 hover:bg-accent disabled:cursor-not-allowed disabled:opacity-60"
          >
            {checking ? (
              gateCopy.checking
            ) : (
              <>
                <span className="inline-flex size-6 items-center justify-center rounded-full bg-white">
                  <GoogleMark />
                </span>
                {gateCopy.button}
              </>
            )}
          </button>
        )}
      </div>
    </div>
  );
}
