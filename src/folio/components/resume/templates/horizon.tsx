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
  <H2 className="mb-[0.45em] text-[0.84em] font-bold tracking-[0.12em] text-(--accent) uppercase">
    {children}
  </H2>
);

// Sage / Petrol Horizon archetype: solid accent header band + soft tinted left sidebar + white main column.
export function Horizon({ resume }: TemplateProps) {
  const { basics } = resume;
  const sections = visibleSections(resume);
  const side = sections.filter((k) => SIDEBAR.includes(k));
  const main = sections.filter((k) => !SIDEBAR.includes(k));

  return (
    <div className="flex flex-1 flex-col">
      <PrintBackdrop className="left-0 w-[33%] bg-(--accent-soft)" />
      <header className="bg-(--accent) px-(--r-px) pt-[calc(var(--r-py)*0.85)] pb-[calc(var(--r-py)*0.6)] text-white">
        <H1 className="text-[2.3em] leading-[1.08] font-semibold tracking-tight">
          {basics.name}
        </H1>
        {basics.title && (
          <p className="mt-[0.18em] text-[1.1em] opacity-90">{basics.title}</p>
        )}
        <ContactList
          resume={resume}
          layout="inline"
          className="mt-[0.65em] text-[0.9em] opacity-90"
        />
      </header>
      <div className="flex flex-1">
        <aside className="w-[33%] shrink-0 bg-(--accent-soft) px-[calc(var(--r-px)*0.55)] py-[calc(var(--r-py)*0.75)]">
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
        <div className="flex-1 py-[calc(var(--r-py)*0.75)] pr-(--r-px) pl-[calc(var(--r-px)*0.6)]">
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
