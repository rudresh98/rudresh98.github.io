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
  <H2 className="mb-[0.55em] flex items-center gap-[0.8em] text-[0.85em] font-semibold tracking-[0.18em] uppercase">
    <span className="h-px flex-1 bg-(--accent)/40" aria-hidden />
    {children}
    <span className="h-px flex-1 bg-(--accent)/40" aria-hidden />
  </H2>
);

// Centered, bookish header with ruled headings; reads best in a serif.
export function Ledger({ resume }: TemplateProps) {
  const { basics } = resume;
  return (
    <div className="px-(--r-px) py-(--r-py)">
      <Flow>
        <header className="mb-(--r-gap) text-center">
          <H1 className="text-[2.4em] leading-[1.1] font-semibold tracking-tight">
            {basics.name}
          </H1>
          {basics.title && (
            <p className="mt-[0.2em] text-[1.05em] tracking-[0.08em] text-(--accent) uppercase">
              {basics.title}
            </p>
          )}
          <ContactList
            resume={resume}
            layout="inline"
            className="mt-[0.7em] justify-center text-[0.92em] text-(--r-muted)"
          />
        </header>
        <div className="space-y-(--r-gap)">
          {visibleSections(resume).map((key) => (
            <Section
              key={key}
              resume={resume}
              sectionKey={key}
              Heading={Heading}
            />
          ))}
        </div>
      </Flow>
    </div>
  );
}
