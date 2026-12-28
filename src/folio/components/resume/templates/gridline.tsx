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

const LEFT: SectionKey[] = [
  "skills",
  "education",
  "languages",
  "certifications",
];

const Heading: HeadingComponent = ({ children }) => (
  <H2 className="mb-[0.45em] text-[0.8em] font-bold tracking-[0.16em] text-(--accent) uppercase">
    {children}
  </H2>
);

// Confident Grid / Compact Grid archetype: Swiss hairline grid with left metadata column and right main column.
export function Gridline({ resume }: TemplateProps) {
  const { basics } = resume;
  const sections = visibleSections(resume);
  const left = sections.filter((k) => LEFT.includes(k));
  const main = sections.filter((k) => !LEFT.includes(k));

  return (
    <div className="flex flex-1 flex-col px-(--r-px) py-(--r-py)">
      <header className="border-b border-(--r-ink)/20 pb-[0.85em]">
        <H1 className="text-[2.3em] leading-[1.06] font-bold tracking-tight">
          {basics.name}
        </H1>
        {basics.title && (
          <p className="mt-[0.15em] text-[1.08em] font-medium text-(--accent)">
            {basics.title}
          </p>
        )}
        <ContactList
          resume={resume}
          layout="inline"
          className="mt-[0.55em] text-[0.9em] text-(--r-muted)"
        />
      </header>
      <div className="flex flex-1 pt-[0.95em]">
        <aside className="w-[31%] shrink-0 border-r border-(--r-ink)/15 pr-[6mm]">
          <Flow className="space-y-(--r-gap)">
            {left.map((key) => (
              <Section
                key={key}
                resume={resume}
                sectionKey={key}
                Heading={Heading}
                compact
                skills="bullets"
              />
            ))}
          </Flow>
        </aside>
        <div className="flex-1 pl-[6mm]">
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
      </div>
    </div>
  );
}
