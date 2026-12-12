import {
  DEFAULT_METRICS,
  FONT_OPTIONS,
  getPaper,
} from "@/folio/lib/resume/design-options";
import {
  computePageSlices,
  mmToPx,
  type PageSlice,
} from "@/folio/lib/resume/pagination";
import type { FontId, Resume } from "@/folio/lib/resume/types";

const PX_TO_PT = 72 / 96; // 0.75

type Rgba = { r: number; g: number; b: number; a: number };
type PdfFontKey =
  | "F1"
  | "F2"
  | "F3"
  | "F4"
  | "F5"
  | "F6"
  | "F7"
  | "F8"
  | "F9"
  | "F10"
  | "F11"
  | "F12";

const PDF_FONTS: Record<PdfFontKey, string> = {
  F1: "Helvetica",
  F2: "Helvetica-Bold",
  F3: "Helvetica-Oblique",
  F4: "Helvetica-BoldOblique",
  F5: "Times-Roman",
  F6: "Times-Bold",
  F7: "Times-Italic",
  F8: "Times-BoldItalic",
  F9: "Courier",
  F10: "Courier-Bold",
  F11: "Courier-Oblique",
  F12: "Courier-BoldOblique",
};

// Windows-1252 / WinAnsi code points for 0x80..0x9F Unicode symbols.
const WIN_ANSI_MAP: Record<number, number> = {
  0x20ac: 0x80,
  0x201a: 0x82,
  0x0192: 0x83,
  0x201e: 0x84,
  0x2026: 0x85,
  0x2020: 0x86,
  0x2021: 0x87,
  0x02c6: 0x88,
  0x2030: 0x89,
  0x0160: 0x8a,
  0x2039: 0x8b,
  0x0152: 0x8c,
  0x017d: 0x8e,
  0x2018: 0x91,
  0x2019: 0x92,
  0x201c: 0x93,
  0x201d: 0x94,
  0x2022: 0x95,
  0x2013: 0x96,
  0x2014: 0x97,
  0x02dc: 0x98,
  0x2122: 0x99,
  0x0161: 0x9a,
  0x203a: 0x9b,
  0x0153: 0x9c,
  0x017e: 0x9e,
  0x0178: 0x9f,
};

function normalizeResumeText(text: string): string {
  return text
    .replace(/\u00a0/g, " ")
    .replace(/[\u200b-\u200d\ufeff]/g, "")
    .replace(/→/g, "->")
    .replace(/←/g, "<-")
    .replace(/✓|✔/g, "v")
    .replace(/₹/g, "Rs.");
}

function encodeWinAnsiBytes(text: string): number[] {
  const clean = normalizeResumeText(text);
  const bytes: number[] = [];
  for (let i = 0; i < clean.length; i++) {
    const code = clean.charCodeAt(i);
    if (code >= 0x20 && code <= 0x7e) {
      bytes.push(code);
    } else if (code >= 0xa0 && code <= 0xff) {
      bytes.push(code);
    } else if (code in WIN_ANSI_MAP) {
      bytes.push(WIN_ANSI_MAP[code]!);
    } else if (code >= 0xd800 && code <= 0xdbff) {
      i++;
      bytes.push(0x3f);
    } else {
      bytes.push(0x3f);
    }
  }
  return bytes;
}

function pdfStringHex(text: string): string {
  const bytes = encodeWinAnsiBytes(text);
  return `<${bytes.map((b) => b.toString(16).padStart(2, "0")).join("")}>`;
}

function pdfAsciiString(text: string): string {
  return `(${text.replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)")})`;
}

// Approximate WinAnsi character width (1/1000 em) for Helvetica/Times/Courier to keep
// text inside right-aligned columns and narrow boxes without overlapping dates.
function estimatePdfTextWidth(
  text: string,
  fontKey: PdfFontKey,
  fontSizePt: number,
  letterSpacingPt: number,
): number {
  const clean = normalizeResumeText(text);
  const isMono =
    fontKey === "F9" ||
    fontKey === "F10" ||
    fontKey === "F11" ||
    fontKey === "F12";
  const isBold =
    fontKey === "F2" ||
    fontKey === "F4" ||
    fontKey === "F6" ||
    fontKey === "F8";
  const isSerif =
    fontKey === "F5" ||
    fontKey === "F6" ||
    fontKey === "F7" ||
    fontKey === "F8";

  if (isMono) {
    return clean.length * (0.6 * fontSizePt + letterSpacingPt);
  }

  let units = 0;
  for (let i = 0; i < clean.length; i++) {
    const ch = clean[i]!;
    if (ch === " ") units += isSerif ? 250 : 278;
    else if ("iIlj1!|.,:;'`".includes(ch)) units += isSerif ? 278 : 278;
    else if ("ftr()[]{}/\\-–·•›".includes(ch)) units += isSerif ? 333 : 350;
    else if ("mwMW@%".includes(ch)) units += isSerif ? 830 : 880;
    else if (ch >= "A" && ch <= "Z") units += isSerif ? 680 : 690;
    else units += isSerif ? 500 : 540;
  }
  const scale = isBold ? 1.05 : 1;
  return (
    (units / 1000) * fontSizePt * scale +
    Math.max(0, clean.length - 1) * letterSpacingPt
  );
}

function fmtNum(n: number): string {
  return Number.isFinite(n) ? n.toFixed(2).replace(/\.00$/, "") : "0";
}

function resolveFontKey(
  fontId: FontId,
  weight: string,
  style: string,
): PdfFontKey {
  const option = FONT_OPTIONS.find((f) => f.id === fontId);
  const category = option?.category ?? "Sans";
  const numericWeight = Number.parseInt(weight, 10);
  const bold = weight === "bold" || weight === "bolder" || numericWeight >= 600;
  const italic = style === "italic" || style === "oblique";

  if (category === "Mono") {
    if (bold && italic) return "F12";
    if (bold) return "F10";
    if (italic) return "F11";
    return "F9";
  }
  if (category === "Serif") {
    if (bold && italic) return "F8";
    if (bold) return "F6";
    if (italic) return "F7";
    return "F5";
  }
  if (bold && italic) return "F4";
  if (bold) return "F2";
  if (italic) return "F3";
  return "F1";
}

function createColorParser() {
  const cache = new Map<string, Rgba>();
  let ctx: CanvasRenderingContext2D | null = null;
  if (typeof document !== "undefined") {
    try {
      const canvas = document.createElement("canvas");
      canvas.width = 1;
      canvas.height = 1;
      ctx = canvas.getContext("2d", { willReadFrequently: true });
    } catch {
      ctx = null;
    }
  }

  return (cssColor: string): Rgba => {
    const key = cssColor.trim();
    if (!key || key === "transparent" || key === "none") {
      return { r: 0, g: 0, b: 0, a: 0 };
    }
    const cached = cache.get(key);
    if (cached) return cached;

    let parsed: Rgba | null = null;

    if (ctx) {
      ctx.clearRect(0, 0, 1, 1);
      ctx.fillStyle = "rgba(0, 0, 0, 0)";
      ctx.fillStyle = key;
      ctx.fillRect(0, 0, 1, 1);
      const data = ctx.getImageData(0, 0, 1, 1).data;
      parsed = {
        r: (data[0] ?? 0) / 255,
        g: (data[1] ?? 0) / 255,
        b: (data[2] ?? 0) / 255,
        a: (data[3] ?? 0) / 255,
      };
    } else {
      const rgbMatch = key.match(
        /rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:\s*[,/]\s*([\d.]+))?\s*\)/i,
      );
      if (rgbMatch) {
        parsed = {
          r: Number(rgbMatch[1]) / 255,
          g: Number(rgbMatch[2]) / 255,
          b: Number(rgbMatch[3]) / 255,
          a: rgbMatch[4] !== undefined ? Number(rgbMatch[4]) : 1,
        };
      } else if (/^#[0-9a-f]{6}$/i.test(key)) {
        parsed = {
          r: Number.parseInt(key.slice(1, 3), 16) / 255,
          g: Number.parseInt(key.slice(3, 5), 16) / 255,
          b: Number.parseInt(key.slice(5, 7), 16) / 255,
          a: 1,
        };
      }
    }

    const result = parsed ?? { r: 0, g: 0, b: 0, a: 1 };
    cache.set(key, result);
    return result;
  };
}

function appendRoundedRectPath(
  ops: string[],
  x: number,
  y: number,
  w: number,
  h: number,
  radius: number,
) {
  const r = Math.min(radius, w / 2, h / 2);
  if (r <= 0.25) {
    ops.push(`${fmtNum(x)} ${fmtNum(y)} ${fmtNum(w)} ${fmtNum(h)} re`);
    return;
  }
  const k = 0.55228475 * r;
  ops.push(`${fmtNum(x + r)} ${fmtNum(y)} m`);
  ops.push(`${fmtNum(x + w - r)} ${fmtNum(y)} l`);
  ops.push(
    `${fmtNum(x + w - r + k)} ${fmtNum(y)} ${fmtNum(x + w)} ${fmtNum(y + r - k)} ${fmtNum(x + w)} ${fmtNum(y + r)} c`,
  );
  ops.push(`${fmtNum(x + w)} ${fmtNum(y + h - r)} l`);
  ops.push(
    `${fmtNum(x + w)} ${fmtNum(y + h - r + k)} ${fmtNum(x + w - r + k)} ${fmtNum(y + h)} ${fmtNum(x + w - r)} ${fmtNum(y + h)} c`,
  );
  ops.push(`${fmtNum(x + r)} ${fmtNum(y + h)} l`);
  ops.push(
    `${fmtNum(x + r - k)} ${fmtNum(y + h)} ${fmtNum(x)} ${fmtNum(y + h - r + k)} ${fmtNum(x)} ${fmtNum(y + h - r)} c`,
  );
  ops.push(`${fmtNum(x)} ${fmtNum(y + r)} l`);
  ops.push(
    `${fmtNum(x)} ${fmtNum(y + r - k)} ${fmtNum(x + r - k)} ${fmtNum(y)} ${fmtNum(x + r)} ${fmtNum(y)} c`,
  );
  ops.push("h");
}

function applyTextTransform(text: string, transform: string): string {
  switch (transform) {
    case "uppercase":
      return text.toUpperCase();
    case "lowercase":
      return text.toLowerCase();
    case "capitalize":
      return text.replace(/\b\w/g, (c) => c.toUpperCase());
    default:
      return text;
  }
}

function collapseCssWhitespace(text: string, whiteSpace: string): string {
  if (
    whiteSpace === "pre" ||
    whiteSpace === "pre-wrap" ||
    whiteSpace === "break-spaces"
  ) {
    return text.replace(/\r\n?/g, "\n");
  }
  return text.replace(/\s+/g, " ");
}

function isHiddenElement(el: Element): boolean {
  let curr: Element | null = el;
  while (curr) {
    if (curr instanceof HTMLElement) {
      if (curr.dataset["printBackdrop"] === "true") return true;
      const cs = window.getComputedStyle(curr);
      if (cs.display === "none" || cs.visibility === "hidden") return true;
      if (
        curr.classList.contains("sr-only") ||
        (cs.position === "absolute" &&
          Number.parseFloat(cs.width) <= 1 &&
          Number.parseFloat(cs.height) <= 1 &&
          cs.overflow === "hidden")
      ) {
        return true;
      }
    }
    curr = curr.parentElement;
  }
  return false;
}

interface TextLineBox {
  text: string;
  leftPx: number;
  topPx: number;
  widthPx: number;
  heightPx: number;
}

function measureTextLines(
  node: Text,
  parent: HTMLElement,
  pageRect: DOMRect,
): TextLineBox[] {
  const cs = window.getComputedStyle(parent);
  const raw = node.nodeValue ?? "";
  if (!raw.trim()) return [];

  const range = document.createRange();
  range.selectNodeContents(node);
  const allRects = range.getClientRects
    ? Array.from(range.getClientRects())
    : [];

  if (allRects.length === 0) {
    const fallback = parent.getBoundingClientRect();
    const transformed = applyTextTransform(
      collapseCssWhitespace(raw, cs.whiteSpace).trim(),
      cs.textTransform,
    );
    if (!transformed || fallback.height <= 0) return [];
    return [
      {
        text: transformed,
        leftPx: fallback.left - pageRect.left,
        topPx: fallback.top - pageRect.top,
        widthPx: fallback.width,
        heightPx: fallback.height,
      },
    ];
  }

  // Single-line text node (the common case): measure directly without char splitting.
  if (allRects.length === 1) {
    const r = allRects[0]!;
    const transformed = applyTextTransform(
      collapseCssWhitespace(raw, cs.whiteSpace).trim(),
      cs.textTransform,
    );
    if (!transformed || r.width <= 0 || r.height <= 0) return [];
    return [
      {
        text: transformed,
        leftPx: r.left - pageRect.left,
        topPx: r.top - pageRect.top,
        widthPx: r.width,
        heightPx: r.height,
      },
    ];
  }

  // Multi-line text node: group client rects by visual line (same vertical band) and binary
  // search character boundaries so each wrapped line renders at its exact measured coordinates.
  const lines: TextLineBox[] = [];
  let start = 0;
  const len = raw.length;

  while (start < len) {
    while (start < len && /\s/.test(raw[start]!) && cs.whiteSpace !== "pre") {
      start++;
    }
    if (start >= len) break;

    range.setStart(node, start);
    range.setEnd(node, start + 1);
    const firstRect = range.getClientRects()[0];
    if (!firstRect) {
      start++;
      continue;
    }
    const lineTop = firstRect.top;

    let low = start + 1;
    let high = len;
    let bestEnd = start + 1;

    while (low <= high) {
      const mid = (low + high) >> 1;
      range.setStart(node, start);
      range.setEnd(node, mid);
      const rects = range.getClientRects();
      const sameLine =
        rects.length <= 1 ||
        Array.from(rects).every((r) => Math.abs(r.top - lineTop) < 3);
      if (sameLine) {
        bestEnd = mid;
        low = mid + 1;
      } else {
        high = mid - 1;
      }
    }

    range.setStart(node, start);
    range.setEnd(node, bestEnd);
    const lineRect = range.getBoundingClientRect();
    const sliceText = applyTextTransform(
      collapseCssWhitespace(raw.slice(start, bestEnd), cs.whiteSpace).trim(),
      cs.textTransform,
    );
    if (sliceText && lineRect.width > 0 && lineRect.height > 0) {
      lines.push({
        text: sliceText,
        leftPx: lineRect.left - pageRect.left,
        topPx: lineRect.top - pageRect.top,
        widthPx: lineRect.width,
        heightPx: lineRect.height,
      });
    }
    start = bestEnd;
  }

  return lines;
}

function drawSvgElement(
  svg: SVGSVGElement,
  pageRect: DOMRect,
  slice: PageSlice,
  pageH: number,
  parseColor: (c: string) => Rgba,
  ops: string[],
) {
  const svgRect = svg.getBoundingClientRect();
  if (svgRect.width <= 0 || svgRect.height <= 0) return;

  const topPx = svgRect.top - pageRect.top;
  const bottomPx = svgRect.bottom - pageRect.top;
  if (bottomPx < slice.startY || topPx > slice.endY) return;

  const viewBox = svg.viewBox?.baseVal;
  const vbX = viewBox && viewBox.width > 0 ? viewBox.x : 0;
  const vbY = viewBox && viewBox.height > 0 ? viewBox.y : 0;
  const vbW = viewBox && viewBox.width > 0 ? viewBox.width : svgRect.width;
  const vbH = viewBox && viewBox.height > 0 ? viewBox.height : svgRect.height;

  const sx = (svgRect.width * PX_TO_PT) / vbW;
  const sy = (svgRect.height * PX_TO_PT) / vbH;
  const originX = (svgRect.left - pageRect.left) * PX_TO_PT;
  const originY = pageH - (topPx - slice.startY + slice.topPad) * PX_TO_PT;

  const tx = (vx: number) => originX + (vx - vbX) * sx;
  const ty = (vy: number) => originY - (vy - vbY) * sy;

  const svgStyle = window.getComputedStyle(svg);
  const strokeAttr = svg.getAttribute("stroke") ?? "none";
  const strokeColor = parseColor(
    strokeAttr === "currentColor" ? svgStyle.color : svgStyle.stroke,
  );
  const fillColor = parseColor(svgStyle.fill);
  const strokeWidth =
    (Number.parseFloat(
      svgStyle.strokeWidth || svg.getAttribute("stroke-width") || "1.5",
    ) || 1.5) * Math.min(sx, sy);

  ops.push("q");
  ops.push("1 J 1 j");
  if (strokeColor.a > 0) {
    ops.push(
      `${fmtNum(strokeColor.r)} ${fmtNum(strokeColor.g)} ${fmtNum(strokeColor.b)} RG ${fmtNum(strokeWidth)} w`,
    );
  }
  if (fillColor.a > 0) {
    ops.push(
      `${fmtNum(fillColor.r)} ${fmtNum(fillColor.g)} ${fmtNum(fillColor.b)} rg`,
    );
  }

  for (const child of svg.children) {
    const tag = child.tagName.toLowerCase();
    const paintOp =
      fillColor.a > 0 && strokeColor.a > 0
        ? "B"
        : fillColor.a > 0
          ? "f"
          : strokeColor.a > 0
            ? "S"
            : null;
    if (!paintOp) continue;

    if (tag === "rect") {
      const x = Number(child.getAttribute("x") ?? 0);
      const y = Number(child.getAttribute("y") ?? 0);
      const w = Number(child.getAttribute("width") ?? 0);
      const h = Number(child.getAttribute("height") ?? 0);
      const rx = Number(child.getAttribute("rx") ?? 0);
      appendRoundedRectPath(
        ops,
        tx(x),
        ty(y + h),
        w * sx,
        h * sy,
        rx * Math.min(sx, sy),
      );
      ops.push(paintOp);
    } else if (tag === "circle") {
      const cx = Number(child.getAttribute("cx") ?? 0);
      const cy = Number(child.getAttribute("cy") ?? 0);
      const r = Number(child.getAttribute("r") ?? 0);
      appendRoundedRectPath(
        ops,
        tx(cx - r),
        ty(cy + r),
        2 * r * sx,
        2 * r * sy,
        r * Math.min(sx, sy),
      );
      ops.push(paintOp);
    } else if (tag === "ellipse") {
      const cx = Number(child.getAttribute("cx") ?? 0);
      const cy = Number(child.getAttribute("cy") ?? 0);
      const rx = Number(child.getAttribute("rx") ?? 0);
      const ry = Number(child.getAttribute("ry") ?? 0);
      const x = tx(cx - rx);
      const y = ty(cy + ry);
      const w = 2 * rx * sx;
      const h = 2 * ry * sy;
      const kx = 0.55228475 * (w / 2);
      const ky = 0.55228475 * (h / 2);
      ops.push(`${fmtNum(x + w / 2)} ${fmtNum(y)} m`);
      ops.push(
        `${fmtNum(x + w / 2 + kx)} ${fmtNum(y)} ${fmtNum(x + w)} ${fmtNum(y + h / 2 - ky)} ${fmtNum(x + w)} ${fmtNum(y + h / 2)} c`,
      );
      ops.push(
        `${fmtNum(x + w)} ${fmtNum(y + h / 2 + ky)} ${fmtNum(x + w / 2 + kx)} ${fmtNum(y + h)} ${fmtNum(x + w / 2)} ${fmtNum(y + h)} c`,
      );
      ops.push(
        `${fmtNum(x + w / 2 - kx)} ${fmtNum(y + h)} ${fmtNum(x)} ${fmtNum(y + h / 2 + ky)} ${fmtNum(x)} ${fmtNum(y + h / 2)} c`,
      );
      ops.push(
        `${fmtNum(x)} ${fmtNum(y + h / 2 - ky)} ${fmtNum(x + w / 2 - kx)} ${fmtNum(y)} ${fmtNum(x + w / 2)} ${fmtNum(y)} c`,
      );
      ops.push(paintOp);
    } else if (tag === "path") {
      const d = child.getAttribute("d") ?? "";
      const cmds = convertSvgPath(d, tx, ty);
      if (cmds) {
        ops.push(cmds);
        ops.push(paintOp);
      }
    }
  }

  ops.push("Q");
}

function convertSvgPath(
  d: string,
  tx: (x: number) => number,
  ty: (y: number) => number,
): string {
  const tokens = d.match(/[a-zA-Z]|[-+]?(?:\d*\.\d+|\d+)(?:[eE][-+]?\d+)?/g);
  if (!tokens) return "";

  const out: string[] = [];
  let idx = 0;
  let cmd = "";
  let cx = 0;
  let cy = 0;
  let startX = 0;
  let startY = 0;

  const nextNum = () => Number(tokens[idx++] ?? 0);

  while (idx < tokens.length) {
    const tok = tokens[idx]!;
    if (/^[a-zA-Z]$/.test(tok)) {
      cmd = tok;
      idx++;
      if (cmd === "Z" || cmd === "z") {
        out.push("h");
        cx = startX;
        cy = startY;
      }
      continue;
    }

    switch (cmd) {
      case "M":
        cx = nextNum();
        cy = nextNum();
        startX = cx;
        startY = cy;
        out.push(`${fmtNum(tx(cx))} ${fmtNum(ty(cy))} m`);
        cmd = "L";
        break;
      case "m":
        cx += nextNum();
        cy += nextNum();
        startX = cx;
        startY = cy;
        out.push(`${fmtNum(tx(cx))} ${fmtNum(ty(cy))} m`);
        cmd = "l";
        break;
      case "L":
        cx = nextNum();
        cy = nextNum();
        out.push(`${fmtNum(tx(cx))} ${fmtNum(ty(cy))} l`);
        break;
      case "l":
        cx += nextNum();
        cy += nextNum();
        out.push(`${fmtNum(tx(cx))} ${fmtNum(ty(cy))} l`);
        break;
      case "H":
        cx = nextNum();
        out.push(`${fmtNum(tx(cx))} ${fmtNum(ty(cy))} l`);
        break;
      case "h":
        cx += nextNum();
        out.push(`${fmtNum(tx(cx))} ${fmtNum(ty(cy))} l`);
        break;
      case "V":
        cy = nextNum();
        out.push(`${fmtNum(tx(cx))} ${fmtNum(ty(cy))} l`);
        break;
      case "v":
        cy += nextNum();
        out.push(`${fmtNum(tx(cx))} ${fmtNum(ty(cy))} l`);
        break;
      case "C": {
        const x1 = nextNum();
        const y1 = nextNum();
        const x2 = nextNum();
        const y2 = nextNum();
        cx = nextNum();
        cy = nextNum();
        out.push(
          `${fmtNum(tx(x1))} ${fmtNum(ty(y1))} ${fmtNum(tx(x2))} ${fmtNum(ty(y2))} ${fmtNum(tx(cx))} ${fmtNum(ty(cy))} c`,
        );
        break;
      }
      case "c": {
        const x1 = cx + nextNum();
        const y1 = cy + nextNum();
        const x2 = cx + nextNum();
        const y2 = cy + nextNum();
        cx += nextNum();
        cy += nextNum();
        out.push(
          `${fmtNum(tx(x1))} ${fmtNum(ty(y1))} ${fmtNum(tx(x2))} ${fmtNum(ty(y2))} ${fmtNum(tx(cx))} ${fmtNum(ty(cy))} c`,
        );
        break;
      }
      default:
        idx++;
        break;
    }
  }
  return out.join("\n");
}

interface PdfLinkBox {
  x: number;
  y: number;
  w: number;
  h: number;
  uri: string;
}

interface BackdropBox {
  leftPt: number;
  widthPt: number;
  color: Rgba;
}

function measureBackdrops(
  pageEl: HTMLElement,
  pageRect: DOMRect,
  parseColor: (c: string) => Rgba,
): BackdropBox[] {
  const nodes = pageEl.querySelectorAll<HTMLElement>(
    '[data-print-backdrop="true"]',
  );
  const boxes: BackdropBox[] = [];
  for (const el of nodes) {
    const prevDisplay = el.style.display;
    const prevPos = el.style.position;
    const prevTop = el.style.top;
    const prevBottom = el.style.bottom;
    try {
      el.style.display = "block";
      el.style.position = "absolute";
      el.style.top = "0";
      el.style.bottom = "0";
      const rect = el.getBoundingClientRect();
      const cs = window.getComputedStyle(el);
      const color = parseColor(cs.backgroundColor);
      if (rect.width > 0 && color.a > 0) {
        boxes.push({
          leftPt: (rect.left - pageRect.left) * PX_TO_PT,
          widthPt: rect.width * PX_TO_PT,
          color,
        });
      }
    } finally {
      el.style.display = prevDisplay;
      el.style.position = prevPos;
      el.style.top = prevTop;
      el.style.bottom = prevBottom;
    }
  }
  return boxes;
}

async function deflateBytes(
  input: Uint8Array,
): Promise<{ bytes: Uint8Array; compressed: boolean }> {
  if (typeof CompressionStream === "undefined") {
    return { bytes: input, compressed: false };
  }
  try {
    const stream = new Blob([input as unknown as BlobPart])
      .stream()
      .pipeThrough(new CompressionStream("deflate"));
    const buf = await new Response(stream).arrayBuffer();
    return { bytes: new Uint8Array(buf), compressed: true };
  } catch {
    return { bytes: input, compressed: false };
  }
}

function concatUint8Arrays(parts: Uint8Array[]): Uint8Array {
  const total = parts.reduce((acc, p) => acc + p.length, 0);
  const out = new Uint8Array(total);
  let offset = 0;
  for (const part of parts) {
    out.set(part, offset);
    offset += part.length;
  }
  return out;
}

export function resumePdfFilename(name: string): string {
  const clean = name
    .trim()
    .replace(/[\\/:*?"<>|]/g, "")
    .replace(/\s+/g, " ");
  return clean ? `${clean} – Resume.pdf` : "Resume.pdf";
}

/**
 * Generates a real, selectable-text, multi-page vector PDF directly from the
 * rendered `.resume-page` DOM element with clickable links and exact template geometry.
 */
export async function buildResumePdfBytes(
  pageEl: HTMLElement,
  resume: Resume,
): Promise<Uint8Array> {
  const paper = getPaper(resume.design.paper) ?? {
    widthPx: 793.7,
    heightPx: 1122.5,
  };
  const marginY = resume.design.metrics?.marginY ?? DEFAULT_METRICS.marginY;
  const marginYPx = mmToPx(marginY);
  const slices = computePageSlices(
    pageEl,
    paper.widthPx,
    paper.heightPx,
    marginYPx,
  );

  const pageW = paper.widthPx * PX_TO_PT;
  const pageH = paper.heightPx * PX_TO_PT;
  const pageRect = pageEl.getBoundingClientRect();
  const parseColor = createColorParser();
  const backdrops = measureBackdrops(pageEl, pageRect, parseColor);

  const bulletStyle = pageEl.dataset["bullet"] ?? resume.design.style.bullet;
  const fontId = resume.design.font;

  // Pre-collect DOM items once so multi-page rendering only filters per slice.
  const allElements = Array.from(
    pageEl.querySelectorAll<HTMLElement>("*"),
  ).filter((el) => !isHiddenElement(el));
  const allSvgs = Array.from(
    pageEl.querySelectorAll<SVGSVGElement>("svg"),
  ).filter((svg) => !isHiddenElement(svg));

  const textEntries: Array<{
    parent: HTMLElement;
    href: string | null;
    lines: TextLineBox[];
  }> = [];
  const walker = document.createTreeWalker(pageEl, NodeFilter.SHOW_TEXT);
  let currentNode = walker.nextNode();
  while (currentNode) {
    const parent = currentNode.parentElement;
    if (parent && !isHiddenElement(parent)) {
      const lines = measureTextLines(currentNode as Text, parent, pageRect);
      if (lines.length > 0) {
        const anchor = parent.closest("a[href]");
        const href = anchor?.getAttribute("href")?.trim() || null;
        textEntries.push({ parent, href, lines });
      }
    }
    currentNode = walker.nextNode();
  }

  // Track alpha ExtGStates needed across pages.
  const alphaStates = new Map<string, string>();
  const ensureAlphaState = (alpha: number): string | null => {
    if (alpha >= 0.995) return null;
    const clamped = Math.max(0.05, Math.min(0.99, alpha)).toFixed(2);
    let name = alphaStates.get(clamped);
    if (!name) {
      name = `GS${alphaStates.size + 1}`;
      alphaStates.set(clamped, name);
    }
    return name;
  };

  const pageContents: {
    stream: Uint8Array;
    compressed: boolean;
    links: PdfLinkBox[];
  }[] = [];

  for (const slice of slices) {
    const ops: string[] = [];
    const links: PdfLinkBox[] = [];

    // 1. White paper sheet.
    ops.push(`1 1 1 rg 0 0 ${fmtNum(pageW)} ${fmtNum(pageH)} re f`);

    // 2. Full-height template column/edge backdrops.
    for (const bg of backdrops) {
      const gs = ensureAlphaState(bg.color.a);
      ops.push("q");
      if (gs) ops.push(`/${gs} gs`);
      ops.push(
        `${fmtNum(bg.color.r)} ${fmtNum(bg.color.g)} ${fmtNum(bg.color.b)} rg ${fmtNum(bg.leftPt)} 0 ${fmtNum(bg.widthPt)} ${fmtNum(pageH)} re f`,
      );
      ops.push("Q");
    }

    // Clip slice contents to the printable vertical band for this page.
    const clipTop = pageH - slice.topPad * PX_TO_PT;
    const clipHeight = Math.max(0, slice.endY - slice.startY) * PX_TO_PT;
    const clipBottom = clipTop - clipHeight;
    ops.push("q");
    ops.push(
      `0 ${fmtNum(clipBottom)} ${fmtNum(pageW)} ${fmtNum(clipHeight)} re W n`,
    );

    // 3. Box backgrounds & borders.
    for (const el of allElements) {
      const rect = el.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) continue;
      const topPx = rect.top - pageRect.top;
      const bottomPx = rect.bottom - pageRect.top;
      if (bottomPx < slice.startY || topPx > slice.endY) continue;

      const cs = window.getComputedStyle(el);
      const opacity = Number.parseFloat(cs.opacity || "1") || 1;
      const bg = parseColor(cs.backgroundColor);
      const effectiveBgAlpha = bg.a * opacity;

      const x = (rect.left - pageRect.left) * PX_TO_PT;
      const w = rect.width * PX_TO_PT;
      const h = rect.height * PX_TO_PT;
      const y = pageH - (bottomPx - slice.startY + slice.topPad) * PX_TO_PT;
      const radius =
        (Number.parseFloat(cs.borderTopLeftRadius || "0") || 0) * PX_TO_PT;

      if (effectiveBgAlpha > 0.01) {
        const gs = ensureAlphaState(effectiveBgAlpha);
        ops.push("q");
        if (gs) ops.push(`/${gs} gs`);
        ops.push(`${fmtNum(bg.r)} ${fmtNum(bg.g)} ${fmtNum(bg.b)} rg`);
        appendRoundedRectPath(ops, x, y, w, h, radius);
        ops.push("f");
        ops.push("Q");
      }

      const bt = (Number.parseFloat(cs.borderTopWidth || "0") || 0) * PX_TO_PT;
      const br =
        (Number.parseFloat(cs.borderRightWidth || "0") || 0) * PX_TO_PT;
      const bb =
        (Number.parseFloat(cs.borderBottomWidth || "0") || 0) * PX_TO_PT;
      const bl = (Number.parseFloat(cs.borderLeftWidth || "0") || 0) * PX_TO_PT;

      if (bt > 0 && bt === br && bt === bb && bt === bl && radius > 0.25) {
        const bc = parseColor(cs.borderTopColor);
        if (bc.a * opacity > 0.01) {
          const gs = ensureAlphaState(bc.a * opacity);
          ops.push("q");
          if (gs) ops.push(`/${gs} gs`);
          ops.push(
            `${fmtNum(bc.r)} ${fmtNum(bc.g)} ${fmtNum(bc.b)} RG ${fmtNum(bt)} w`,
          );
          appendRoundedRectPath(
            ops,
            x + bt / 2,
            y + bt / 2,
            w - bt,
            h - bt,
            Math.max(0, radius - bt / 2),
          );
          ops.push("S");
          ops.push("Q");
        }
      } else {
        const drawBorder = (
          bw: number,
          colorStr: string,
          rx: number,
          ry: number,
          rw: number,
          rh: number,
        ) => {
          if (bw <= 0) return;
          const bc = parseColor(colorStr);
          if (bc.a * opacity <= 0.01) return;
          const gs = ensureAlphaState(bc.a * opacity);
          ops.push("q");
          if (gs) ops.push(`/${gs} gs`);
          ops.push(
            `${fmtNum(bc.r)} ${fmtNum(bc.g)} ${fmtNum(bc.b)} rg ${fmtNum(rx)} ${fmtNum(ry)} ${fmtNum(rw)} ${fmtNum(rh)} re f`,
          );
          ops.push("Q");
        };
        drawBorder(bt, cs.borderTopColor, x, y + h - bt, w, bt);
        drawBorder(bb, cs.borderBottomColor, x, y, w, bb);
        drawBorder(bl, cs.borderLeftColor, x, y, bl, h);
        drawBorder(br, cs.borderRightColor, x + w - br, y, br, h);
      }

      // 4. List bullet markers & CSS ::before inline contact separators.
      if (el.tagName === "LI") {
        const inDiscList = el.parentElement?.classList.contains("list-disc");
        if (
          inDiscList &&
          bulletStyle !== "none" &&
          topPx >= slice.startY - 2 &&
          topPx <= slice.endY
        ) {
          const fsPt =
            (Number.parseFloat(cs.fontSize || "13") || 13) * PX_TO_PT;
          const color = parseColor(cs.color);
          const bx = x - fsPt * 0.62;
          const by =
            pageH -
            (topPx - slice.startY + slice.topPad) * PX_TO_PT -
            fsPt * 0.72;
          ops.push("q");
          ops.push(
            `${fmtNum(color.r)} ${fmtNum(color.g)} ${fmtNum(color.b)} rg`,
          );
          if (bulletStyle === "square") {
            const s = fsPt * 0.26;
            ops.push(
              `${fmtNum(bx)} ${fmtNum(by)} ${fmtNum(s)} ${fmtNum(s)} re f`,
            );
          } else if (bulletStyle === "dash") {
            ops.push(
              `BT /F1 ${fmtNum(fsPt)} Tf 1 0 0 1 ${fmtNum(bx - 1)} ${fmtNum(by - 1)} Tm ${pdfStringHex("–")} Tj ET`,
            );
          } else if (bulletStyle === "arrow") {
            ops.push(
              `BT /F1 ${fmtNum(fsPt)} Tf 1 0 0 1 ${fmtNum(bx - 1)} ${fmtNum(by - 1)} Tm ${pdfStringHex("›")} Tj ET`,
            );
          } else {
            const r = fsPt * 0.14;
            appendRoundedRectPath(ops, bx, by + r * 0.4, r * 2, r * 2, r);
            ops.push("f");
          }
          ops.push("Q");
        }

        const beforeContent = window.getComputedStyle(el, "::before").content;
        if (
          beforeContent &&
          beforeContent !== "none" &&
          beforeContent !== '""' &&
          beforeContent !== "''" &&
          topPx >= slice.startY - 2 &&
          topPx <= slice.endY
        ) {
          const sep = beforeContent.replace(/^["']|["']$/g, "");
          if (sep) {
            const fsPt =
              (Number.parseFloat(cs.fontSize || "13") || 13) * PX_TO_PT;
            const color = parseColor(cs.color);
            const gs = ensureAlphaState(0.45 * opacity);
            const baselineY =
              pageH -
              (topPx + rect.height * 0.76 - slice.startY + slice.topPad) *
                PX_TO_PT;
            ops.push("q");
            if (gs) ops.push(`/${gs} gs`);
            ops.push(
              `BT /F1 ${fmtNum(fsPt)} Tf ${fmtNum(color.r)} ${fmtNum(color.g)} ${fmtNum(color.b)} rg 1 0 0 1 ${fmtNum(x)} ${fmtNum(baselineY)} Tm ${pdfStringHex(sep)} Tj ET`,
            );
            ops.push("Q");
          }
        }
      }
    }

    // 5. Inline SVG icons.
    for (const svg of allSvgs) {
      drawSvgElement(svg, pageRect, slice, pageH, parseColor, ops);
    }

    // 6. Selectable text lines & link annotations.
    for (const entry of textEntries) {
      const cs = window.getComputedStyle(entry.parent);
      const color = parseColor(cs.color);
      const opacity = Number.parseFloat(cs.opacity || "1") || 1;
      const effectiveAlpha = color.a * opacity;
      if (effectiveAlpha <= 0.01) continue;

      const fsPt = (Number.parseFloat(cs.fontSize || "13") || 13) * PX_TO_PT;
      const letterSpacingPx =
        cs.letterSpacing && cs.letterSpacing !== "normal"
          ? Number.parseFloat(cs.letterSpacing) || 0
          : 0;
      const letterSpacingPt = letterSpacingPx * PX_TO_PT;
      const fontKey = resolveFontKey(fontId, cs.fontWeight, cs.fontStyle);
      const gs = ensureAlphaState(effectiveAlpha);

      for (const line of entry.lines) {
        const lineBottomPx = line.topPx + line.heightPx;
        if (lineBottomPx < slice.startY + 1 || line.topPx > slice.endY - 1) {
          continue;
        }

        const xPt = line.leftPx * PX_TO_PT;
        const rectW = line.widthPx * PX_TO_PT;
        const baselinePx =
          line.topPx + (line.heightPx + (fsPt / PX_TO_PT) * 0.72) / 2;
        const baselineY =
          pageH - (baselinePx - slice.startY + slice.topPad) * PX_TO_PT;

        const estW = estimatePdfTextWidth(
          line.text,
          fontKey,
          fsPt,
          letterSpacingPt,
        );
        const hScale =
          estW > rectW * 1.01 && estW > 0
            ? Math.max(85, (rectW / estW) * 100)
            : 100;

        ops.push("q");
        if (gs) ops.push(`/${gs} gs`);
        ops.push(`${fmtNum(color.r)} ${fmtNum(color.g)} ${fmtNum(color.b)} rg`);
        ops.push("BT");
        ops.push(`/${fontKey} ${fmtNum(fsPt)} Tf`);
        if (Math.abs(letterSpacingPt) > 0.01) {
          ops.push(`${fmtNum(letterSpacingPt)} Tc`);
        }
        if (hScale < 99.5) {
          ops.push(`${fmtNum(hScale)} Tz`);
        }
        ops.push(`1 0 0 1 ${fmtNum(xPt)} ${fmtNum(baselineY)} Tm`);
        ops.push(`${pdfStringHex(line.text)} Tj`);
        ops.push("ET");
        ops.push("Q");

        if (entry.href) {
          const linkY =
            pageH - (lineBottomPx - slice.startY + slice.topPad) * PX_TO_PT;
          links.push({
            x: xPt,
            y: linkY,
            w: rectW,
            h: line.heightPx * PX_TO_PT,
            uri: entry.href,
          });
        }
      }
    }

    ops.push("Q"); // end slice clip

    const rawStream = new TextEncoder().encode(ops.join("\n"));
    const { bytes, compressed } = await deflateBytes(rawStream);
    pageContents.push({ stream: bytes, compressed, links });
  }

  // Assemble the PDF 1.4 binary document with exact byte offsets.
  const encoder = new TextEncoder();
  const chunks: Uint8Array[] = [];
  const offsets: number[] = [0]; // 1-indexed objects; 0 is free head
  let cursor = 0;

  const pushBytes = (b: Uint8Array) => {
    chunks.push(b);
    cursor += b.length;
  };
  const pushStr = (s: string) => pushBytes(encoder.encode(s));

  pushStr("%PDF-1.4\n%\xff\xff\xff\xff\n");

  const nextId = () => offsets.length;
  const startObj = (id: number) => {
    offsets[id] = cursor;
    pushStr(`${id} 0 obj\n`);
  };
  const endObj = () => pushStr("\nendobj\n");

  // 1: Catalog, 2: Pages
  const catalogId = nextId();
  offsets.push(0);
  const pagesId = nextId();
  offsets.push(0);

  // Fonts
  const fontIds: Record<PdfFontKey, number> = {} as Record<PdfFontKey, number>;
  for (const key of Object.keys(PDF_FONTS) as PdfFontKey[]) {
    const id = nextId();
    offsets.push(0);
    fontIds[key] = id;
    startObj(id);
    pushStr(
      `<< /Type /Font /Subtype /Type1 /BaseFont /${PDF_FONTS[key]} /Encoding /WinAnsiEncoding >>`,
    );
    endObj();
  }

  // Alpha ExtGStates
  const gsIds: Record<string, number> = {};
  for (const [alpha, name] of alphaStates.entries()) {
    const id = nextId();
    offsets.push(0);
    gsIds[name] = id;
    startObj(id);
    pushStr(`<< /Type /ExtGState /ca ${alpha} /CA ${alpha} >>`);
    endObj();
  }

  const fontDict = (Object.keys(fontIds) as PdfFontKey[])
    .map((k) => `/${k} ${fontIds[k]} 0 R`)
    .join(" ");
  const gsDict = Object.entries(gsIds)
    .map(([name, id]) => `/${name} ${id} 0 R`)
    .join(" ");
  const resourcesStr = `<< /Font << ${fontDict} >>${gsDict ? ` /ExtGState << ${gsDict} >>` : ""} >>`;

  const pageIds: number[] = [];
  for (const page of pageContents) {
    const contentId = nextId();
    offsets.push(0);
    startObj(contentId);
    pushStr(
      `<< /Length ${page.stream.length}${page.compressed ? " /Filter /FlateDecode" : ""} >>\nstream\n`,
    );
    pushBytes(page.stream);
    pushStr("\nendstream");
    endObj();

    const annotIds: number[] = [];
    for (const link of page.links) {
      const annotId = nextId();
      offsets.push(0);
      annotIds.push(annotId);
      startObj(annotId);
      pushStr(
        `<< /Type /Annot /Subtype /Link /Rect [${fmtNum(link.x)} ${fmtNum(link.y)} ${fmtNum(link.x + link.w)} ${fmtNum(link.y + link.h)}] /Border [0 0 0] /A << /S /URI /URI ${pdfAsciiString(link.uri)} >> >>`,
      );
      endObj();
    }

    const pageId = nextId();
    offsets.push(0);
    pageIds.push(pageId);
    startObj(pageId);
    pushStr(
      `<< /Type /Page /Parent ${pagesId} 0 R /MediaBox [0 0 ${fmtNum(pageW)} ${fmtNum(pageH)}] /Resources ${resourcesStr} /Contents ${contentId} 0 R${annotIds.length ? ` /Annots [${annotIds.map((id) => `${id} 0 R`).join(" ")}]` : ""} >>`,
    );
    endObj();
  }

  startObj(pagesId);
  pushStr(
    `<< /Type /Pages /Count ${pageIds.length} /Kids [${pageIds.map((id) => `${id} 0 R`).join(" ")}] >>`,
  );
  endObj();

  startObj(catalogId);
  pushStr(`<< /Type /Catalog /Pages ${pagesId} 0 R >>`);
  endObj();

  const xrefStart = cursor;
  pushStr(`xref\n0 ${offsets.length}\n0000000000 65535 f \n`);
  for (let i = 1; i < offsets.length; i++) {
    pushStr(`${String(offsets[i]).padStart(10, "0")} 00000 n \n`);
  }
  pushStr(
    `trailer\n<< /Size ${offsets.length} /Root ${catalogId} 0 R >>\nstartxref\n${xrefStart}\n%%EOF\n`,
  );

  return concatUint8Arrays(chunks);
}

export async function downloadResumePdf(
  pageEl: HTMLElement,
  resume: Resume,
): Promise<void> {
  if (typeof document !== "undefined" && "fonts" in document) {
    try {
      await document.fonts.ready;
    } catch {
      /* Continue even if a font fails to report ready. */
    }
  }
  const bytes = await buildResumePdfBytes(pageEl, resume);
  const blob = new Blob([bytes as unknown as BlobPart], {
    type: "application/pdf",
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = resumePdfFilename(resume.basics.name);
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 10_000);
}
