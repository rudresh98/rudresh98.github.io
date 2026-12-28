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
  <H2 className="mb-[0.45em] border-b-[1.5px] border-(--r-ink) pb-[0.18em] text-[0.84em] font-bold tracking-[0.14em] text-(--r-ink) uppercase">
    {children}
  </H2>
);

// FlowCV McKinsey archetype: classic consulting single-column with uppercase name, crisp rules, and inline skills.
export function McKinsey({ resume }: TemplateProps) {
  const { basics } = resume;
  return (
    <div className="px-(--r-px) py-(--r-py)">
      <Flow>
        <header className="mb-[calc(var(--r-gap)*0.9)] border-b-[2px] border-(--r-ink) pb-[0.7em] text-center">
          <H1 className="text-[2.05em] leading-[1.1] font-bold tracking-[0.08em] uppercase">
            {basics.name}
          </H1>
          {basics.title && (
            <p className="mt-[0.2em] text-[1em] font-medium text-(--r-muted)">
              {basics.title}
            </p>
          )}
          <ContactList
            resume={resume}
            layout="inline"
            className="mt-[0.45em] justify-center text-[0.88em] text-(--r-muted)"
          />
        </header>
        <div className="space-y-[calc(var(--r-gap)*0.9)]">
          {visibleSections(resume).map((key) => (
            <Section
              key={key}
              resume={resume}
              sectionKey={key}
              Heading={Heading}
              skills="single-line"
            />
          ))}
        </div>
      </Flow>
    </div>
  );
}
