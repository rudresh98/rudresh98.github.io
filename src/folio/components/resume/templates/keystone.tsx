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
  <H2 className="mb-[0.55em] border-l-[3px] border-(--accent) pl-[0.55em] text-[0.85em] leading-[1.25] font-bold tracking-[0.1em] uppercase">
    {children}
  </H2>
);

// Name on the left, contact details stacked on the right, heavy accent rule.
export function Keystone({ resume }: TemplateProps) {
  const { basics } = resume;
  return (
    <div className="px-(--r-px) py-(--r-py)">
      <Flow>
        <header className="mb-(--r-gap) flex items-end justify-between gap-[1.5em] border-b-[4px] border-(--accent) pb-[0.9em]">
          <div className="min-w-0">
            <H1 className="text-[2.4em] leading-[1.05] font-bold tracking-tight">
              {basics.name}
            </H1>
            {basics.title && (
              <p className="mt-[0.2em] text-[1.05em] font-medium tracking-[0.06em] text-(--accent) uppercase">
                {basics.title}
              </p>
            )}
          </div>
          <ContactList
            resume={resume}
            layout="stacked"
            className="shrink-0 space-y-[0.1em]! text-right text-[0.9em] text-(--r-muted)"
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
