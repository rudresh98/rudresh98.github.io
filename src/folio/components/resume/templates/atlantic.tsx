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
  <H2 className="mb-[0.5em] border-b border-white/25 pb-[0.25em] text-[0.8em] font-semibold tracking-[0.14em] uppercase">
    {children}
  </H2>
);

const MainHeading: HeadingComponent = ({ children }) => (
  <H2 className="mb-[0.5em] border-b-[2px] border-(--accent) pb-[0.2em] text-[0.88em] font-bold tracking-[0.1em] text-(--accent) uppercase">
    {children}
  </H2>
);

// Atlantic Blue archetype: deep accent sidebar with structured dividers and high-contrast main column.
export function Atlantic({ resume }: TemplateProps) {
  const { basics } = resume;
  const sections = visibleSections(resume);
  const side = sections.filter((k) => SIDEBAR.includes(k));
  const main = sections.filter((k) => !SIDEBAR.includes(k));

  return (
    <div className="flex flex-1">
      <PrintBackdrop className="left-0 w-[32%] bg-(--accent)" />
      <aside className="w-[32%] shrink-0 bg-(--accent) px-[calc(var(--r-px)*0.55)] py-(--r-py) text-white [--accent-soft:rgb(255_255_255/0.16)] [--r-muted:rgb(255_255_255/0.8)]">
        <Flow className="space-y-(--r-gap)">
          <header>
            <H1 className="text-[2em] leading-[1.08] font-bold tracking-tight">
              {basics.name}
            </H1>
            {basics.title && (
              <p className="mt-[0.3em] text-[1.02em] font-medium opacity-90">
                {basics.title}
              </p>
            )}
          </header>
          <section>
            <SideHeading>Contact</SideHeading>
            <ContactList
              resume={resume}
              layout="stacked"
              className="text-[0.9em]"
            />
          </section>
          {side.map((key) => (
            <Section
              key={key}
              resume={resume}
              sectionKey={key}
              Heading={SideHeading}
              compact
              skills="bullets"
            />
          ))}
        </Flow>
      </aside>
      <div className="flex-1 px-[calc(var(--r-px)*0.7)] py-(--r-py)">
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
