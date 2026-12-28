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
  <H2 className="mb-[0.5em] text-[0.78em] font-semibold tracking-[0.16em] text-white/70 uppercase">
    {children}
  </H2>
);

const MainHeading: HeadingComponent = ({ children }) => (
  <H2 className="mb-[0.55em] border-l-[3px] border-(--accent) pl-[0.55em] text-[0.86em] font-bold tracking-[0.11em] text-(--r-ink) uppercase">
    {children}
  </H2>
);

// FlowCV Midnight Column archetype: deep charcoal left sidebar with crisp white type and left-accented main headings.
export function Midnight({ resume }: TemplateProps) {
  const { basics } = resume;
  const sections = visibleSections(resume);
  const side = sections.filter((k) => SIDEBAR.includes(k));
  const main = sections.filter((k) => !SIDEBAR.includes(k));

  return (
    <div className="flex flex-1">
      <PrintBackdrop className="left-0 w-[33%] bg-[#181b22]" />
      <aside className="w-[33%] shrink-0 bg-[#181b22] px-[calc(var(--r-px)*0.58)] py-(--r-py) text-white [--accent-soft:rgb(255_255_255/0.14)] [--r-muted:rgb(255_255_255/0.72)]">
        <Flow className="space-y-(--r-gap)">
          <header className="border-b border-white/15 pb-[0.8em]">
            <H1 className="text-[1.95em] leading-[1.1] font-bold tracking-tight">
              {basics.name}
            </H1>
            {basics.title && (
              <p className="mt-[0.3em] text-[1em] font-medium text-white/85">
                {basics.title}
              </p>
            )}
          </header>
          <section>
            <SideHeading>Contact</SideHeading>
            <ContactList
              resume={resume}
              layout="stacked"
              className="text-[0.88em]"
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
      <div className="flex-1 px-[calc(var(--r-px)*0.72)] py-(--r-py)">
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
