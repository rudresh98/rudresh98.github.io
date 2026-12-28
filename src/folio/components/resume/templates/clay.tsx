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
  "languages",
  "certifications",
  "education",
];

const MainHeading: HeadingComponent = ({ children }) => (
  <H2 className="mb-[0.5em] border-b-[2px] border-(--accent)/35 pb-[0.22em] text-[0.85em] font-bold tracking-[0.11em] text-(--accent) uppercase">
    {children}
  </H2>
);

const SideHeading: HeadingComponent = ({ children }) => (
  <H2 className="mb-[0.5em] text-[0.8em] font-bold tracking-[0.14em] text-(--accent) uppercase">
    {children}
  </H2>
);

// FlowCV Clay Right archetype: main experience column on the left, warm accent-tinted sidebar on the right.
export function Clay({ resume }: TemplateProps) {
  const { basics } = resume;
  const sections = visibleSections(resume);
  const side = sections.filter((k) => SIDEBAR.includes(k));
  const main = sections.filter((k) => !SIDEBAR.includes(k));

  return (
    <div className="flex flex-1">
      <PrintBackdrop className="right-0 w-[33%] bg-(--accent-soft)" />
      <div className="flex-1 px-[calc(var(--r-px)*0.78)] py-(--r-py)">
        <Flow className="space-y-(--r-gap)">
          <header>
            <H1 className="text-[2.3em] leading-[1.08] font-bold tracking-tight">
              {basics.name}
            </H1>
            {basics.title && (
              <p className="mt-[0.2em] text-[1.12em] font-medium text-(--accent)">
                {basics.title}
              </p>
            )}
          </header>
          {main.map((key) => (
            <Section
              key={key}
              resume={resume}
              sectionKey={key}
              Heading={MainHeading}
            />
          ))}
        </Flow>
      </div>
      <aside className="w-[33%] shrink-0 bg-(--accent-soft) px-[calc(var(--r-px)*0.58)] py-(--r-py)">
        <Flow className="space-y-(--r-gap)">
          <section>
            <SideHeading>Contact</SideHeading>
            <ContactList
              resume={resume}
              layout="stacked"
              className="text-[0.88em] text-(--r-ink)"
            />
          </section>
          {side.map((key) => (
            <Section
              key={key}
              resume={resume}
              sectionKey={key}
              Heading={SideHeading}
              compact
              skills="tags"
            />
          ))}
        </Flow>
      </aside>
    </div>
  );
}
