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
  <div className="mb-[0.55em] flex items-center gap-[0.6em]">
    <H2 className="shrink-0 text-[0.84em] font-bold tracking-[0.12em] text-(--accent) uppercase">
      {children}
    </H2>
    <span className="h-[1.5px] flex-1 bg-(--accent)/25" aria-hidden />
  </div>
);

// FlowCV Saffron Line archetype: left accent stripe beside header, inline-ruled uppercase headings.
export function Saffron({ resume }: TemplateProps) {
  const { basics } = resume;
  return (
    <div className="px-(--r-px) py-(--r-py)">
      <Flow>
        <header className="mb-(--r-gap) border-l-[4px] border-(--accent) pl-[1em]">
          <H1 className="text-[2.35em] leading-[1.08] font-bold tracking-tight">
            {basics.name}
          </H1>
          {basics.title && (
            <p className="mt-[0.2em] text-[1.12em] font-medium text-(--accent)">
              {basics.title}
            </p>
          )}
          <ContactList
            resume={resume}
            layout="inline"
            className="mt-[0.55em] text-[0.9em] text-(--r-muted)"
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
