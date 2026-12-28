import { visibleSections } from "@/folio/lib/resume/format";
import {
  ContactList,
  Flow,
  Section,
  initials,
  type HeadingComponent,
  type TemplateProps,
} from "./shared";
import { H1, H2 } from "./headings";

const Heading: HeadingComponent = ({ children }) => (
  <H2 className="mb-[0.4em] text-[1em] font-semibold text-(--accent)">
    {children}
    <span
      className="mt-[0.15em] block h-[2px] w-[1.8em] bg-(--accent)"
      aria-hidden
    />
  </H2>
);

// Initials in a solid accent tile beside the name, short underline headings.
export function Monogram({ resume }: TemplateProps) {
  const { basics } = resume;
  const mark = initials(basics.name);
  return (
    <div className="px-(--r-px) py-(--r-py)">
      <Flow>
        <header className="mb-(--r-gap) flex items-center gap-[1.1em]">
          {mark && (
            <div
              className="flex size-[3.9em] shrink-0 items-center justify-center rounded-[0.5em] bg-(--accent) text-[1.15em] font-semibold tracking-[0.04em] text-white"
              aria-hidden
            >
              {mark}
            </div>
          )}
          <div className="min-w-0">
            <H1 className="text-[2.1em] leading-[1.1] font-semibold tracking-tight">
              {basics.name}
            </H1>
            {basics.title && (
              <p className="mt-[0.1em] text-[1.1em] text-(--r-muted)">
                {basics.title}
              </p>
            )}
            <ContactList
              resume={resume}
              layout="inline"
              className="mt-[0.45em] text-[0.92em] text-(--r-muted)"
            />
          </div>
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
