import { useDeferredValue, useMemo, useState } from "react";
import { ArrowRight, Search, X } from "@/folio/components/icons";
import { ResumeThumbnail } from "@/folio/components/resume/resume-thumbnail";
import {
  TEMPLATE_CATEGORIES,
  TEMPLATES,
  type TemplateInfo,
} from "@/folio/components/resume/templates/registry";
import { SpecimenPointerLeft } from "@/folio/components/site/editorial-arrows";
import { UseTemplateButton } from "@/folio/components/use-template-button";
import { sampleWithDesign } from "@/folio/lib/resume/sample";
import type { TemplateCategory } from "@/folio/lib/resume/types";

function matchesQuery(template: TemplateInfo, tokens: string[]): boolean {
  if (tokens.length === 0) return true;
  const haystack =
    `${template.name} ${template.id} ${template.category} ${template.layout} ${template.description}`.toLowerCase();
  return tokens.every((token) => haystack.includes(token));
}

export function TemplateGallery() {
  const [category, setCategory] = useState<"all" | TemplateCategory>("all");
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);

  const tokens = useMemo(
    () => deferredQuery.trim().toLowerCase().split(/\s+/).filter(Boolean),
    [deferredQuery],
  );

  const queryMatches = useMemo(
    () => TEMPLATES.filter((t) => matchesQuery(t, tokens)),
    [tokens],
  );

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: queryMatches.length };
    for (const t of queryMatches) {
      counts[t.category] = (counts[t.category] ?? 0) + 1;
    }
    return counts;
  }, [queryMatches]);

  const visible = useMemo(
    () =>
      category === "all"
        ? queryMatches
        : queryMatches.filter((t) => t.category === category),
    [queryMatches, category],
  );

  const isFiltering = tokens.length > 0 || category !== "all";

  return (
    <>
      <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div
          className="flex flex-wrap items-center gap-2"
          role="group"
          aria-label="Filter templates by style"
        >
          {TEMPLATE_CATEGORIES.map((cat) => {
            const active = category === cat.id;
            const count = categoryCounts[cat.id] ?? 0;
            return (
              <button
                key={cat.id}
                type="button"
                aria-pressed={active}
                onClick={() => setCategory(cat.id)}
                className={`inline-flex h-9 items-center gap-2 rounded-md border px-3.5 text-sm font-medium transition-colors duration-150 ${
                  active
                    ? "border-ink bg-ink text-paper"
                    : "border-line-strong bg-surface text-ink-muted hover:border-ink hover:text-ink"
                }`}
              >
                <span>{cat.label}</span>
                <span
                  className={`font-mono text-xs tabular-nums ${active ? "opacity-75" : "opacity-60"}`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-72">
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-ink-muted" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Escape" && query) {
                setQuery("");
              }
            }}
            placeholder="Search templates..."
            aria-label="Search templates by name, layout, or style"
            className="h-9 w-full rounded-md border border-line-strong bg-surface pr-8 pl-9 text-sm text-ink placeholder:text-ink-muted transition-colors duration-150 focus:border-ink focus:outline-none"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute top-1/2 right-2 inline-flex size-5 -translate-y-1/2 items-center justify-center rounded text-ink-muted transition-colors hover:text-ink"
            >
              <X className="size-3.5" />
            </button>
          ) : null}
        </div>
      </div>

      {visible.length === 0 ? (
        <div className="mt-10 flex flex-col items-center justify-center border border-line bg-surface px-6 py-16 text-center">
          <p className="text-base font-medium text-ink">
            No templates match &ldquo;{deferredQuery.trim()}&rdquo;
            {category !== "all" ? ` in ${category}` : ""}.
          </p>
          <p className="mt-1.5 text-sm text-ink-muted">
            Try searching by name (e.g. Meridian), layout (e.g. sidebar, two
            columns), or style.
          </p>
          {isFiltering ? (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setCategory("all");
              }}
              className="mt-5 inline-flex h-9 items-center rounded-md border border-line-strong bg-paper px-3.5 text-sm font-medium text-ink transition-colors hover:border-ink"
            >
              Reset search &amp; filters
            </button>
          ) : null}
        </div>
      ) : (
        <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((t, index) => {
            const design = { template: t.id, ...t.showcase };
            return (
              <li
                key={t.id}
                className="flex flex-col border border-line bg-surface transition-colors duration-150 hover:border-line-strong"
              >
                <div className="group relative flex justify-center border-b border-line bg-paper-deep p-6">
                  <ResumeThumbnail
                    resume={sampleWithDesign(design)}
                    width={260}
                    className="border border-line-strong transition-transform duration-200 group-hover:-translate-y-1"
                  />
                  {/* Proofreader callout on the first card of the unfiltered library */}
                  {!isFiltering && index === 0 ? (
                    <div className="pointer-events-none absolute top-2 right-2 z-10 hidden flex-col items-end sm:flex">
                      <span className="rotate-2 rounded-md border border-line-strong bg-surface px-2.5 py-1 font-display text-xs italic text-ink shadow-[0_8px_18px_-8px_rgba(29,27,24,0.22)]">
                        Unsure? Start here
                      </span>
                      <SpecimenPointerLeft className="mt-0.5 mr-5 h-7 w-13 text-accent" />
                    </div>
                  ) : null}
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-baseline justify-between gap-3">
                    <h2 className="text-lg font-semibold tracking-tight text-ink">
                      {t.name}
                    </h2>
                    <span className="font-mono text-[0.7rem] tracking-[0.06em] text-ink-muted uppercase">
                      {t.layout}
                    </span>
                  </div>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-muted">
                    {t.description}
                  </p>
                  <UseTemplateButton
                    design={design}
                    className="mt-5 inline-flex h-10 items-center justify-center gap-2 self-start rounded-md bg-ink px-4 text-sm font-medium text-paper transition-colors duration-150 hover:bg-accent"
                  >
                    Use {t.name}
                    <ArrowRight className="size-4" />
                  </UseTemplateButton>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </>
  );
}
