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
  <H2 className="mb-[0.5em] border-b border-(--accent)/30 pb-[0.2em] text-[0.86em] font-semibold tracking-[0.16em] text-(--accent) uppercase">
    {children}
  </H2>
);

// Teal Editorial / Wine Serif archetype: oversized editorial name, double-rule header divider, refined typography.
export function Editorial({ resume }: TemplateProps) {
  const { basics } = resume;
  return (
    <div className="px-(--r-px) py-(--r-py)">
      <Flow>
        <header className="mb-(--r-gap) border-b-[3px] border-double border-(--accent)/60 pb-[0.95em]">
          <H1 className="text-[2.75em] leading-[1.02] font-semibold tracking-tight">
            {basics.name}
          </H1>
          {basics.title && (
            <p className="mt-[0.22em] text-[1.18em] italic text-(--accent)">
              {basics.title}
            </p>
          )}
          <ContactList
            resume={resume}
            layout="inline"
            className="mt-[0.65em] text-[0.92em] text-(--r-muted)"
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
