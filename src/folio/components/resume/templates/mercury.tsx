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

const RIGHT: SectionKey[] = [
  "education",
  "skills",
  "certifications",
  "languages",
];

const Heading: HeadingComponent = ({ children }) => (
  <H2 className="mb-[0.5em] border-b border-(--accent)/30 pb-[0.22em] text-[0.84em] font-semibold tracking-[0.12em] text-(--accent) uppercase">
    {children}
  </H2>
);

// Mercury Flow archetype: soft tinted full-width header wash over a balanced two-column body.
export function Mercury({ resume }: TemplateProps) {
  const { basics } = resume;
  const sections = visibleSections(resume);
  const right = sections.filter((k) => RIGHT.includes(k));
  const left = sections.filter((k) => !RIGHT.includes(k));

  return (
    <div className="flex flex-1 flex-col">
      <header className="bg-(--accent-soft) px-(--r-px) pt-(--r-py) pb-[calc(var(--r-py)*0.7)]">
        <H1 className="text-[2.35em] leading-[1.08] font-semibold tracking-tight text-(--r-ink)">
          {basics.name}
        </H1>
        {basics.title && (
          <p className="mt-[0.18em] text-[1.12em] font-medium text-(--accent)">
            {basics.title}
          </p>
        )}
        <ContactList
          resume={resume}
          layout="inline"
          className="mt-[0.65em] text-[0.92em] text-(--r-muted)"
        />
      </header>
      <div className="flex flex-1 gap-[7mm] px-(--r-px) pt-[calc(var(--r-py)*0.75)] pb-(--r-py)">
        <div className="w-[63%] shrink-0">
          <Flow className="space-y-(--r-gap)">
            {left.map((key) => (
              <Section
                key={key}
                resume={resume}
                sectionKey={key}
                Heading={Heading}
              />
            ))}
          </Flow>
        </div>
        <aside className="flex-1">
          <Flow className="space-y-(--r-gap)">
            {right.map((key) => (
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
