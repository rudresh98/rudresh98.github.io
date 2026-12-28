import { visibleSections } from "@/folio/lib/resume/format";
import {
  ContactList,
  Flow,
  Section,
  type HeadingComponent,
  type TemplateProps,
} from "./shared";
import { H1, H2 } from "./headings";

const Heading: HeadingComponent = ({ children }) => (
  <H2 className="mb-[0.5em] text-[1.02em] font-semibold tracking-tight text-(--r-ink)">
    {children}
    <span
      className="mt-[0.2em] block h-[1.5px] w-[2.4em] bg-(--accent)"
      aria-hidden
    />
  </H2>
);

// Pure Baseline / Even Line archetype: ultra-minimalist single column with calm typography and short accent rules.
export function Baseline({ resume }: TemplateProps) {
  const { basics } = resume;
  return (
    <div className="px-(--r-px) py-(--r-py)">
      <Flow>
        <header className="mb-(--r-gap) border-b border-black/10 pb-[0.95em]">
          <H1 className="text-[2.4em] leading-[1.06] font-semibold tracking-tight">
            {basics.name}
          </H1>
          {basics.title && (
            <p className="mt-[0.2em] text-[1.12em] text-(--r-muted)">
              {basics.title}
            </p>
          )}
          <ContactList
            resume={resume}
            layout="inline"
            className="mt-[0.65em] text-[0.92em] text-(--r-muted)"
          />
        </header>
        <div className="space-y-(--r-gap)">
          {visibleSections(resume).map((key) => (
            <Section
              key={key}
              resume={resume}
              sectionKey={key}
              Heading={Heading}
            />
          ))}
        </div>
      </Flow>
    </div>
  );
}
