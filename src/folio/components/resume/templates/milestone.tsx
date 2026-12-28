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
  <H2 className="mb-[0.55em] flex items-center gap-[0.5em] border-b border-black/10 pb-[0.25em] text-[0.88em] font-bold tracking-[0.11em] text-(--accent) uppercase">
    <span
      className="inline-block size-[0.45em] rounded-full bg-(--accent)"
      aria-hidden
    />
    {children}
  </H2>
);

// Clean single-column layout with a dedicated vertical timeline in the Experience section.
export function Milestone({ resume }: TemplateProps) {
  const { basics } = resume;
  return (
    <div className="px-(--r-px) py-(--r-py)">
      <Flow>
        <header className="mb-(--r-gap) border-b-[1.5px] border-(--accent) pb-[0.85em]">
          <H1 className="text-[2.25em] leading-[1.08] font-bold tracking-tight text-(--r-ink)">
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
            className="mt-[0.65em] text-[0.9em] text-(--r-muted)"
          />
        </header>

        <div className="space-y-(--r-gap)">
          {visibleSections(resume).map((key) => (
            <Section
              key={key}
              resume={resume}
              sectionKey={key}
              Heading={Heading}
              entries={key === "experience" ? "timeline" : "split"}
            />
          ))}
        </div>
      </Flow>
    </div>
  );
}
