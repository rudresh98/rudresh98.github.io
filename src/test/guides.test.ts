import { describe, expect, it } from "vitest";
import { getGuide, guideMarkdown, guides, guidesFor } from "@/lib/guides";
import { roles } from "@/lib/roles";
import {
  faqJsonLd,
  guideJsonLd,
  guideMarkdownPath,
  guideSeo,
  llmsFullTxt,
  llmsTxt,
  sitePages,
  sitemapXml,
} from "@/lib/seo";
import { isRegionPage, landingPages, landingSkills } from "@/lib/landing-pages";
import { pageSeo } from "@/lib/seo";

describe("Guides", () => {
  it("fits search-result limits and is unique", () => {
    const seen = new Set<string>();
    for (const guide of guides) {
      const { title, description } = guideSeo(guide);
      expect(title.length, title).toBeLessThanOrEqual(60);
      expect(description.length, description).toBeGreaterThanOrEqual(120);
      expect(description.length, description).toBeLessThanOrEqual(160);
      expect(seen.has(title)).toBe(false);
      seen.add(title);
      expect(guide.path).toBe(`/guides/${guide.slug}`);
    }
  });
  it("opens with a direct, snippet-length answer and carries FAQs and a contact route", () => {
    for (const guide of guides) {
      const words = guide.answer.split(/\s+/).length;
      expect(words, guide.slug).toBeGreaterThanOrEqual(35);
      expect(words, guide.slug).toBeLessThanOrEqual(75);
      expect(guide.answerHeading.endsWith("?")).toBe(true);
      expect(guide.faqs.length).toBeGreaterThanOrEqual(3);
      expect(JSON.stringify(guide.sections)).toContain(
        "ozarudresh18@gmail.com",
      );
      expect(guide.related.length).toBeGreaterThanOrEqual(2);
    }
  });
  it("states no prices, rates, or statistics it cannot source", () => {
    for (const guide of guides)
      expect(JSON.stringify(guide)).not.toMatch(
        /₹|\$\s?\d|USD|INR|per hour|\/hr|\d+\s?%/i,
      );
  });
  it("is in the sitemap, llms.txt, llms-full.txt, and has a Markdown copy", () => {
    const sitemap = sitemapXml();
    expect(sitePages.map((p) => p.path)).toContain("/guides");
    expect(sitemap).toContain("https://rudresh98.github.io/guides/");
    for (const guide of guides) {
      expect(sitemap).toContain(`https://rudresh98.github.io${guide.path}/`);
      expect(llmsTxt()).toContain(guideMarkdownPath(guide));
      expect(llmsFullTxt()).toContain(guide.answer);
      expect(guideMarkdown(guide)).toContain(`# ${guide.title}`);
      expect(getGuide(guide.slug)).toBe(guide);
    }
  });
  it("is linked back from the role and hire pages it supports", () => {
    // Role and landing pages render guidesFor(their path), so these are each guide's inbound links.
    const linkingPages = [...roles, ...landingPages].map((page) => page.path);
    for (const guide of guides) {
      const inbound = linkingPages.filter((path) =>
        guidesFor(path).includes(guide),
      );
      expect(inbound.length, guide.slug).toBeGreaterThanOrEqual(2);
    }
    expect(guidesFor("/full-stack-developer").map((g) => g.slug)).toEqual([
      "how-to-hire-a-freelance-full-stack-developer",
    ]);
    expect(guidesFor("/about")).toEqual([]);
  });
  it("marks up each guide as an article by the site's Person with FAQ markup", () => {
    for (const guide of guides) {
      const ld = guideJsonLd(guide) as {
        "@type": string;
        author: { "@id": string };
        datePublished: string;
        image: string;
        speakable: unknown;
      };
      expect(ld.image).toBe("https://rudresh98.github.io/og-image.png");
      expect(ld["@type"]).toBe("TechArticle");
      expect(ld.author["@id"]).toBe("https://rudresh98.github.io/#person");
      expect(ld.datePublished).toBe(guide.published);
      const faq = faqJsonLd(guide.path, guide.faqs) as {
        mainEntity: unknown[];
      };
      expect(faq.mainEntity).toHaveLength(guide.faqs.length);
    }
  });
});

describe("Mobile app developer pages", () => {
  // The two mobile pages; region pages for mobile work (Australia, Canada) are covered with the regions.
  const mobile = landingPages.filter(
    (p) => p.occupation === "Mobile App Developer" && !isRegionPage(p),
  );
  it("target mobile developer searches, with the Jaipur page for local intent", () => {
    expect(mobile.map((p) => p.path)).toEqual([
      "/mobile-app-developer",
      "/mobile-app-developer-jaipur",
    ]);
    expect(pageSeo["/mobile-app-developer"].title).toMatch(
      /Mobile App Developer/,
    );
    expect(pageSeo["/mobile-app-developer-jaipur"].title).toMatch(/Jaipur/);
  });
  it("show only mobile work and skills that exist on the site", () => {
    for (const page of mobile) {
      expect(page.projectIds).toEqual([
        "death-portal",
        "plant-health",
        "fundflick",
        "tareek",
      ]);
      expect(landingSkills(page).map((s) => s.name)).toContain("React Native");
    }
  });
});
