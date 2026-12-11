import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import type { KeyboardEvent, PointerEvent } from "react";

const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";
/** Distance from the scroll container's edge at which a drag starts scrolling it. */
const SCROLL_EDGE = 56;
const SCROLL_STEP = 14;

interface Drag {
  id: string;
  /** Pointer distance from the row's top edge when it was picked up. */
  grab: number;
  clientY: number;
  scroller: HTMLElement | null;
  frame: number;
  release: () => void;
}

interface SortState {
  list: HTMLElement | null;
  rows: Map<string, HTMLElement>;
  order: readonly string[];
  onMove: (index: number, delta: -1 | 1) => void;
  drag: Drag | null;
  /** Row positions captured just before a move, so the rows can slide from them. */
  before: Map<string, number> | null;
  refocus: string | null;
}

function stillMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function scrollParent(el: HTMLElement): HTMLElement | null {
  for (let node = el.parentElement; node; node = node.parentElement) {
    const { overflowY } = getComputedStyle(node);
    if (overflowY === "auto" || overflowY === "scroll") return node;
  }
  return null;
}

/** Viewport y of the list's padding box, which a row's offsetTop is measured from. */
function listTop(list: HTMLElement) {
  return list.getBoundingClientRect().top + list.clientTop;
}

function commit(s: SortState, index: number, delta: -1 | 1) {
  const tops = new Map<string, number>();
  s.rows.forEach((row, id) => tops.set(id, row.getBoundingClientRect().top));
  s.before = tops;
  s.onMove(index, delta);
}

/** Keeps the dragged row under the pointer, inside the list's bounds. */
function place(s: SortState) {
  const row = s.drag && s.rows.get(s.drag.id);
  if (!s.drag || !s.list || !row) return;
  const offset = s.drag.clientY - s.drag.grab - listTop(s.list) - row.offsetTop;
  const min = -row.offsetTop;
  const max = s.list.clientHeight - row.offsetTop - row.offsetHeight;
  row.style.transform = `translateY(${Math.min(max, Math.max(min, offset))}px)`;
}

/** Swaps the dragged row with a neighbour once the pointer crosses that neighbour's middle. */
function follow(s: SortState) {
  if (!s.drag || !s.list) return;
  // Wait for the previous swap to render before measuring again.
  if (!s.before) {
    const index = s.order.indexOf(s.drag.id);
    const y = s.drag.clientY - listTop(s.list);
    const prev = index > 0 ? s.rows.get(s.order[index - 1]) : undefined;
    const next =
      index < s.order.length - 1 ? s.rows.get(s.order[index + 1]) : undefined;
    if (prev && y < prev.offsetTop + prev.offsetHeight / 2)
      commit(s, index, -1);
    else if (next && y > next.offsetTop + next.offsetHeight / 2)
      commit(s, index, 1);
  }
  place(s);
}

/** Scrolls the panel while a row is held near its top or bottom edge. */
function autoScroll(s: SortState) {
  const drag = s.drag;
  if (!drag) return;
  if (drag.scroller) {
    const box = drag.scroller.getBoundingClientRect();
    const over =
      drag.clientY < box.top + SCROLL_EDGE
        ? drag.clientY - (box.top + SCROLL_EDGE)
        : drag.clientY > box.bottom - SCROLL_EDGE
          ? drag.clientY - (box.bottom - SCROLL_EDGE)
          : 0;
    if (over) {
      const step = (over / SCROLL_EDGE) * SCROLL_STEP;
      drag.scroller.scrollTop += Math.max(
        -SCROLL_STEP,
        Math.min(SCROLL_STEP, step),
      );
      follow(s);
    }
  }
  drag.frame = requestAnimationFrame(() => autoScroll(s));
}

/** Slides every row except the dragged one from where it was to where it now is. */
function slide(s: SortState) {
  const tops = s.before;
  s.before = null;
  if (tops) {
    const still = stillMotion();
    s.rows.forEach((row, id) => {
      const top = tops.get(id);
      if (id === s.drag?.id || top === undefined) return;
      row.getAnimations().forEach((a) => a.cancel());
      const delta = top - row.getBoundingClientRect().top;
      if (delta && !still) {
        row.animate(
          [{ transform: `translateY(${delta}px)` }, { transform: "none" }],
          {
            duration: 200,
            easing: EASE,
          },
        );
      }
    });
  }
  place(s);
  // React may re-insert the moved row's node, which drops focus from its handle.
  const id = s.refocus;
  s.refocus = null;
  if (id)
    s.rows.get(id)?.querySelector<HTMLElement>("[data-sort-handle]")?.focus();
}

export interface SortHandleProps {
  "data-sort-handle": "";
  "data-dragging"?: true;
  "aria-describedby": string;
  onPointerDown: (e: PointerEvent<HTMLElement>) => void;
  onKeyDown: (e: KeyboardEvent<HTMLElement>) => void;
}

/**
 * Drag and keyboard reordering for a vertical list. The held row follows the
 * pointer while its neighbours slide out of the way; a focused handle moves its
 * row with the up and down arrow keys. `onMove` swaps the row at `index` with
 * the one `delta` away. The list element must be positioned (`relative`).
 */
export function useSortable({
  ids,
  labelOf,
  onMove,
}: {
  ids: readonly string[];
  labelOf: (id: string) => string;
  onMove: (index: number, delta: -1 | 1) => void;
}) {
  const hintId = useId();
  const state = useRef<SortState>({
    list: null,
    rows: new Map(),
    order: ids,
    onMove,
    drag: null,
    before: null,
    refocus: null,
  });
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [announcement, setAnnouncement] = useState("");
  const orderKey = ids.join("\n");

  useLayoutEffect(() => {
    state.current.order = ids;
    state.current.onMove = onMove;
  });

  useLayoutEffect(() => {
    slide(state.current);
  }, [orderKey]);

  const end = () => {
    const s = state.current;
    const drag = s.drag;
    if (!drag) return;
    cancelAnimationFrame(drag.frame);
    drag.release();
    s.drag = null;
    s.before = null;
    const row = s.rows.get(drag.id);
    if (row) {
      const from = row.style.transform;
      row.style.transform = "";
      if (from && !stillMotion()) {
        row.animate([{ transform: from }, { transform: "none" }], {
          duration: 180,
          easing: EASE,
        });
      }
    }
    delete document.documentElement.dataset.sorting;
    setDraggingId(null);
  };

  useEffect(() => {
    const s = state.current;
    return () => {
      s.drag?.release();
      delete document.documentElement.dataset.sorting;
    };
  }, []);

  const attachList = (el: HTMLElement | null) => {
    state.current.list = el;
  };

  const attachRow = (id: string) => (el: HTMLElement | null) => {
    if (el) state.current.rows.set(id, el);
    else state.current.rows.delete(id);
  };

  const handleProps = (id: string): SortHandleProps => ({
    "data-sort-handle": "",
    "data-dragging": draggingId === id || undefined,
    "aria-describedby": hintId,
    onPointerDown: (e) => {
      const s = state.current;
      const row = s.rows.get(id);
      if (e.button !== 0 || s.drag || !s.list || !row) return;
      e.preventDefault();
      // Listen on the window: a swap can re-insert this row's node, which would
      // drop pointer capture held by the handle.
      const pointerId = e.pointerId;
      const move = (ev: globalThis.PointerEvent) => {
        if (ev.pointerId !== pointerId || !s.drag) return;
        s.drag.clientY = ev.clientY;
        follow(s);
      };
      const stop = (ev: globalThis.PointerEvent) => {
        if (ev.pointerId === pointerId) end();
      };
      window.addEventListener("pointermove", move);
      window.addEventListener("pointerup", stop);
      window.addEventListener("pointercancel", stop);
      row.getAnimations().forEach((a) => a.cancel());
      s.drag = {
        id,
        grab: e.clientY - listTop(s.list) - row.offsetTop,
        clientY: e.clientY,
        scroller: scrollParent(s.list),
        frame: 0,
        release: () => {
          window.removeEventListener("pointermove", move);
          window.removeEventListener("pointerup", stop);
          window.removeEventListener("pointercancel", stop);
        },
      };
      document.documentElement.dataset.sorting = "";
      setDraggingId(id);
      autoScroll(s);
    },
    onKeyDown: (e) => {
      const delta = e.key === "ArrowUp" ? -1 : e.key === "ArrowDown" ? 1 : 0;
      if (!delta) return;
      e.preventDefault();
      const s = state.current;
      if (s.drag || s.before) return;
      const index = s.order.indexOf(id);
      const target = index + delta;
      const label = labelOf(id);
      if (target < 0 || target >= s.order.length) {
        setAnnouncement(`${label} is already ${delta < 0 ? "first" : "last"}.`);
        return;
      }
      s.refocus = id;
      commit(s, index, delta);
      setAnnouncement(
        `${label} moved to position ${target + 1} of ${s.order.length}.`,
      );
    },
  });

  return {
    hintId,
    announcement,
    draggingId,
    attachList,
    attachRow,
    handleProps,
  };
}

/** Screen-reader instructions and move announcements for one sortable list. */
export function SortStatus({
  hintId,
  announcement,
}: {
  hintId: string;
  announcement: string;
}) {
  return (
    <>
      <span id={hintId} className="sr-only">
        Drag to reorder, or press the up and down arrow keys.
      </span>
      <span className="sr-only" role="status" aria-live="polite">
        {announcement}
      </span>
    </>
  );
}
