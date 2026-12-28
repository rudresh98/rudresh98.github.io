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
  <H2 className="mb-[0.5em] border-y border-(--accent)/35 py-[0.22em] text-center text-[0.82em] font-semibold tracking-[0.18em] text-(--accent) uppercase">
    {children}
  </H2>
);

// Black Frame / Olive Border archetype: crisp editorial frame inset around the page.
export function Frame({ resume }: TemplateProps) {
  const { basics } = resume;
  return (
    <div className="flex flex-1 p-[calc(var(--r-py)*0.55)]">
      <div className="flex-1 border-[1.5px] border-(--accent) px-[calc(var(--r-px)*0.8)] py-[calc(var(--r-py)*0.8)]">
        <Flow>
          <header className="mb-(--r-gap) text-center">
            <H1 className="text-[2.35em] leading-[1.08] font-semibold tracking-[0.06em] uppercase">
              {basics.name}
            </H1>
            {basics.title && (
              <p className="mt-[0.2em] text-[1.05em] tracking-[0.06em] text-(--r-muted)">
                {basics.title}
              </p>
            )}
            <ContactList
              resume={resume}
              layout="inline"
              className="mt-[0.65em] justify-center text-[0.9em] text-(--r-muted)"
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
