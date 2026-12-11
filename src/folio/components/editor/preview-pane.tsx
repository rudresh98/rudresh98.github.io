import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Minus, Plus } from "@/folio/components/icons";
import { ResumeDocument } from "@/folio/components/resume/resume-document";
import { DEFAULT_METRICS, getPaper } from "@/folio/lib/resume/design-options";
import type { Resume } from "@/folio/lib/resume/types";

const GUTTER = 32;

// Crop marks sit 12px outside the sheet's corners, in the proofing table.
const CROP_MARKS = [
  {
    corner: "tl",
    style: { top: -12, left: -12, borderTopWidth: 1, borderLeftWidth: 1 },
  },
  {
    corner: "tr",
    style: { top: -12, right: -12, borderTopWidth: 1, borderRightWidth: 1 },
  },
  {
    corner: "bl",
    style: { bottom: -12, left: -12, borderBottomWidth: 1, borderLeftWidth: 1 },
  },
  {
    corner: "br",
    style: {
      bottom: -12,
      right: -12,
      borderBottomWidth: 1,
      borderRightWidth: 1,
    },
  },
] as const;

const MIN_ZOOM = 0.25;
const MAX_ZOOM = 2;
const STEP = 0.1;

type Zoom = "fit-width" | "fit-page" | number;

interface PageSlice {
  startY: number;
  endY: number;
  topPad: number;
}

function clamp(value: number) {
  return Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, value));
}

function mmToPx(mm: number) {
  return Math.round((mm / 25.4) * 96);
}

/**
 * Splits a tall rendered resume into clean per-page vertical slices that
 * respect the user's top/bottom margin and avoid slicing headings or lines
 * across a page boundary.
 */
function computePageSlices(
  pageEl: HTMLElement,
  pageWidthPx: number,
  pageHeightPx: number,
  marginYPx: number,
): PageSlice[] {
  const totalHeight = pageEl.offsetHeight;
  if (totalHeight <= pageHeightPx + 1) {
    return [{ startY: 0, endY: pageHeightPx, topPad: 0 }];
  }

  const pageRect = pageEl.getBoundingClientRect();
  const invScale = pageRect.width > 0 ? pageWidthPx / pageRect.width : 1;

  // Measure atomic blocks that should not be sliced in half across pages.
  const blockNodes = pageEl.querySelectorAll<HTMLElement>(
    "h1, h2, h3, li, p, article, section > div, header",
  );
  const blocks: Array<{ top: number; bottom: number; isHeading: boolean }> = [];
  for (const el of blockNodes) {
    const r = el.getBoundingClientRect();
    if (r.height <= 0) continue;
    blocks.push({
      top: (r.top - pageRect.top) * invScale,
      bottom: (r.bottom - pageRect.top) * invScale,
      isHeading:
        el.tagName === "H1" || el.tagName === "H2" || el.tagName === "H3",
    });
  }

  const safeMargin = Math.max(
    16,
    Math.min(marginYPx, Math.floor(pageHeightPx * 0.25)),
  );
  const slices: PageSlice[] = [];
  let startY = 0;

  while (startY < totalHeight - 2 && slices.length < 12) {
    const isFirst = slices.length === 0;
    const topPad = isFirst ? 0 : safeMargin;
    const usableHeight = pageHeightPx - topPad - safeMargin;
    const rawCut = startY + usableHeight;

    if (rawCut >= totalHeight - 2) {
      slices.push({ startY, endY: totalHeight, topPad });
      break;
    }

    // Pull the cut upward so no block is sliced in half, and no heading is
    // left orphaned at the bottom of the page.
    let cut = rawCut;
    for (const b of blocks) {
      if (b.top < cut && b.bottom > cut && b.top > startY + 24) {
        cut = Math.min(cut, b.top - 2);
      }
    }
    for (const b of blocks) {
      if (
        b.isHeading &&
        b.top > startY + 24 &&
        b.bottom <= cut &&
        cut - b.bottom < 44
      ) {
        cut = Math.min(cut, b.top - 2);
      }
    }

    if (cut <= startY + 24) {
      cut = rawCut;
    }

    slices.push({ startY, endY: cut, topPad });
    startY = cut;
  }

  return slices.length > 0
    ? slices
    : [{ startY: 0, endY: pageHeightPx, topPad: 0 }];
}

/**
 * Shows the resume at true paper size on a drafting surface, with a docked
 * bottom status & zoom bar (no floating blurred overlays).
 */
export function PreviewPane({ resume }: { resume: Resume }) {
  const paneRef = useRef<HTMLDivElement>(null);
  const pageRef = useRef<HTMLDivElement>(null);
  const [pane, setPane] = useState({ width: 0, height: 0 });
  const [zoom, setZoom] = useState<Zoom>("fit-width");
  const paper = getPaper(resume.design.paper);
  const marginY = resume.design.metrics?.marginY ?? DEFAULT_METRICS.marginY;
  const marginYPx = mmToPx(marginY);
  const [slices, setSlices] = useState<PageSlice[]>([
    { startY: 0, endY: paper.heightPx, topPad: 0 },
  ]);
  const [isUpdating, setIsUpdating] = useState(false);
  const hasMountedRef = useRef(false);

  useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }
    const startTimer = window.setTimeout(() => {
      setIsUpdating(true);
    }, 0);
    const endTimer = window.setTimeout(() => {
      setIsUpdating(false);
    }, 520);
    return () => {
      window.clearTimeout(startTimer);
      window.clearTimeout(endTimer);
    };
  }, [resume]);

  useLayoutEffect(() => {
    const paneEl = paneRef.current;
    const page = pageRef.current;
    if (!paneEl || !page) return;
    const measure = () => {
      setPane({ width: paneEl.clientWidth, height: paneEl.clientHeight });
      setSlices(
        computePageSlices(page, paper.widthPx, paper.heightPx, marginYPx),
      );
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(paneEl);
    observer.observe(page);
    return () => observer.disconnect();
  }, [resume, paper.widthPx, paper.heightPx, marginYPx]);

  const fitWidth = clamp((pane.width - GUTTER * 2) / paper.widthPx);
  const fitPage = clamp(
    Math.min(fitWidth, (pane.height - GUTTER * 2) / paper.heightPx),
  );
  const scale = !pane.width
    ? 0
    : zoom === "fit-width"
      ? fitWidth
      : zoom === "fit-page"
        ? fitPage
        : zoom;

  const zoomBy = (direction: 1 | -1) =>
    setZoom(clamp(Math.round((scale + direction * STEP) * 10) / 10));

  const pages = slices.length;

  return (
    <div className="flex h-full flex-col">
      <div
        ref={paneRef}
        className="min-h-0 flex-1 overflow-auto bg-paper-deep"
        style={{
          backgroundImage:
            "radial-gradient(circle, color-mix(in oklab, var(--color-ink) 13%, transparent) 1px, transparent 1px)",
          backgroundSize: "20px 20px",
        }}
        aria-label="Resume preview"
        role="region"
      >
        <div
          className="flex w-max min-w-full flex-col items-center gap-8"
          style={{
            padding: `${GUTTER}px`,
            opacity: scale ? 1 : 0,
          }}
        >
          {slices.map((slice, pageIndex) => (
            <div key={pageIndex} className="flex flex-col items-center gap-2">
              {pages > 1 && (
                <div
                  className="flex items-center justify-between font-mono text-[0.6875rem] tracking-[0.08em] text-ink-muted uppercase"
                  style={{ width: paper.widthPx * scale }}
                >
                  <span>
                    Page {pageIndex + 1} of {pages}
                  </span>
                  <span>{paper.label}</span>
                </div>
              )}
              <div
                className="relative shrink-0"
                style={{
                  width: paper.widthPx * scale,
                  height: paper.heightPx * scale,
                }}
              >
                <div
                  className={`relative size-full overflow-hidden bg-white ring-1 ring-line-strong shadow-[0_24px_48px_-20px_rgb(29_27_24/0.34)] transition-[width,height] duration-200 ease-out ${
                    isUpdating ? "pdf-sheet-updating" : ""
                  }`}
                >
                  <div
                    className="absolute inset-x-0 overflow-hidden"
                    style={{
                      top: slice.topPad * scale,
                      height: (slice.endY - slice.startY) * scale,
                    }}
                  >
                    <div
                      ref={pageIndex === 0 ? pageRef : undefined}
                      className="origin-top-left"
                      style={{
                        width: paper.widthPx,
                        transform: `scale(${scale}) translateY(-${slice.startY}px)`,
                      }}
                    >
                      <ResumeDocument resume={resume} />
                    </div>
                  </div>
                  {pages > 1 && (
                    <span
                      aria-hidden
                      className="pointer-events-none absolute right-3 bottom-2 font-mono text-[10px] tracking-[0.06em] text-ink-muted/80"
                    >
                      {pageIndex + 1} / {pages}
                    </span>
                  )}
                </div>
                {/* Printer's crop marks at the four corners of each sheet */}
                {CROP_MARKS.map((mark) => (
                  <span
                    key={mark.corner}
                    aria-hidden
                    className="pointer-events-none absolute size-3 border-solid border-ink"
                    style={mark.style}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Docked bottom canvas status & zoom bar */}
      <div className="flex h-12 shrink-0 items-center justify-between gap-4 border-t border-line bg-surface px-4">
        <div className="flex min-w-0 items-center gap-3 font-mono text-xs text-ink-muted">
          <span className="inline-flex items-center gap-1.5 uppercase">
            <span
              aria-hidden
              className={`size-1.5 rounded-full transition-transform duration-200 ${
                isUpdating ? "scale-150 bg-accent" : "scale-100 bg-ink/40"
              }`}
            />
            {paper.label}
          </span>
          <span className="h-3.5 w-px bg-line" aria-hidden />
          <span className={pages > 1 ? "font-medium text-accent" : "text-ink"}>
            {pages} {pages === 1 ? "PAGE" : "PAGES"}
          </span>
          <span
            aria-live="polite"
            className={`hidden text-[0.7rem] text-accent transition-opacity duration-200 sm:inline ${
              isUpdating ? "opacity-100" : "opacity-0"
            }`}
          >
            Synced
          </span>
          {pages > 1 && (
            <span className="hidden truncate font-sans text-xs text-ink-muted xl:inline">
              Overflow automatically flows onto page {pages}.
            </span>
          )}
        </div>

        <div
          role="toolbar"
          aria-label="Zoom"
          className="flex items-center gap-1"
        >
          <button
            type="button"
            aria-label="Zoom out"
            title="Zoom out"
            disabled={scale <= MIN_ZOOM}
            onClick={() => zoomBy(-1)}
            className="inline-flex size-8 items-center justify-center rounded-md border border-line bg-paper text-ink-muted transition-colors hover:border-ink hover:text-ink disabled:opacity-30"
          >
            <Minus className="size-3.5" />
          </button>
          <output
            aria-live="polite"
            aria-label="Zoom level"
            className="w-12 text-center font-mono text-xs font-medium text-ink tabular-nums"
          >
            {Math.round(scale * 100)}%
          </output>
          <button
            type="button"
            aria-label="Zoom in"
            title="Zoom in"
            disabled={scale >= MAX_ZOOM}
            onClick={() => zoomBy(1)}
            className="inline-flex size-8 items-center justify-center rounded-md border border-line bg-paper text-ink-muted transition-colors hover:border-ink hover:text-ink disabled:opacity-30"
          >
            <Plus className="size-3.5" />
          </button>
          <span className="mx-1.5 h-4 w-px bg-line" aria-hidden />
          {(
            [
              { id: "fit-width", label: "Fit width" },
              { id: "fit-page", label: "Full page" },
            ] as const
          ).map((option) => (
            <button
              key={option.id}
              type="button"
              aria-pressed={zoom === option.id}
              onClick={() => setZoom(option.id)}
              className="h-8 rounded-md border border-transparent px-2.5 text-xs font-medium text-ink-muted transition-colors hover:text-ink aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-paper"
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
