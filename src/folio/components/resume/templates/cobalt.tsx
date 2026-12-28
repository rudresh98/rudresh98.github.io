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
  <H2 className="mb-[0.5em] flex items-center gap-[0.55em] text-[0.86em] font-bold tracking-[0.12em] text-(--accent) uppercase">
    <span
      className="h-[1.05em] w-[3px] shrink-0 rounded-full bg-(--accent)"
      aria-hidden
    />
    {children}
  </H2>
);

// Cobalt Edge archetype: bold top accent strip + clean asymmetric header + modern single column.
export function Cobalt({ resume }: TemplateProps) {
  const { basics } = resume;
  return (
    <div className="flex flex-1 flex-col">
      <div className="h-[6px] w-full shrink-0 bg-(--accent)" aria-hidden />
      <div className="flex-1 px-(--r-px) py-(--r-py)">
        <Flow>
          <header className="mb-(--r-gap) flex items-start justify-between gap-[1.5em] border-b border-black/10 pb-[0.9em]">
            <div className="min-w-0">
              <H1 className="text-[2.35em] leading-[1.06] font-bold tracking-tight">
                {basics.name}
              </H1>
              {basics.title && (
                <p className="mt-[0.2em] text-[1.12em] font-medium text-(--accent)">
                  {basics.title}
                </p>
              )}
            </div>
            <ContactList
              resume={resume}
              layout="stacked"
              className="shrink-0 space-y-[0.15em]! text-right text-[0.9em] text-(--r-muted)"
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
    </div>
  );
}
