import { visibleSections } from "@/folio/lib/resume/format";
import {
  ContactList,
  Flow,
  Section,
  type HeadingComponent,
  type TemplateProps,
} from "./shared";

const Heading: HeadingComponent = ({ children }) => (
  <h2 className="mb-[0.4em] text-[1.05em] font-semibold text-(--accent)">
    {children}
  </h2>
);

// Entries hang off a vertical timeline; contact details sit in a tinted strip.
export function Trail({ resume }: TemplateProps) {
  const { basics } = resume;
  return (
    <div className="px-(--r-px) py-(--r-py)">
      <Flow>
        <header className="mb-(--r-gap)">
          <h1 className="text-[2.3em] leading-[1.1] font-semibold tracking-tight">
            {basics.name}
          </h1>
          {basics.title && (
            <p className="mt-[0.15em] text-[1.1em] text-(--r-muted)">
              {basics.title}
            </p>
          )}
          <ContactList
            resume={resume}
            layout="inline"
            className="mt-[0.8em] rounded-[0.4em] bg-(--accent-soft) px-[0.9em] py-[0.35em] text-[0.92em]"
          />
        </header>
        <div className="space-y-(--r-gap)">
          {visibleSections(resume).map((key) => (
            <Section
              key={key}
              resume={resume}
              sectionKey={key}
              Heading={Heading}
              entries="timeline"
            />
          ))}
        </div>
      </Flow>
    </div>
  );
}
