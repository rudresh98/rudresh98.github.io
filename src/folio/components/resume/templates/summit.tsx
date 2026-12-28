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
  <H2 className="mb-[0.5em] flex items-center gap-[0.55em] text-[1.05em] font-semibold">
    <span
      className="size-[0.55em] shrink-0 rounded-[1px] bg-(--accent)"
      aria-hidden
    />
    {children}
  </H2>
);

// Solid accent banner across the top, single column below.
export function Summit({ resume }: TemplateProps) {
  const { basics } = resume;
  return (
    <div>
      <header className="bg-(--accent) px-(--r-px) pt-(--r-py) pb-[calc(var(--r-py)*0.55)] text-white">
        <H1 className="text-[2.4em] leading-[1.1] font-semibold tracking-tight">
          {basics.name}
        </H1>
        {basics.title && (
          <p className="mt-[0.2em] text-[1.15em] opacity-90">{basics.title}</p>
        )}
        <ContactList
          resume={resume}
          layout="inline"
          className="mt-[0.8em] text-[0.92em] opacity-90"
        />
      </header>
      <div className="px-(--r-px) pt-[calc(var(--r-py)*0.6)] pb-(--r-py)">
        <Flow className="space-y-(--r-gap)">
          {visibleSections(resume).map((key) => (
            <Section
              key={key}
              resume={resume}
              sectionKey={key}
              Heading={Heading}
            />
          ))}
        </Flow>
      </div>
    </div>
  );
}
