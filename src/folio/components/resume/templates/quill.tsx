import { visibleSections } from "@/folio/lib/resume/format";
import {
  ContactList,
  Flow,
  PrintBackdrop,
  SectionBody,
  type TemplateProps,
} from "./shared";
import { H1, H2 } from "./headings";

// Minimal layout: a thin accent rule on the left edge and section titles in
// their own column beside the content.
export function Quill({ resume }: TemplateProps) {
  const { basics } = resume;
  return (
    <div className="flex flex-1">
      <PrintBackdrop className="left-0 w-[5px] bg-(--accent)" />
      <div className="w-[5px] shrink-0 bg-(--accent)" aria-hidden />
      <div className="flex-1 px-(--r-px) py-(--r-py)">
        <Flow>
          <header className="mb-(--r-gap) grid grid-cols-[24%_1fr] gap-x-[6mm]">
            <div />
            <div>
              <H1 className="text-[2.3em] leading-[1.1] font-semibold tracking-tight">
                {basics.name}
              </H1>
              {basics.title && (
                <p className="mt-[0.15em] text-[1.1em] text-(--accent)">
                  {basics.title}
                </p>
              )}
              <ContactList
                resume={resume}
                layout="inline"
                className="mt-[0.6em] text-[0.92em] text-(--r-muted)"
              />
            </div>
          </header>
          <div className="space-y-(--r-gap)">
            {visibleSections(resume).map((key) => (
              <section
                key={key}
                className="grid grid-cols-[24%_1fr] gap-x-[6mm]"
              >
                <H2 className="pt-[0.15em] text-[0.8em] font-semibold tracking-[0.14em] text-(--accent) uppercase">
                  {resume.sectionMeta[key].title}
                </H2>
                <SectionBody resume={resume} sectionKey={key} />
              </section>
            ))}
          </div>
        </Flow>
      </div>
    </div>
  );
}
