import { visibleSections } from "@/folio/lib/resume/format";
import {
  ContactList,
  Flow,
  Section,
  type HeadingComponent,
  type TemplateProps,
} from "./shared";
import { H1, H2 } from "./headings";

const Heading: HeadingComponent = ({ children }) => (
  <H2 className="mb-[0.38em] flex items-center gap-[0.55em] text-[0.82em] font-bold tracking-[0.12em] text-(--accent) uppercase">
    {children}
    <span className="h-px flex-1 bg-(--accent)/35" aria-hidden />
  </H2>
);

// Precision Line / Teal Compact archetype: dense 1-page layout for senior resumes with inline header and 2-col skills.
export function Compact({ resume }: TemplateProps) {
  const { basics } = resume;
  return (
    <div className="px-[calc(var(--r-px)*0.82)] py-[calc(var(--r-py)*0.8)]">
      <Flow>
        <header className="mb-[calc(var(--r-gap)*0.8)] border-b border-(--accent) pb-[0.6em]">
          <div className="flex flex-wrap items-baseline justify-between gap-x-[1em] gap-y-[0.15em]">
            <H1 className="text-[2.05em] leading-[1.05] font-bold tracking-tight">
              {basics.name}
            </H1>
            {basics.title && (
              <p className="text-[1.05em] font-medium text-(--accent)">
                {basics.title}
              </p>
            )}
          </div>
          <ContactList
            resume={resume}
            layout="inline"
            className="mt-[0.4em] text-[0.88em] text-(--r-muted)"
          />
        </header>
        <div className="space-y-[calc(var(--r-gap)*0.85)]">
          {visibleSections(resume).map((key) => (
            <Section
              key={key}
              resume={resume}
              sectionKey={key}
              Heading={Heading}
              skills="grid"
            />
          ))}
        </div>
      </Flow>
    </div>
  );
}
