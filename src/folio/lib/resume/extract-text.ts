const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB

const ACCEPTED_EXTENSIONS = [".pdf", ".docx", ".txt", ".md"] as const;

export function getFileExtension(filename: string): string {
  const dot = filename.lastIndexOf(".");
  return dot >= 0 ? filename.slice(dot).toLowerCase() : "";
}

export function isSupportedResumeFile(file: File): boolean {
  const ext = getFileExtension(file.name);
  return (ACCEPTED_EXTENSIONS as readonly string[]).includes(ext);
}

interface PdfTextItem {
  str: string;
  transform: number[];
  hasEOL?: boolean;
}

async function extractPdfText(arrayBuffer: ArrayBuffer): Promise<string> {
  const pdfjs = await import("pdfjs-dist");

  // Configure worker using the matching CDN version if not already set.
  if (!pdfjs.GlobalWorkerOptions.workerSrc) {
    pdfjs.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;
  }

  const loadingTask = pdfjs.getDocument({ data: new Uint8Array(arrayBuffer) });
  const pdf = await loadingTask.promise;
  const pageTexts: string[] = [];

  for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
    const page = await pdf.getPage(pageNum);
    const content = await page.getTextContent();

    // Group items into visual lines by Y coordinate (within a 3pt tolerance),
    // then sort each line left-to-right by X coordinate.
    const lines: { y: number; items: { x: number; text: string }[] }[] = [];

    for (const raw of content.items) {
      if (!("str" in raw)) continue;
      const item = raw as PdfTextItem;
      const text = item.str;
      if (!text.trim()) continue;

      const x = item.transform[4] ?? 0;
      const y = item.transform[5] ?? 0;

      let line = lines.find((l) => Math.abs(l.y - y) <= 3);
      if (!line) {
        line = { y, items: [] };
        lines.push(line);
      }
      line.items.push({ x, text });
    }

    // PDF coordinates have Y increasing upward, so sort descending for top-to-bottom.
    lines.sort((a, b) => b.y - a.y);

    const formattedLines = lines.map((line) => {
      line.items.sort((a, b) => a.x - b.x);
      return line.items
        .map((i) => i.text)
        .join(" ")
        .replace(/\s+/g, " ")
        .trim();
    });

    pageTexts.push(formattedLines.filter(Boolean).join("\n"));
  }

  return pageTexts.join("\n\n").trim();
}

async function extractDocxText(arrayBuffer: ArrayBuffer): Promise<string> {
  const mammoth = await import("mammoth");
  const result = await mammoth.extractRawText({ arrayBuffer });
  return result.value.trim();
}

export async function extractResumeText(file: File): Promise<string> {
  if (file.size > MAX_FILE_SIZE_BYTES) {
    throw new Error("File is too large. Please upload a resume under 10 MB.");
  }

  if (!isSupportedResumeFile(file)) {
    throw new Error(
      "Unsupported file format. Please upload a PDF, DOCX, or TXT file.",
    );
  }

  const ext = getFileExtension(file.name);

  if (ext === ".txt" || ext === ".md") {
    const text = (await file.text()).trim();
    if (!text) throw new Error("The uploaded text file appears to be empty.");
    return text;
  }

  const arrayBuffer = await file.arrayBuffer();

  if (ext === ".docx") {
    const text = await extractDocxText(arrayBuffer);
    if (!text)
      throw new Error("Could not extract any text from this DOCX file.");
    return text;
  }

  if (ext === ".pdf") {
    const text = await extractPdfText(arrayBuffer);
    if (!text) {
      throw new Error(
        "No selectable text was found in this PDF. Scanned image PDFs cannot be parsed locally.",
      );
    }
    return text;
  }

  throw new Error("Unsupported file format.");
}
