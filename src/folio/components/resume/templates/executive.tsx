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
  <H2 className="mb-[0.45em] border-b-[1.5px] border-(--r-ink) pb-[0.2em] text-[0.85em] font-bold tracking-[0.14em] uppercase">
    {children}
  </H2>
);

// McKinsey / Executive archetype: crisp corporate single column, dark rules, single-line skills.
export function Executive({ resume }: TemplateProps) {
  const { basics } = resume;
  return (
    <div className="px-(--r-px) py-(--r-py)">
      <Flow>
        <header className="mb-(--r-gap) border-b-2 border-(--r-ink) pb-[0.75em] text-center">
          <H1 className="text-[2.25em] leading-[1.08] font-bold tracking-[0.04em] uppercase">
            {basics.name}
          </H1>
          {basics.title && (
            <p className="mt-[0.2em] text-[1.05em] font-medium text-(--accent)">
              {basics.title}
            </p>
          )}
          <ContactList
            resume={resume}
            layout="inline"
            className="mt-[0.5em] justify-center text-[0.9em] text-(--r-muted)"
          />
        </header>
        <div className="space-y-(--r-gap)">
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
