import { visibleSections } from "@/folio/lib/resume/format";
import type { SectionKey } from "@/folio/lib/resume/types";
import {
  ContactList,
  DatedGrid,
  Flow,
  SectionBody,
  type TemplateProps,
} from "./shared";

const UNDATED: SectionKey[] = ["summary", "skills", "languages"];

// Dates in their own left column so a career reads top to bottom at a glance.
export function Chronicle({ resume }: TemplateProps) {
  const { basics } = resume;
  return (
    <div className="px-(--r-px) py-(--r-py)">
      <Flow>
        <header className="mb-(--r-gap) border-b-[1.5px] border-(--r-ink) pb-[0.9em]">
          <h1 className="text-[2.3em] leading-[1.1] font-semibold tracking-tight">
            {basics.name}
          </h1>
          {basics.title && (
            <p className="mt-[0.15em] text-[1.1em] text-(--accent)">
              {basics.title}
            </p>
          )}
          <ContactList
            resume={resume}
            layout="inline"
            className="mt-[0.55em] text-[0.92em] text-(--r-muted)"
          />
        </header>
        <div className="space-y-(--r-gap)">
          {visibleSections(resume).map((key) => (
            <section key={key}>
              <DatedGrid>
                <h2 className="mb-[0.4em] text-[0.82em] font-semibold tracking-[0.14em] text-(--accent) uppercase">
                  {resume.sectionMeta[key].title}
                </h2>
              </DatedGrid>
              {UNDATED.includes(key) ? (
                <DatedGrid>
                  <SectionBody resume={resume} sectionKey={key} />
                </DatedGrid>
              ) : (
                <SectionBody resume={resume} sectionKey={key} entries="dated" />
              )}
            </section>
          ))}
        </div>
      </Flow>
    </div>
  );
}
