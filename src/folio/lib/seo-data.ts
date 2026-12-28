// Browser-safe copy & structured-data source of truth for Folio (/resume-builder).
// Shared by landing.tsx, JSON-LD helpers in src/lib/seo.ts, and llms-full.txt so
// visible page content, schema markup, and AI answer-engine text stay in sync.

export interface FolioStep {
  code: string;
  title: string;
  body: string;
}

export interface FolioCapability {
  label: string;
  detail: string;
}

export interface FolioFaq {
  question: string;
  answer: string;
}

// How many templates the registry holds, as a number and as the word that opens a sentence. Copy, search
// descriptions, and schema all state it, so it lives here as plain data (the registry imports every template
// component and cannot be read from the SEO module); src/test/folio-thumbnail.test.tsx keeps it equal to the registry.
export const FOLIO_TEMPLATE_COUNT = 31;
export const FOLIO_TEMPLATE_COUNT_WORDS = "Thirty-one";

export const FOLIO_SUMMARY = `Folio is a free, browser-based resume builder created by Rudresh Oza. It offers ${FOLIO_TEMPLATE_COUNT} structural templates, exact millimeter margin and point typography controls, local-first storage in your browser, PDF/DOCX/TXT import, and selectable ATS-readable PDF export at A4 or US Letter dimensions with zero watermarks.`;

export const FOLIO_STEPS: FolioStep[] = [
  {
    code: "01",
    title: "Select a structure",
    body: `${FOLIO_TEMPLATE_COUNT_WORDS} layouts across Simple, Modern, Executive, Creative, and Compact styles. Switch anytime without retyping.`,
  },
  {
    code: "02",
    title: "Draft or import",
    body: "Type directly or import an existing PDF, DOCX, or TXT resume locally in your browser. Prefix any line with a dash for bullets.",
  },
  {
    code: "03",
    title: "Dial in geometry",
    body: "Adjust margins in millimeters, font size in points, line height, entry spacing, inline gaps, and skills layouts live.",
  },
  {
    code: "04",
    title: "Export clean PDF",
    body: "Download a selectable, ATS-readable PDF directly to your device at true A4 or US Letter dimensions with zero watermarks.",
  },
];

export const FOLIO_CAPABILITIES: FolioCapability[] = [
  {
    label: "Live paper canvas",
    detail:
      "Every edit renders immediately at true A4 or US Letter scale with automatic page-break indicators.",
  },
  {
    label: "Exact margin & gap sliders",
    detail:
      "Control left/right and top/bottom margins, line height, section gaps, entry spacing, and inline item gaps.",
  },
  {
    label: "ATS-readable typography",
    detail:
      "Real selectable text and standard semantic headings — never rasterized images.",
  },
  {
    label: "Flexible skills & headers",
    detail:
      "Render skills as single-line, bullets, grouped rows, tags, or 2-column grids. Toggle contact icons and alignment.",
  },
  {
    label: "Section reordering",
    detail:
      "Move sections up or down, rename headings, or hide sections per application.",
  },
  {
    label: "Saved in your browser",
    detail:
      "Your resume is saved in your browser with no account. If you sign in with Google, a copy is also saved to your account so you can reopen it on another device.",
  },
];

export const FOLIO_FAQ: FolioFaq[] = [
  {
    question: "Is Folio completely free?",
    answer:
      "Yes. Every template, spacing control, and PDF export is free with no watermark and no export limit. Downloading the PDF needs a free Google sign-in.",
  },
  {
    question: "Where is my resume saved?",
    answer:
      "In your browser’s local storage on this device. If you sign in with Google, a copy is also saved to your account so you can reopen it on another device, and you can delete that copy from the Account page. Until you sign in, your resume stays in your browser. Keep a PDF copy of anything important before clearing browser data.",
  },
  {
    question: "How do I export a PDF?",
    answer:
      "Click “Download PDF” in the editor and sign in with Google when asked—your selectable, ATS-readable PDF file downloads directly to your device.",
  },
  {
    question: "Will applicant tracking systems parse it?",
    answer:
      "Yes. Folio outputs selectable text with semantic section headings. For strict legacy ATS portals, choose one of the single-column Simple or Executive templates.",
  },
  {
    question: "Can I switch templates after writing my resume?",
    answer:
      "Yes. Content and design are stored separately, so switching templates immediately reflows your existing text.",
  },
];
