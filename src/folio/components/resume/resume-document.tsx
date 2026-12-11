import type { CSSProperties } from "react";
import {
  DEFAULT_METRICS,
  FONT_OPTIONS,
  HEADING_SIZE_SCALE,
  NAME_SIZE_SCALE,
  NAME_WEIGHT_VALUE,
  getPaper,
} from "@/folio/lib/resume/design-options";
import type { Resume } from "@/folio/lib/resume/types";
import { getTemplate } from "./templates/registry";

/**
 * One resume rendered at true paper size. Design settings become CSS custom
 * properties that the templates read, so a template never needs to know
 * which font, size or spacing the user picked.
 */
export function ResumeDocument({ resume }: { resume: Resume }) {
  const { design } = resume;
  const paper = getPaper(design.paper);
  const font =
    FONT_OPTIONS.find((f) => f.id === design.font) ?? FONT_OPTIONS[0];
  const metrics = { ...DEFAULT_METRICS, ...design.metrics };
  const { Component } = getTemplate(design.template);

  const style = {
    "--accent": design.accent,
    "--r-font": font.cssVar,
    "--r-fs": `${metrics.fontSize}pt`,
    "--r-lh": String(metrics.lineHeight),
    "--r-gap": `${metrics.sectionGap}em`,
    "--r-entry-gap": `${metrics.entryGap}em`,
    "--r-inline-gap": `${metrics.inlineGap}em`,
    "--r-px": `${metrics.marginX}mm`,
    "--r-py": `${metrics.marginY}mm`,
    "--r-name-scale": NAME_SIZE_SCALE[design.style.nameSize],
    "--r-name-weight": NAME_WEIGHT_VALUE[design.style.nameWeight],
    "--r-h2-scale": HEADING_SIZE_SCALE[design.style.headingSize],
    "--r-page-w": paper.width,
    "--r-page-h": paper.height,
  } as CSSProperties;

  return (
    <div
      className="resume-page"
      style={style}
      data-header-align={design.style.headerAlign}
      data-title-position={design.style.titlePosition}
      data-name-size={design.style.nameSize}
      data-name-weight={design.style.nameWeight}
      data-heading-style={design.style.headingStyle}
      data-heading-case={design.style.headingCase}
      data-heading-size={design.style.headingSize}
      data-bullet={design.style.bullet}
      data-contact-separator={design.style.contactSeparator}
    >
      <Component resume={resume} />
    </div>
  );
}
