import { visibleSections } from "@/folio/lib/resume/format";
import type { SectionKey } from "@/folio/lib/resume/types";
import {
  ContactList,
  Flow,
  RichText,
  Section,
  type HeadingComponent,
  type TemplateProps,
} from "./shared";
import { H1, H2 } from "./headings";

const RIGHT: SectionKey[] = [
  "education",
  "skills",
  "certifications",
  "languages",
];

const Heading: HeadingComponent = ({ children }) => (
  <H2 className="mb-[0.45em] border-b border-(--accent)/35 pb-[0.2em] text-[0.84em] font-bold tracking-[0.12em] text-(--accent) uppercase">
    {children}
  </H2>
);

// Corporate Panel / Graphite Summary archetype: summary highlighted in a tinted panel above a two-column body.
export function Panel({ resume }: TemplateProps) {
  const { basics } = resume;
  const sections = visibleSections(resume);
  const showSummary = sections.includes("summary");
  const rest = sections.filter((k) => k !== "summary");
  const right = rest.filter((k) => RIGHT.includes(k));
  const left = rest.filter((k) => !RIGHT.includes(k));

  return (
    <div className="px-(--r-px) py-(--r-py)">
      <Flow>
        <header className="mb-[0.9em]">
          <H1 className="text-[2.3em] leading-[1.08] font-bold tracking-tight">
            {basics.name}
          </H1>
          {basics.title && (
            <p className="mt-[0.15em] text-[1.1em] font-medium text-(--accent)">
              {basics.title}
            </p>
          )}
          <ContactList
            resume={resume}
            layout="inline"
            className="mt-[0.55em] text-[0.92em] text-(--r-muted)"
          />
        </header>
        {showSummary && (
          <section className="mb-(--r-gap) rounded-[0.4em] border-l-[3px] border-(--accent) bg-(--accent-soft) px-[1em] py-[0.75em]">
            <H2 className="mb-[0.25em] text-[0.78em] font-bold tracking-[0.14em] text-(--accent) uppercase">
              {resume.sectionMeta.summary.title}
            </H2>
            <RichText text={basics.summary} className="mt-0" />
          </section>
        )}
        <div className="flex gap-[7mm]">
          <div className="w-[62%] shrink-0 space-y-(--r-gap)">
            {left.map((key) => (
              <Section
                key={key}
                resume={resume}
                sectionKey={key}
                Heading={Heading}
              />
            ))}
          </div>
          <aside className="flex-1 space-y-(--r-gap)">
            {right.map((key) => (
              <Section
                key={key}
                resume={resume}
                sectionKey={key}
                Heading={Heading}
                compact
              />
            ))}
          </aside>
        </div>
      </Flow>
    </div>
  );
}
