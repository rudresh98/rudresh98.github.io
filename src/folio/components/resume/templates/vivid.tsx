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
  <H2 className="mb-[0.5em] inline-block rounded-full bg-(--accent-soft) px-[0.75em] py-[0.14em] text-[0.82em] font-bold tracking-[0.1em] text-(--accent) uppercase">
    {children}
  </H2>
);

// Creative Accent / Plum Accent archetype: rounded inset header card with pill section badges and tag skills.
export function Vivid({ resume }: TemplateProps) {
  const { basics } = resume;
  return (
    <div className="px-(--r-px) py-(--r-py)">
      <Flow>
        <header className="mb-(--r-gap) rounded-[0.65em] bg-(--accent) px-[1.4em] py-[1.15em] text-white">
          <H1 className="text-[2.25em] leading-[1.08] font-bold tracking-tight">
            {basics.name}
          </H1>
          {basics.title && (
            <p className="mt-[0.2em] text-[1.1em] font-medium opacity-90">
              {basics.title}
            </p>
          )}
          <ContactList
            resume={resume}
            layout="inline"
            className="mt-[0.65em] text-[0.9em] opacity-90"
          />
        </header>
        <div className="space-y-(--r-gap)">
          {visibleSections(resume).map((key) => (
            <Section
              key={key}
              resume={resume}
              sectionKey={key}
              Heading={Heading}
              skills="tags"
            />
          ))}
        </div>
      </Flow>
    </div>
  );
}
