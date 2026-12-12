export interface PageSlice {
  startY: number;
  endY: number;
  topPad: number;
}

export function mmToPx(mm: number) {
  return Math.round((mm / 25.4) * 96);
}

/**
 * Splits a tall rendered resume into clean per-page vertical slices that
 * respect the user's top/bottom margin and avoid slicing headings or lines
 * across a page boundary.
 */
export function computePageSlices(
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
