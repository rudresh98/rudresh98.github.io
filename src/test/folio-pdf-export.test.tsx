import { render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ResumeDocument } from "@/folio/components/resume/resume-document";
import {
  buildResumePdfBytes,
  downloadResumePdf,
  resumePdfFilename,
} from "@/folio/lib/resume/export-pdf";
import { SAMPLE_RESUME } from "@/folio/lib/resume/sample";

function makeRect(x: number, y: number, w: number, h: number): DOMRect {
  return {
    x,
    y,
    width: w,
    height: h,
    top: y,
    left: x,
    right: x + w,
    bottom: y + h,
    toJSON: () => ({}),
  };
}

function mockLayout(pageEl: HTMLElement, totalHeight: number) {
  Object.defineProperty(pageEl, "offsetHeight", {
    value: totalHeight,
    configurable: true,
  });
  pageEl.getBoundingClientRect = () => makeRect(0, 0, 793.7, totalHeight);

  let y = 40;
  for (const el of pageEl.querySelectorAll<HTMLElement>("*")) {
    const height =
      el.tagName === "H1"
        ? 34
        : el.tagName === "H2"
          ? 20
          : el.tagName === "P" || el.tagName === "LI"
            ? 18
            : el.tagName === "HEADER"
              ? 80
              : 16;
    const rectY = y;
    el.getBoundingClientRect = () => makeRect(48, rectY, 500, height);
    if (
      el.tagName === "P" ||
      el.tagName === "LI" ||
      el.tagName === "H1" ||
      el.tagName === "H2" ||
      el.tagName === "A"
    ) {
      y += 22;
    }
  }
}

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("Folio direct PDF export", () => {
  it("formats safe resume filenames", () => {
    expect(resumePdfFilename("Ada Lovelace")).toBe("Ada Lovelace – Resume.pdf");
    expect(resumePdfFilename('  Ada / "Lovelace":  ')).toBe(
      "Ada Lovelace – Resume.pdf",
    );
    expect(resumePdfFilename("   ")).toBe("Resume.pdf");
  });

  it("builds a valid selectable-text PDF with clickable link annotations", async () => {
    // Force uncompressed streams in test so we can inspect the PDF operators directly.
    vi.stubGlobal("CompressionStream", undefined);

    const { container } = render(<ResumeDocument resume={SAMPLE_RESUME} />);
    const pageEl = container.querySelector<HTMLElement>(".resume-page")!;
    mockLayout(pageEl, 950);

    const bytes = await buildResumePdfBytes(pageEl, SAMPLE_RESUME);
    const pdf = new TextDecoder("latin1").decode(bytes);

    expect(pdf.startsWith("%PDF-1.4\n")).toBe(true);
    expect(pdf.trimEnd().endsWith("%%EOF")).toBe(true);
    expect(pdf).toContain("/Type /Catalog");
    expect(pdf).toContain("/Type /Pages /Count 1");
    expect(pdf).toContain("/Encoding /WinAnsiEncoding");
    expect(pdf).toContain("/Subtype /Link");
    expect(pdf).toContain(`mailto:${SAMPLE_RESUME.basics.email}`);
    // Contains encoded text operator for the candidate name.
    const nameHex = Array.from(SAMPLE_RESUME.basics.name)
      .map((ch) => ch.charCodeAt(0).toString(16).padStart(2, "0"))
      .join("");
    expect(pdf).toContain(`<${nameHex}> Tj`);
  });

  it("splits tall resumes into multiple PDF pages matching preview pagination", async () => {
    vi.stubGlobal("CompressionStream", undefined);

    const { container } = render(<ResumeDocument resume={SAMPLE_RESUME} />);
    const pageEl = container.querySelector<HTMLElement>(".resume-page")!;
    mockLayout(pageEl, 1800);

    const bytes = await buildResumePdfBytes(pageEl, SAMPLE_RESUME);
    const pdf = new TextDecoder("latin1").decode(bytes);

    expect(pdf).toContain("/Type /Pages /Count 2");
  });

  it("renders sidebar templates with PrintBackdrop and US Letter dimensions", async () => {
    vi.stubGlobal("CompressionStream", undefined);
    const sidebarResume = {
      ...SAMPLE_RESUME,
      design: {
        ...SAMPLE_RESUME.design,
        template: "atlantic" as const,
        paper: "letter" as const,
        style: {
          ...SAMPLE_RESUME.design.style,
          contactIcons: true,
          contactDisplay: "icons-text" as const,
        },
      },
    };
    const { container } = render(<ResumeDocument resume={sidebarResume} />);
    const pageEl = container.querySelector<HTMLElement>(".resume-page")!;
    mockLayout(pageEl, 950);
    const backdrop = pageEl.querySelector<HTMLElement>(
      '[data-print-backdrop="true"]',
    )!;
    backdrop.getBoundingClientRect = () => makeRect(0, 0, 260, 1056);
    backdrop.style.backgroundColor = "rgb(31, 58, 95)";

    const bytes = await buildResumePdfBytes(pageEl, sidebarResume);
    const pdf = new TextDecoder("latin1").decode(bytes);

    expect(pdf).toContain("/MediaBox [0 0 612 792]");
    expect(pdf).toContain("0.12 0.23 0.37 rg 0 0 195 792 re f");
  });

  it("triggers a direct .pdf file download via an anchor click without window.print", async () => {
    const printSpy = vi.spyOn(window, "print").mockImplementation(() => {});
    const createUrl = vi
      .spyOn(URL, "createObjectURL")
      .mockReturnValue("blob:folio-test-pdf");
    const revokeUrl = vi
      .spyOn(URL, "revokeObjectURL")
      .mockImplementation(() => {});
    const clickSpy = vi
      .spyOn(HTMLAnchorElement.prototype, "click")
      .mockImplementation(() => {});

    const { container } = render(<ResumeDocument resume={SAMPLE_RESUME} />);
    const pageEl = container.querySelector<HTMLElement>(".resume-page")!;
    mockLayout(pageEl, 950);

    await downloadResumePdf(pageEl, SAMPLE_RESUME);

    expect(printSpy).not.toHaveBeenCalled();
    expect(createUrl).toHaveBeenCalledTimes(1);
    expect(clickSpy).toHaveBeenCalledTimes(1);
    const anchor = clickSpy.mock.instances[0] as HTMLAnchorElement;
    expect(anchor.download).toBe(`${SAMPLE_RESUME.basics.name} – Resume.pdf`);
    expect(anchor.href).toBe("blob:folio-test-pdf");
    expect(revokeUrl).not.toHaveBeenCalled();
  });
});
