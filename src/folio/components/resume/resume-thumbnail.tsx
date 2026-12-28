import { getPaper } from "@/folio/lib/resume/design-options";
import type { Resume } from "@/folio/lib/resume/types";
import { ResumeDocument } from "./resume-document";
import { DecorativeResumeContext } from "./templates/decorative";

/**
 * A static, scaled-down first page. The width is fixed so the scale can be
 * computed on the server and the thumbnail renders without layout shift.
 *
 * It is a picture of a template, not content: hidden from assistive
 * technology, kept out of search snippets, and rendered through the
 * decorative context so its sample name is not a heading and its sample
 * links are not links.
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
      data-nosnippet
    >
      <div
        className="absolute top-0 left-0 origin-top-left"
        style={{ transform: `scale(${scale})` }}
      >
        <DecorativeResumeContext value>
          <ResumeDocument resume={resume} />
        </DecorativeResumeContext>
      </div>
    </div>
  );
}
