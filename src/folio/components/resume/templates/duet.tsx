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

const LEFT: SectionKey[] = ["experience", "projects"];

const Heading: HeadingComponent = ({ children }) => (
  <H2 className="mb-[0.55em] text-[0.82em] font-semibold tracking-[0.16em] text-(--accent) uppercase">
    {children}
  </H2>
);

// Centered, letter-spaced header over two columns split by a hairline.
export function Duet({ resume }: TemplateProps) {
  const { basics } = resume;
  const sections = visibleSections(resume);
  const left = sections.filter((k) => LEFT.includes(k));
  const right = sections.filter((k) => !LEFT.includes(k));

  return (
    <div className="flex flex-1 flex-col px-(--r-px) pt-(--r-py)">
      <header className="mb-[1.1em] text-center">
        <H1 className="text-[2.1em] leading-[1.1] font-semibold tracking-[0.14em] uppercase">
          {basics.name}
        </H1>
        {basics.title && (
          <p className="mt-[0.3em] text-[1.05em] text-(--accent)">
            {basics.title}
          </p>
        )}
        <ContactList
          resume={resume}
          layout="inline"
          className="mt-[0.8em] justify-center border-y border-(--accent)/30 py-[0.45em] text-[0.9em] text-(--r-muted)"
        />
      </header>
      <div className="flex flex-1">
        <div className="w-[60%] shrink-0 pr-[calc(var(--r-px)*0.45)] pb-(--r-py)">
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
        <div className="flex-1 border-l border-(--accent)/25 pb-(--r-py) pl-[calc(var(--r-px)*0.45)]">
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
        </div>
      </div>
    </div>
  );
}
