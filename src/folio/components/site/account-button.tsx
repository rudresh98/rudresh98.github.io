import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { useAuth } from "@/components/portfolio/auth";
import { FileText, LogOut, User } from "@/folio/components/icons";
import { authCopy, initials } from "@/lib/auth";

export function AccountButton({ compact = false }: { compact?: boolean }) {
  const { status, user, pending, warm, signIn, signOut } = useAuth();
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const baseButtonClass = compact
    ? "inline-flex size-8 items-center justify-center rounded-md text-ink-muted transition-colors duration-150 hover:bg-paper-deep hover:text-ink"
    : "inline-flex size-10 items-center justify-center rounded-md border border-line text-ink-muted transition-colors duration-150 hover:border-line-strong hover:text-ink";

  if (status === "disabled") {
    return (
      <Link
        to="/account"
        aria-label="Account & saved resumes"
        title="Account & saved resumes"
        className={baseButtonClass}
      >
        <User className={compact ? "size-4" : "size-[1.05rem]"} />
      </Link>
    );
  }

  if (status === "signed-in" && user) {
    const label = user.name || user.email;
    return (
      <div ref={menuRef} className="relative">
        <button
          type="button"
          onClick={() => setOpen((current) => !current)}
          aria-expanded={open}
          aria-haspopup="menu"
          aria-label={`Account: ${label}`}
          title={label}
          className={baseButtonClass}
        >
          {user.photoURL ? (
            <img
              src={user.photoURL}
              alt=""
              referrerPolicy="no-referrer"
              className="size-6 rounded-full object-cover"
            />
          ) : (
            <span className="inline-flex size-6 items-center justify-center rounded-full bg-ink text-[0.65rem] font-semibold text-paper">
              {initials(user.name, user.email)}
            </span>
          )}
        </button>

        {open && (
          <div
            role="menu"
            className="absolute right-0 z-50 mt-2 w-60 rounded-lg border border-line-strong bg-surface p-1.5 text-ink shadow-xl"
          >
            <div className="border-b border-line px-2.5 py-2">
              {user.name && (
                <p className="truncate text-xs font-semibold text-ink">
                  {user.name}
                </p>
              )}
              {user.email && (
                <p className="truncate text-[0.7rem] text-ink-muted">
                  {user.email}
                </p>
              )}
            </div>
            <div className="pt-1">
              <Link
                to="/account"
                role="menuitem"
                onClick={() => setOpen(false)}
                className="flex w-full items-center gap-2 rounded-md px-2.5 py-2 text-xs font-medium text-ink transition-colors hover:bg-paper-deep"
              >
                <FileText className="size-3.5 text-ink-muted" />
                Account &amp; saved resumes
              </Link>
              <button
                type="button"
                role="menuitem"
                disabled={pending}
                onClick={() => {
                  setOpen(false);
                  signOut();
                }}
                className="flex w-full items-center gap-2 rounded-md px-2.5 py-2 text-left text-xs font-medium text-ink transition-colors hover:bg-paper-deep disabled:opacity-60"
              >
                <LogOut className="size-3.5 text-ink-muted" />
                {authCopy.signOut}
              </button>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <button
      type="button"
      aria-label={authCopy.signIn}
      title={authCopy.signIn}
      aria-busy={pending || status === "unknown"}
      disabled={pending}
      onMouseEnter={warm}
      onFocus={warm}
      onTouchStart={warm}
      onClick={signIn}
      className={baseButtonClass}
    >
      <User className={compact ? "size-4" : "size-[1.05rem]"} />
    </button>
  );
}
