import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ResumeDocument } from "@/folio/components/resume/resume-document";
import { ResumeThumbnail } from "@/folio/components/resume/resume-thumbnail";
import { TEMPLATES } from "@/folio/components/resume/templates/registry";
import { sampleWithDesign } from "@/folio/lib/resume/sample";
import {
  FOLIO_STEPS,
  FOLIO_SUMMARY,
  FOLIO_TEMPLATE_COUNT,
  FOLIO_TEMPLATE_COUNT_WORDS,
} from "@/folio/lib/seo-data";
import { pageSeo } from "@/lib/seo";

describe("Folio template count", () => {
  it("states the number of templates the registry really holds", () => {
    expect(FOLIO_TEMPLATE_COUNT).toBe(TEMPLATES.length);
    // The spelled-out form opens sentences; keep it in step with the number by hand when a template is added.
    expect({ 31: "Thirty-one" }).toHaveProperty(
      String(FOLIO_TEMPLATE_COUNT),
      FOLIO_TEMPLATE_COUNT_WORDS,
    );
    expect(FOLIO_SUMMARY).toContain(`${TEMPLATES.length} structural templates`);
    expect(pageSeo["/resume-builder"].description).toContain(
      `${TEMPLATES.length} templates`,
    );
    expect(pageSeo["/resume-builder/templates"].description).toMatch(
      new RegExp(`^${FOLIO_TEMPLATE_COUNT_WORDS} resume templates`),
    );
    expect(FOLIO_STEPS[0]!.body).toMatch(
      new RegExp(`^${FOLIO_TEMPLATE_COUNT_WORDS} layouts`),
    );
  });
});

describe("Folio template previews", () => {
  it("draw every template without headings or links of their own", () => {
    for (const template of TEMPLATES) {
      const { container, unmount } = render(
        <ResumeThumbnail
          resume={sampleWithDesign({ template: template.id })}
          width={320}
        />,
      );
      expect(
        container.querySelectorAll("h1, h2, h3, a[href]"),
        template.id,
      ).toHaveLength(0);
      // The sample name is still drawn, as an element with no heading meaning.
      expect(container.querySelectorAll("resume-h1"), template.id).toHaveLength(
        1,
      );
      const frame = container.firstElementChild!;
      expect(frame.getAttribute("aria-hidden")).toBe("true");
      expect(frame.hasAttribute("data-nosnippet")).toBe(true);
      unmount();
    }
  });
  it("keeps real headings and links in the visitor's document", () => {
    for (const template of TEMPLATES) {
      const { container, unmount } = render(
        <ResumeDocument resume={sampleWithDesign({ template: template.id })} />,
      );
      expect(container.querySelectorAll("h1"), template.id).toHaveLength(1);
      expect(
        container.querySelectorAll("h2").length,
        template.id,
      ).toBeGreaterThan(0);
      expect(
        container.querySelectorAll("resume-h1, resume-h2, resume-h3"),
      ).toHaveLength(0);
      for (const link of container.querySelectorAll("a[href]"))
        expect(link.getAttribute("rel")).toBe("nofollow");
      unmount();
    }
  });
});
