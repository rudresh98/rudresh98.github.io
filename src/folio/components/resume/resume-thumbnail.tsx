import { getPaper } from "@/folio/lib/resume/design-options";
import type { Resume } from "@/folio/lib/resume/types";
import { ResumeDocument } from "./resume-document";

/**
 * A static, scaled-down first page. The width is fixed so the scale can be
 * computed on the server and the thumbnail renders without layout shift.
 */
export function ResumeThumbnail({
  resume,
  width,
  className = "",
}: {
  resume: Resume;
  width: number;
  className?: string;
}) {
  const paper = getPaper(resume.design.paper);
  const scale = width / paper.widthPx;
  return (
    <div
      className={`relative overflow-hidden bg-white ${className}`}
      style={{ width, height: Math.round(paper.heightPx * scale) }}
      aria-hidden
      inert
    >
      <div
        className="absolute top-0 left-0 origin-top-left"
        style={{ transform: `scale(${scale})` }}
      >
        <ResumeDocument resume={resume} />
      </div>
    </div>
  );
}
