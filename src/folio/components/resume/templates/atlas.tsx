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

const SIDEBAR: SectionKey[] = ["skills", "languages", "certifications"];

const SideHeading: HeadingComponent = ({ children }) => (
  <H2 className="mb-[0.5em] text-[0.8em] font-semibold tracking-[0.14em] uppercase opacity-80">
    {children}
  </H2>
);

const MainHeading: HeadingComponent = ({ children }) => (
  <H2 className="mb-[0.5em] flex items-center gap-[0.6em] text-[0.85em] font-semibold tracking-[0.12em] text-(--accent) uppercase">
    {children}
    <span className="h-px flex-1 bg-(--accent)/25" aria-hidden />
  </H2>
);

// Full-height accent sidebar on the left with contact details and short lists.
export function Atlas({ resume }: TemplateProps) {
  const { basics } = resume;
  const sections = visibleSections(resume);
  const side = sections.filter((k) => SIDEBAR.includes(k));
  const main = sections.filter((k) => !SIDEBAR.includes(k));

  return (
    <div className="flex flex-1">
      <PrintBackdrop className="left-0 w-[34%] bg-(--accent)" />
      <aside className="w-[34%] shrink-0 bg-(--accent) px-[calc(var(--r-px)*0.55)] py-(--r-py) text-white [--r-muted:rgb(255_255_255/0.78)]">
        <Flow className="space-y-(--r-gap)">
          <div>
            <H1 className="text-[1.9em] leading-[1.1] font-semibold tracking-tight">
              {basics.name}
            </H1>
            {basics.title && (
              <p className="mt-[0.3em] opacity-85">{basics.title}</p>
            )}
          </div>
          <section>
            <SideHeading>Contact</SideHeading>
            <ContactList
              resume={resume}
              layout="stacked"
              className="text-[0.92em]"
            />
          </section>
          {side.map((key) => (
            <Section
              key={key}
              resume={resume}
              sectionKey={key}
              Heading={SideHeading}
              compact
            />
          ))}
        </Flow>
      </aside>
      <div className="flex-1 px-[calc(var(--r-px)*0.65)] py-(--r-py)">
        <Flow className="space-y-(--r-gap)">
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
    </div>
  );
}
