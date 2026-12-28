import { visibleSections } from "@/folio/lib/resume/format";
import type { SectionKey } from "@/folio/lib/resume/types";
import {
  ContactList,
  Flow,
  Section,
  type HeadingComponent,
  type TemplateProps,
} from "./shared";
import { H1, H2 } from "./headings";

const SIDEBAR: SectionKey[] = [
  "education",
  "skills",
  "languages",
  "certifications",
];

const Heading: HeadingComponent = ({ children }) => (
  <H2 className="mb-[0.5em] border-b border-(--accent)/35 pb-[0.22em] text-[0.8em] font-bold tracking-[0.13em] text-(--accent) uppercase">
    {children}
  </H2>
);

// FlowCV Steady Form archetype: full-width header over a clean hairline-divided two-column body.
export function Steady({ resume }: TemplateProps) {
  const { basics } = resume;
  const sections = visibleSections(resume);
  const side = sections.filter((k) => SIDEBAR.includes(k));
  const main = sections.filter((k) => !SIDEBAR.includes(k));

  return (
    <div className="px-(--r-px) py-(--r-py)">
      <Flow>
        <header className="mb-(--r-gap) border-b border-(--r-rule) pb-[0.85em]">
          <H1 className="text-[2.25em] leading-[1.1] font-semibold tracking-tight">
            {basics.name}
          </H1>
          {basics.title && (
            <p className="mt-[0.18em] text-[1.1em] font-medium text-(--accent)">
              {basics.title}
            </p>
          )}
          <ContactList
            resume={resume}
            layout="inline"
            className="mt-[0.55em] text-[0.9em] text-(--r-muted)"
          />
        </header>
        <div className="grid grid-cols-[31%_1fr] gap-[1.8em]">
          <aside className="space-y-(--r-gap) border-r border-(--r-rule) pr-[1.3em]">
            {side.map((key) => (
              <Section
                key={key}
                resume={resume}
                sectionKey={key}
                Heading={Heading}
                compact
                skills="bullets"
              />
            ))}
          </aside>
          <div className="space-y-(--r-gap)">
            {main.map((key) => (
              <Section
                key={key}
                resume={resume}
                sectionKey={key}
                Heading={Heading}
              />
            ))}
          </div>
        </div>
      </Flow>
    </div>
  );
}
