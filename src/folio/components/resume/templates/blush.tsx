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
  <H2 className="mb-[0.55em] flex items-center gap-[0.45em] text-[0.84em] font-semibold tracking-[0.12em] text-(--accent) uppercase">
    <span
      className="inline-block h-[0.45em] w-[0.45em] rounded-full bg-(--accent)"
      aria-hidden
    />
    {children}
  </H2>
);

// FlowCV Simple Blush archetype: soft tinted top header card with rounded corners and dot-accented section headings.
export function Blush({ resume }: TemplateProps) {
  const { basics } = resume;
  return (
    <div className="px-(--r-px) py-(--r-py)">
      <Flow>
        <header className="mb-(--r-gap) rounded-[0.65em] bg-(--accent-soft) px-[1.35em] py-[1.15em]">
          <H1 className="text-[2.2em] leading-[1.1] font-semibold tracking-tight text-(--r-ink)">
            {basics.name}
          </H1>
          {basics.title && (
            <p className="mt-[0.18em] text-[1.08em] font-medium text-(--accent)">
              {basics.title}
            </p>
          )}
          <ContactList
            resume={resume}
            layout="inline"
            className="mt-[0.55em] text-[0.9em] text-(--r-muted)"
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
