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
  <H2 className="mb-[0.55em] rounded-[0.3em] bg-(--accent-soft) px-[0.6em] py-[0.1em] text-[0.85em] font-semibold tracking-[0.1em] text-(--accent) uppercase">
    {children}
  </H2>
);

// Tinted heading bars and skills set as tags. Friendly, still one column.
export function Facet({ resume }: TemplateProps) {
  const { basics } = resume;
  return (
    <div className="px-(--r-px) py-(--r-py)">
      <Flow>
        <header className="mb-(--r-gap) text-center">
          <H1 className="text-[2.3em] leading-[1.1] font-semibold tracking-tight">
            {basics.name}
          </H1>
          {basics.title && (
            <p className="mt-[0.15em] text-[1.1em] text-(--accent)">
              {basics.title}
            </p>
          )}
          <ContactList
            resume={resume}
            layout="inline"
            className="mt-[0.55em] justify-center text-[0.92em] text-(--r-muted)"
          />
        </header>
        <div className="space-y-(--r-gap)">
          {visibleSections(resume).map((key) => (
            <Section
              key={key}
              resume={resume}
              sectionKey={key}
              Heading={Heading}
              skills="tags"
            />
          ))}
        </div>
      </Flow>
    </div>
  );
}
