import { Link } from "@tanstack/react-router";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link
      to="/resume-builder"
      className={`inline-flex items-center gap-2.5 ${className}`}
      aria-label="Folio home"
    >
      <span className="inline-flex size-7 items-center justify-center rounded-[3px] bg-ink text-paper">
        <svg viewBox="0 0 18 18" className="size-4" aria-hidden>
          <path
            d="M3 3h8l4 4v8H3Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <path
            d="M11 3v4h4"
            fill="none"
            stroke="var(--color-accent)"
            strokeWidth="1.6"
          />
          <path
            d="M5.5 9.5h7M5.5 12.5h4.5"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="square"
          />
        </svg>
      </span>
      <span className="text-[1.05rem] leading-none font-bold tracking-[-0.03em] text-ink">
        Folio
      </span>
    </Link>
  );
}
