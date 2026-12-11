import { useEffect, useRef, useState } from "react";
import { Check, FileText, Upload, X } from "@/folio/components/icons";
import { TEMPLATES } from "@/folio/components/resume/templates/registry";
import { extractResumeText } from "@/folio/lib/resume/extract-text";
import {
  parseResumeText,
  type ParsedResumeContent,
} from "@/folio/lib/resume/parse-resume";
import { importResumeContent } from "@/folio/lib/resume/store";
import type { TemplateId } from "@/folio/lib/resume/types";

interface ImportResumeModalProps {
  open: boolean;
  currentTemplate: TemplateId;
  onClose: () => void;
}

export function ImportResumeModal({
  open,
  currentTemplate,
  onClose,
}: ImportResumeModalProps) {
  const [selectedTemplate, setSelectedTemplate] =
    useState<TemplateId>(currentTemplate);
  const [dragging, setDragging] = useState(false);
  const [loading, setLoading] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [parsed, setParsed] = useState<ParsedResumeContent | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const resetState = () => {
    setFileName(null);
    setError(null);
    setParsed(null);
    setLoading(false);
    if (inputRef.current) inputRef.current.value = "";
  };

  const handleClose = () => {
    resetState();
    onClose();
  };

  const processFile = async (file: File) => {
    setError(null);
    setParsed(null);
    setFileName(file.name);
    setLoading(true);
    try {
      const text = await extractResumeText(file);
      const result = parseResumeText(text);
      setParsed(result);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to read the resume file.",
      );
    } finally {
      setLoading(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) void processFile(file);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) void processFile(file);
  };

  const handleApply = () => {
    if (!parsed) return;
    importResumeContent(parsed, selectedTemplate);
    handleClose();
  };

  const sectionCounts = parsed
    ? [
        { label: "Experience", count: parsed.sections.experience.length },
        { label: "Education", count: parsed.sections.education.length },
        { label: "Projects", count: parsed.sections.projects.length },
        { label: "Skills", count: parsed.sections.skills.length },
        { label: "Languages", count: parsed.sections.languages.length },
        {
          label: "Certifications",
          count: parsed.sections.certifications.length,
        },
      ].filter((item) => item.count > 0)
    : [];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/55 p-4 print:hidden"
      onClick={handleClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="import-modal-title"
        className="w-full max-w-lg rounded-lg border border-line-strong bg-surface p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-[0.7rem] font-medium tracking-[0.12em] text-accent uppercase">
              Local Import · Private
            </p>
            <h2
              id="import-modal-title"
              className="mt-1 text-lg font-semibold tracking-tight text-ink"
            >
              Import an existing resume
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-ink-muted">
              Upload a PDF, DOCX, or TXT file. Everything is parsed locally in
              your browser and applied to your chosen template.
            </p>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close import dialog"
            className="inline-flex size-7 shrink-0 items-center justify-center rounded text-ink-muted transition-colors hover:bg-paper-deep hover:text-ink"
          >
            <X className="size-4" />
          </button>
        </div>

        {/* Dropzone */}
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={handleDrop}
          onClick={() => inputRef.current?.click()}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              inputRef.current?.click();
            }
          }}
          className={`mt-5 flex cursor-pointer flex-col items-center justify-center rounded-md border border-dashed px-5 py-7 text-center transition-colors ${
            dragging
              ? "border-accent bg-accent-soft/50"
              : "border-line-strong/60 bg-paper hover:border-ink"
          }`}
        >
          <input
            ref={inputRef}
            type="file"
            accept=".pdf,.docx,.txt,.md"
            onChange={handleFileChange}
            className="hidden"
          />
          <div className="inline-flex size-10 items-center justify-center rounded-md border border-line bg-surface text-ink">
            {fileName ? (
              <FileText className="size-5" />
            ) : (
              <Upload className="size-5" />
            )}
          </div>
          <p className="mt-3 text-sm font-medium text-ink">
            {loading
              ? "Reading resume…"
              : fileName
                ? fileName
                : "Drop your resume here or click to browse"}
          </p>
          <p className="mt-1 font-mono text-[0.7rem] text-ink-muted uppercase">
            PDF · DOCX · TXT · Max 10 MB
          </p>
        </div>

        {error ? (
          <div
            role="alert"
            className="mt-4 rounded-md border border-accent bg-accent-soft px-3.5 py-2.5 text-xs text-accent-strong"
          >
            {error}
          </div>
        ) : null}

        {parsed ? (
          <div className="mt-4 rounded-md border border-line bg-paper p-4">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-mono text-[0.7rem] font-medium tracking-[0.08em] text-ink uppercase">
                <Check className="size-3.5 text-accent" />
                Content extracted
              </span>
              <button
                type="button"
                onClick={resetState}
                className="text-xs font-medium text-ink-muted underline underline-offset-2 hover:text-ink"
              >
                Choose another file
              </button>
            </div>

            <div className="mt-2.5 text-sm">
              <p className="font-semibold text-ink">
                {parsed.basics.name || "Untitled Candidate"}
              </p>
              {parsed.basics.title || parsed.basics.email ? (
                <p className="mt-0.5 text-xs text-ink-muted">
                  {[parsed.basics.title, parsed.basics.email]
                    .filter(Boolean)
                    .join(" · ")}
                </p>
              ) : null}
            </div>

            {sectionCounts.length > 0 ? (
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {sectionCounts.map((item) => (
                  <li
                    key={item.label}
                    className="rounded border border-line bg-surface px-2 py-0.5 font-mono text-[0.68rem] text-ink"
                  >
                    {item.label}: {item.count}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-2 text-xs text-ink-muted">
                Header details extracted. You can fine-tune individual sections
                in the editor.
              </p>
            )}
          </div>
        ) : null}

        {/* Target template selector */}
        <div className="mt-4">
          <label
            htmlFor="import-template-select"
            className="block font-mono text-[0.7rem] font-medium tracking-[0.08em] text-ink-muted uppercase"
          >
            Apply to template
          </label>
          <select
            id="import-template-select"
            value={selectedTemplate}
            onChange={(e) => setSelectedTemplate(e.target.value as TemplateId)}
            className="mt-1.5 h-9 w-full rounded-md border border-line bg-paper px-3 text-xs font-medium text-ink focus:border-ink focus:outline-none"
          >
            {TEMPLATES.map((t) => (
              <option key={t.id} value={t.id}>
                {t.name} ({t.category})
                {t.id === currentTemplate ? " — Current" : ""}
              </option>
            ))}
          </select>
        </div>

        <div className="mt-6 flex items-center justify-end gap-2 border-t border-line pt-4">
          <button
            type="button"
            onClick={handleClose}
            className="inline-flex h-9 items-center rounded-md border border-line bg-paper px-4 text-xs font-medium text-ink transition-colors hover:border-ink"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={!parsed || loading}
            onClick={handleApply}
            className="inline-flex h-9 items-center gap-1.5 rounded-md bg-ink px-4 text-xs font-semibold text-paper transition-colors hover:bg-accent disabled:cursor-not-allowed disabled:opacity-45"
          >
            Apply to template
          </button>
        </div>
      </div>
    </div>
  );
}
