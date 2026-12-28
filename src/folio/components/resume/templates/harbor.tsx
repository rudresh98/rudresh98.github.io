import { visibleSections } from "@/folio/lib/resume/format";
import type { SectionKey } from "@/folio/lib/resume/types";
import {
  ContactList,
  Flow,
  PrintBackdrop,
  Section,
  type HeadingComponent,
  type TemplateProps,
} from "./shared";
import { H1, H2 } from "./headings";

const SIDEBAR: SectionKey[] = [
  "skills",
  "education",
  "languages",
  "certifications",
];

const Heading: HeadingComponent = ({ children }) => (
  <H2 className="mb-[0.5em] text-[0.85em] font-semibold tracking-[0.12em] text-(--accent) uppercase">
    {children}
  </H2>
);

// Full-width header, main column on the left and a tinted sidebar on the right.
export function Harbor({ resume }: TemplateProps) {
  const { basics } = resume;
  const sections = visibleSections(resume);
  const side = sections.filter((k) => SIDEBAR.includes(k));
  const main = sections.filter((k) => !SIDEBAR.includes(k));

  return (
    <div className="flex flex-1 flex-col">
      <PrintBackdrop className="right-0 w-[33%] bg-(--accent-soft)" />
      <header className="border-b-[3px] bg-white border-(--accent) px-(--r-px) pt-(--r-py) pb-[calc(var(--r-py)*0.45)]">
        <H1 className="text-[2.3em] leading-[1.1] font-semibold tracking-tight">
          {basics.name}
        </H1>
        {basics.title && (
          <p className="mt-[0.15em] text-[1.1em] text-(--r-muted)">
            {basics.title}
          </p>
        )}
        <ContactList
          resume={resume}
          layout="inline"
          className="mt-[0.6em] text-[0.92em]"
        />
      </header>
      <div className="flex flex-1">
        <div className="flex-1 py-[calc(var(--r-py)*0.65)] pr-[calc(var(--r-px)*0.55)] pl-(--r-px)">
          <Flow className="space-y-(--r-gap)">
            {main.map((key) => (
              <Section
                key={key}
                resume={resume}
                sectionKey={key}
                Heading={Heading}
              />
            ))}
          </Flow>
        </div>
        <aside className="w-[33%] shrink-0 bg-(--accent-soft) px-[calc(var(--r-px)*0.5)] py-[calc(var(--r-py)*0.65)]">
          <Flow className="space-y-(--r-gap)">
            {side.map((key) => (
              <Section
                key={key}
                resume={resume}
                sectionKey={key}
                Heading={Heading}
                compact
              />
            ))}
          </Flow>
        </aside>
      </div>
    </div>
  );
}
