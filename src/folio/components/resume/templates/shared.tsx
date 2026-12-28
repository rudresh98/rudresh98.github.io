import type { ReactNode } from "react";
import { customIdOf, isCustomKey } from "@/folio/lib/resume/sections";
import {
  contactHref,
  contactItems,
  customDisplayEntries,
  displayEntries,
  parseDescription,
  splitKeywords,
  type ContactKind,
  type DisplayEntry,
} from "@/folio/lib/resume/format";
import type {
  Resume,
  SectionKey,
  StyleOptions,
} from "@/folio/lib/resume/types";
import { useDecorativeResume } from "./decorative";
import { H3 } from "./headings";

export interface TemplateProps {
  resume: Resume;
}

export type HeadingComponent = (props: { children: ReactNode }) => ReactNode;

/**
 * Wraps the content of one padded column. When printing, it adds breathing
 * room above and below every page break without changing the first page
 * (see `.resume-flow` in globals.css).
 */
export function Flow({
  className = "",
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return <div className={`resume-flow ${className}`}>{children}</div>;
}

/**
 * A column background that repeats on every printed page, so sidebars run
 * to the bottom of the last page instead of stopping where the text ends.
 * Fixed elements repeat per page in print; on screen this renders nothing.
 */
export function PrintBackdrop({ className }: { className: string }) {
  return (
    <div
      data-print-backdrop="true"
      className={`fixed inset-y-0 -z-10 hidden print:block ${className}`}
      aria-hidden
    />
  );
}

export function RichText({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  const blocks = parseDescription(text);
  if (blocks.length === 0) return null;
  return (
    <div className={`mt-[0.3em] space-y-[0.25em] ${className}`}>
      {blocks.map((block, i) =>
        block.kind === "list" ? (
          <ul
            key={i}
            className="list-disc space-y-[0.15em] pl-[1.15em] marker:text-(--r-muted)"
          >
            {block.items.map((item, j) => (
              <li key={j}>{item}</li>
            ))}
          </ul>
        ) : (
          <p key={i}>{block.text}</p>
        ),
      )}
    </div>
  );
}

function ContactIcon({ kind }: { kind: ContactKind }) {
  const props = {
    viewBox: "0 0 24 24",
    width: "0.95em",
    height: "0.95em",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.85,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className: "shrink-0 opacity-75",
    "aria-hidden": true,
  };
  switch (kind) {
    case "email":
      return (
        <svg {...props}>
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m3 7 9 6 9-6" />
        </svg>
      );
    case "phone":
      return (
        <svg {...props}>
          <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />
        </svg>
      );
    case "location":
      return (
        <svg {...props}>
          <path d="M12 21s-6-5.6-6-10a6 6 0 1 1 12 0c0 4.4-6 10-6 10Z" />
          <circle cx="12" cy="11" r="2" />
        </svg>
      );
    case "website":
    case "portfolio":
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
        </svg>
      );
    case "linkedin":
      return (
        <svg {...props}>
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <path d="M8 11v5M8 8v.01M12 16v-5M12 13a2 2 0 0 1 4 0v3" />
        </svg>
      );
    case "github":
      return (
        <svg {...props}>
          <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65S8.93 17.38 9 18v4" />
          <path d="M9 18c-4.51 2-5-2-7-2" />
        </svg>
      );
    case "x":
      return (
        <svg {...props}>
          <path d="M4 4l16 16M20 4 4 20" />
        </svg>
      );
    case "dribbble":
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="9" />
          <path d="M8.56 2.75c4.37 6.03 6.02 9.42 8.03 17.72m2.54-15.38c-3.72 4.35-8.94 5.66-16.88 5.85m19.5 1.9c-3.5-.93-6.63-.82-8.94 0-2.58.92-5.01 2.86-7.44 6.32" />
        </svg>
      );
    case "behance":
      return (
        <svg {...props}>
          <path d="M3 8h5a2 2 0 0 1 0 4H3V8Zm0 4h5.5a2.2 2.2 0 0 1 0 4.4H3V12ZM14 10h6M14 14.5a3 3 0 1 1 6 0H14a3 3 0 0 0 5.2 2" />
        </svg>
      );
    case "medium":
      return (
        <svg {...props}>
          <circle cx="6.5" cy="12" r="3.5" />
          <ellipse cx="14.5" cy="12" rx="2" ry="3.5" />
          <ellipse cx="19.5" cy="12" rx="1" ry="3.2" />
        </svg>
      );
    case "youtube":
      return (
        <svg {...props}>
          <rect x="2.5" y="5.5" width="19" height="13" rx="3" />
          <path d="m10 9.5 5 2.5-5 2.5v-5Z" />
        </svg>
      );
    case "stackoverflow":
      return (
        <svg {...props}>
          <path d="M5 15v5h14v-5M8 17h8M8.3 13.8l7.8 1.6M9.3 10.6l7.3 3.4M11.3 7.6l6.1 5.1M14.3 5l4.4 6.6" />
        </svg>
      );
    case "kaggle":
      return (
        <svg {...props}>
          <path d="M7 4v16M17 8l-7 6 7 6" />
        </svg>
      );
    case "other":
      return (
        <svg {...props}>
          <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
          <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
        </svg>
      );
  }
}

/**
 * Contact details. `layout` is the template's default; the user's contact
 * style options can override it.
 */
export function ContactList({
  resume,
  layout,
  className = "",
}: {
  resume: Resume;
  layout: "inline" | "stacked";
  className?: string;
}) {
  const decorative = useDecorativeResume();
  const items = contactItems(resume.basics);
  if (items.length === 0) return null;
  const { contactLayout, contactIcons, contactDisplay } = resume.design.style;
  const displayMode = contactDisplay ?? (contactIcons ? "icons-text" : "text");
  const showIcons = displayMode !== "text";
  const resolved = contactLayout === "template" ? layout : contactLayout;
  return (
    <ul
      className={
        resolved === "inline"
          ? `resume-contact-inline flex flex-wrap gap-x-(--r-inline-gap) gap-y-[0.2em] ${className}`
          : `space-y-[0.3em] break-words ${className}`
      }
    >
      {items.map(({ key, kind, value }) => {
        const href = contactHref(kind, value);
        const isLink =
          kind !== "email" && kind !== "phone" && kind !== "location";
        const iconOnly =
          displayMode === "icons-only" ||
          (displayMode === "links-icons" && isLink);
        const content = iconOnly ? (
          <span className="inline-flex items-center" title={value}>
            <ContactIcon kind={kind} />
            <span className="sr-only">{value}</span>
          </span>
        ) : (
          <span className="inline-flex items-center gap-[0.35em]">
            {showIcons && <ContactIcon kind={kind} />}
            <span>{value}</span>
          </span>
        );
        return (
          <li
            key={key}
            className={
              resolved === "inline" ? "inline-flex items-center" : undefined
            }
          >
            {href && !decorative ? (
              <a
                href={href}
                rel="nofollow"
                aria-label={iconOnly ? `${kind}: ${value}` : undefined}
                title={iconOnly ? value : undefined}
                className="hover:underline"
              >
                {content}
              </a>
            ) : (
              content
            )}
          </li>
        );
      })}
    </ul>
  );
}

export type EntryLayout = "split" | "stacked" | "dated" | "timeline";
export type SkillsVariant =
  | "rows"
  | "stacked"
  | "tags"
  | "single-line"
  | "bullets"
  | "bullet-line"
  | "grid";

/**
 * One wrapping line where every item carries a bullet marker, so bullets and
 * the single-line layout combine. Items may carry a bold group name.
 */
function BulletLine({
  items,
}: {
  items: { key: string; name: string; text: string }[];
}) {
  return (
    <div className="flex flex-wrap items-baseline gap-x-[0.9em] gap-y-[0.2em]">
      {items.map((item) => (
        <span
          key={item.key}
          className="inline-flex items-baseline gap-x-[0.45em]"
        >
          <span aria-hidden className="text-(--r-muted)">
            •
          </span>
          <span>
            {item.name && <span className="font-semibold">{item.name}: </span>}
            {item.text}
          </span>
        </span>
      ))}
    </div>
  );
}

const SUBTITLE_CLASS: Record<StyleOptions["subtitleStyle"], string> = {
  normal: "",
  italic: "italic",
  bold: "font-semibold",
};

/**
 * Applies the user's title-order choice to sections where the subtitle is an
 * organization (experience and education). Never leaves the title empty.
 */
function ordered(
  entry: DisplayEntry,
  style: StyleOptions,
  swappable: boolean,
): DisplayEntry {
  if (swappable && style.titleOrder === "org-first" && entry.subtitle) {
    return { ...entry, title: entry.subtitle, subtitle: entry.title };
  }
  return entry;
}

function EntryTitle({
  entry,
  style,
}: {
  entry: DisplayEntry;
  style: StyleOptions;
}) {
  const subCls = SUBTITLE_CLASS[style.subtitleStyle];
  const inlineOrg = style.orgPlacement === "beside" && entry.subtitle;
  const inlineLoc = style.locationPlacement === "inline" && entry.location;

  if (inlineOrg || inlineLoc) {
    return (
      <H3>
        <span className="font-semibold">{entry.title}</span>
        {inlineOrg && (
          <span className={`text-(--r-muted) ${subCls}`}>
            , {entry.subtitle}
          </span>
        )}
        {inlineLoc && (
          <span className={`text-(--r-muted) ${subCls}`}>
            {" "}
            · {entry.location}
          </span>
        )}
      </H3>
    );
  }
  return <H3 className="font-semibold">{entry.title}</H3>;
}

function EntryDetails({
  entry,
  style,
}: {
  entry: DisplayEntry;
  style: StyleOptions;
}) {
  const subCls = SUBTITLE_CLASS[style.subtitleStyle];
  const meta = [
    style.orgPlacement === "beside" ? "" : entry.subtitle,
    style.locationPlacement === "inline" ? "" : entry.location,
  ]
    .filter(Boolean)
    .join(", ");
  return (
    <>
      {meta && <p className={`text-(--r-muted) ${subCls}`}>{meta}</p>}
      {entry.link && (
        <p className="text-[0.92em] text-(--accent) break-all">{entry.link}</p>
      )}
      <RichText text={entry.description} />
    </>
  );
}

function DateText({ date, block }: { date: string; block?: boolean }) {
  if (!date) return null;
  return block ? (
    <p className="text-[0.92em] text-(--r-muted) tabular-nums">{date}</p>
  ) : (
    <span className="shrink-0 text-[0.92em] text-(--r-muted) tabular-nums">
      {date}
    </span>
  );
}

/** Title with the date at the right, or underneath when `below` is set. */
function TitleRow({
  entry,
  style,
  below,
}: {
  entry: DisplayEntry;
  style: StyleOptions;
  below?: boolean;
}) {
  if (below) {
    return (
      <>
        <EntryTitle entry={entry} style={style} />
        <DateText date={entry.date} block />
      </>
    );
  }
  return (
    <div className="flex items-baseline justify-between gap-[1em]">
      <EntryTitle entry={entry} style={style} />
      <DateText date={entry.date} />
    </div>
  );
}

function Entry({
  entry: raw,
  layout,
  style,
  swappable,
}: {
  entry: DisplayEntry;
  layout: EntryLayout;
  style: StyleOptions;
  swappable: boolean;
}) {
  const entry = ordered(raw, style, swappable);
  switch (layout) {
    case "dated":
      // Dates get their own column; DatedGrid keeps other sections aligned to it.
      return (
        <article className="grid break-inside-avoid grid-cols-[19%_1fr] gap-x-[5mm]">
          <p className="pt-[0.1em] text-[0.92em] text-(--r-muted) tabular-nums">
            {entry.date}
          </p>
          <div>
            <EntryTitle entry={entry} style={style} />
            <EntryDetails entry={entry} style={style} />
          </div>
        </article>
      );
    case "timeline":
      return (
        <article className="relative break-inside-avoid">
          <span
            className="absolute top-[0.32em] -left-[calc(1.5em+0.75px)] size-[0.8em] rounded-full border-[2.5px] border-white bg-(--accent)"
            aria-hidden
          />
          <TitleRow
            entry={entry}
            style={style}
            below={style.datePlacement === "below"}
          />
          <EntryDetails entry={entry} style={style} />
        </article>
      );
    default:
      return (
        <article className="break-inside-avoid">
          <TitleRow entry={entry} style={style} below={layout === "stacked"} />
          <EntryDetails entry={entry} style={style} />
        </article>
      );
  }
}

/** Two-column grid matching the "dated" entry layout, for non-entry sections. */
export function DatedGrid({ children }: { children: ReactNode }) {
  return (
    <div className="grid grid-cols-[19%_1fr] gap-x-[5mm]">
      <div />
      <div>{children}</div>
    </div>
  );
}

const SKILL_SEP: Record<StyleOptions["skillsSeparator"], string> = {
  comma: ", ",
  dot: " · ",
  bar: " | ",
};

export function SkillsList({
  resume,
  variant,
}: {
  resume: Resume;
  variant: SkillsVariant;
}) {
  const skills = resume.sections.skills;
  const sep = SKILL_SEP[resume.design.style.skillsSeparator];
  const showGroups = resume.design.style.skillsShowGroups ?? true;

  if (!showGroups) {
    const allSkills = skills.flatMap((s) => {
      const kws = splitKeywords(s.keywords);
      if (kws.length > 0) return kws;
      return s.name ? [s.name] : [];
    });

    if (variant === "bullets") {
      return (
        <ul className="list-disc space-y-[0.2em] pl-[1.15em] marker:text-(--r-muted)">
          {allSkills.map((k, idx) => (
            <li key={`${k}-${idx}`}>{k}</li>
          ))}
        </ul>
      );
    }

    if (variant === "tags") {
      return (
        <ul className="flex flex-wrap gap-[calc(var(--r-inline-gap)*0.45)]">
          {allSkills.map((k, idx) => (
            <li
              key={`${k}-${idx}`}
              className="rounded-[0.3em] bg-(--accent-soft) px-[0.5em] py-[0.05em] text-[0.92em]"
            >
              {k}
            </li>
          ))}
        </ul>
      );
    }

    if (variant === "grid") {
      return (
        <ul className="grid grid-cols-2 gap-x-(--r-inline-gap) gap-y-[0.25em]">
          {allSkills.map((k, idx) => (
            <li key={`${k}-${idx}`}>{k}</li>
          ))}
        </ul>
      );
    }

    if (variant === "bullet-line") {
      return (
        <BulletLine
          items={allSkills.map((k, idx) => ({
            key: `${k}-${idx}`,
            name: "",
            text: k,
          }))}
        />
      );
    }

    return <p>{allSkills.join(sep)}</p>;
  }

  if (variant === "bullet-line") {
    const lineItems = skills.flatMap((s) => {
      const kws = splitKeywords(s.keywords);
      if (s.name && kws.length > 0) {
        return [{ key: s.id, name: s.name, text: kws.join(sep) }];
      }
      if (kws.length > 0) {
        return kws.map((k, idx) => ({
          key: `${s.id}-${idx}`,
          name: "",
          text: k,
        }));
      }
      return s.name ? [{ key: s.id, name: "", text: s.name }] : [];
    });
    return <BulletLine items={lineItems} />;
  }

  if (variant === "single-line") {
    const flatItems = skills.flatMap((s) => {
      const kws = splitKeywords(s.keywords);
      if (s.name && kws.length > 0) {
        return [{ key: s.id, name: s.name, text: kws.join(sep) }];
      }
      if (kws.length > 0) {
        return kws.map((k, idx) => ({
          key: `${s.id}-${idx}`,
          name: "",
          text: k,
        }));
      }
      return s.name ? [{ key: s.id, name: "", text: s.name }] : [];
    });

    return (
      <div className="flex flex-wrap items-baseline gap-x-(--r-inline-gap) gap-y-[0.2em]">
        {flatItems.map((item, i) => (
          <span
            key={item.key}
            className="inline-flex items-baseline gap-x-(--r-inline-gap)"
          >
            {i > 0 && (
              <span className="opacity-45" aria-hidden>
                {sep.trim()}
              </span>
            )}
            <span>
              {item.name && (
                <span className="font-semibold">{item.name}: </span>
              )}
              {item.text}
            </span>
          </span>
        ))}
      </div>
    );
  }

  if (variant === "bullets") {
    const bulletItems = skills.flatMap((s) => {
      const kws = splitKeywords(s.keywords);
      if (s.name && kws.length > 0) {
        return [{ key: s.id, name: s.name, text: kws.join(sep) }];
      }
      if (kws.length > 0) {
        return kws.map((k, idx) => ({
          key: `${s.id}-${idx}`,
          name: "",
          text: k,
        }));
      }
      return s.name ? [{ key: s.id, name: "", text: s.name }] : [];
    });

    return (
      <ul className="list-disc space-y-[0.2em] pl-[1.15em] marker:text-(--r-muted)">
        {bulletItems.map((item) => (
          <li key={item.key}>
            {item.name && <span className="font-semibold">{item.name}: </span>}
            {item.text}
          </li>
        ))}
      </ul>
    );
  }

  if (variant === "grid") {
    return (
      <dl className="grid grid-cols-2 gap-x-(--r-inline-gap) gap-y-[0.55em]">
        {skills.map((s) => (
          <div key={s.id}>
            {s.name && <dt className="font-semibold">{s.name}</dt>}
            <dd className="text-(--r-muted)">
              {splitKeywords(s.keywords).join(sep)}
            </dd>
          </div>
        ))}
      </dl>
    );
  }

  if (variant === "rows") {
    return (
      <dl className="space-y-[0.25em]">
        {skills.map((s) => (
          <div key={s.id} className="flex gap-(--r-inline-gap)">
            {s.name && <dt className="shrink-0 font-semibold">{s.name}:</dt>}
            <dd>{splitKeywords(s.keywords).join(sep)}</dd>
          </div>
        ))}
      </dl>
    );
  }

  if (variant === "tags") {
    return (
      <dl className="space-y-[0.55em]">
        {skills.map((s) => (
          <div key={s.id} className="flex items-baseline gap-(--r-inline-gap)">
            {s.name && (
              <dt className="w-[6.5em] shrink-0 font-semibold">{s.name}</dt>
            )}
            <dd>
              <ul className="flex flex-wrap gap-[calc(var(--r-inline-gap)*0.45)]">
                {splitKeywords(s.keywords).map((k) => (
                  <li
                    key={k}
                    className="rounded-[0.3em] bg-(--accent-soft) px-[0.5em] py-[0.05em] text-[0.92em]"
                  >
                    {k}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    );
  }

  return (
    <dl className="space-y-[0.6em]">
      {skills.map((s) => (
        <div key={s.id}>
          {s.name && <dt className="font-semibold">{s.name}</dt>}
          <dd>{splitKeywords(s.keywords).join(sep)}</dd>
        </div>
      ))}
    </dl>
  );
}

export function LanguagesList({ resume }: { resume: Resume }) {
  const languages = resume.sections.languages;
  const layout = resume.design.style.languagesLayout;

  if (layout === "inline") {
    return (
      <div className="flex flex-wrap items-baseline gap-x-(--r-inline-gap) gap-y-[0.2em]">
        {languages.map((l, i) => (
          <span
            key={l.id}
            className="inline-flex items-baseline gap-x-(--r-inline-gap)"
          >
            {i > 0 && (
              <span className="opacity-45" aria-hidden>
                ·
              </span>
            )}
            <span>
              <span className="font-semibold">{l.name}</span>
              {l.level && <span className="opacity-80"> ({l.level})</span>}
            </span>
          </span>
        ))}
      </div>
    );
  }

  if (layout === "bullets") {
    return (
      <ul className="list-disc space-y-[0.2em] pl-[1.15em] marker:text-(--r-muted)">
        {languages.map((l) => (
          <li key={l.id}>
            <span className="font-semibold">{l.name}</span>
            {l.level && <span className="opacity-80"> – {l.level}</span>}
          </li>
        ))}
      </ul>
    );
  }

  if (layout === "tags") {
    return (
      <ul className="flex flex-wrap gap-[calc(var(--r-inline-gap)*0.45)]">
        {languages.map((l) => (
          <li
            key={l.id}
            className="rounded-[0.3em] bg-(--accent-soft) px-[0.5em] py-[0.05em] text-[0.92em]"
          >
            <span className="font-semibold">{l.name}</span>
            {l.level && <span className="opacity-80"> · {l.level}</span>}
          </li>
        ))}
      </ul>
    );
  }

  return (
    <ul className="space-y-[0.2em]">
      {languages.map((l) => (
        <li key={l.id}>
          <span className="font-semibold">{l.name}</span>
          {l.level && <span className="opacity-80"> – {l.level}</span>}
        </li>
      ))}
    </ul>
  );
}

const SKILLS_OVERRIDE: Record<
  StyleOptions["skillsLayout"],
  SkillsVariant | null
> = {
  template: null,
  "single-line": "single-line",
  bullets: "bullets",
  "bullet-line": "bullet-line",
  inline: "rows",
  block: "stacked",
  tags: "tags",
  grid: "grid",
};

export interface BodyOptions {
  /** Narrow-column mode: dates stack under titles, one skill group per block. */
  compact?: boolean;
  /** Overrides how list entries are laid out (defaults follow `compact`). */
  entries?: EntryLayout;
  /** Overrides how skills are listed (defaults follow `compact`). */
  skills?: SkillsVariant;
}

/** Renders the body of one section. */
export function SectionBody({
  resume,
  sectionKey,
  compact = false,
  entries,
  skills,
}: { resume: Resume; sectionKey: SectionKey } & BodyOptions) {
  const style = resume.design.style;
  switch (sectionKey) {
    case "summary":
      return <RichText text={resume.basics.summary} className="mt-0" />;
    case "skills": {
      const variant =
        SKILLS_OVERRIDE[style.skillsLayout] ??
        skills ??
        (compact ? "stacked" : "rows");
      return <SkillsList resume={resume} variant={variant} />;
    }
    case "languages":
      return <LanguagesList resume={resume} />;
    default: {
      let layout = entries ?? (compact ? "stacked" : "split");
      // The date option re-lays out ordinary entries; date-column and
      // timeline templates keep their structure (timeline honors "below").
      if (layout === "split" || layout === "stacked") {
        if (style.datePlacement === "right") layout = "split";
        if (style.datePlacement === "below") layout = "stacked";
      }
      return (
        <div
          className={
            layout === "timeline"
              ? "ml-[0.3em] space-y-(--r-entry-gap) border-l-[1.5px] border-(--accent)/25 pl-[1.1em]"
              : "space-y-(--r-entry-gap)"
          }
        >
          {(isCustomKey(sectionKey)
            ? customDisplayEntries(resume, customIdOf(sectionKey))
            : displayEntries(resume, sectionKey)
          ).map((entry) => (
            <Entry
              key={entry.id}
              entry={entry}
              layout={layout}
              style={style}
              swappable={
                sectionKey === "experience" || sectionKey === "education"
              }
            />
          ))}
        </div>
      );
    }
  }
}

export function Section({
  resume,
  sectionKey,
  Heading,
  ...options
}: {
  resume: Resume;
  sectionKey: SectionKey;
  Heading: HeadingComponent;
} & BodyOptions) {
  return (
    <section>
      <Heading>{resume.sectionMeta[sectionKey].title}</Heading>
      <SectionBody resume={resume} sectionKey={sectionKey} {...options} />
    </section>
  );
}

/** First letters of the first and last word of a name, for monogram marks. */
export function initials(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return "";
  const first = words[0][0];
  const last = words.length > 1 ? words[words.length - 1][0] : "";
  return (first + last).toUpperCase();
}
