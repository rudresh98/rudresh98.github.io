import { describe, expect, it } from "vitest";
import { certifications } from "@/lib/certifications";
import { projects } from "@/lib/portfolio";
import {
  contentUpdated,
  courseJsonLd,
  courseSeo,
  isIndexedProject,
  llmsTxt,
  metaDescription,
  pageSeo,
  projectSeo,
  siteJsonLd,
  sitemapXml,
  sitePages,
} from "@/lib/seo";
import { courses } from "@/lib/training";
import { isTranslatedPath, localeCodes } from "@/lib/i18n";
import { courseFaqs } from "@/lib/faq";
import { roleFaqs, roles, deliveryRegions } from "@/lib/roles";

describe("Search titles and descriptions", () => {
  it("keeps every static page within search-result limits and unique", () => {
    const entries = Object.values(pageSeo);
    for (const { title, description } of entries) {
      expect(title.length, title).toBeLessThanOrEqual(60);
      expect(description.length, description).toBeGreaterThanOrEqual(120);
      expect(description.length, description).toBeLessThanOrEqual(160);
    }
    expect(new Set(entries.map((e) => e.title)).size).toBe(entries.length);
    expect(new Set(entries.map((e) => e.description)).size).toBe(
      entries.length,
    );
  });
  it("covers every static page in the sitemap", () => {
    const dynamic = /^\/(projects|training|guides|blog)\/.+/;
    for (const page of sitePages.filter((p) => !dynamic.test(p.path)))
      expect(pageSeo).toHaveProperty([page.path]);
  });
  it("fits every case study and course title and description", () => {
    for (const seo of [
      ...projects.map(projectSeo),
      ...courses.map(courseSeo),
    ]) {
      expect(seo.title.length, seo.title).toBeLessThanOrEqual(60);
      expect(seo.description.length, seo.description).toBeLessThanOrEqual(160);
      expect(seo.description).toContain("Rudresh Oza");
    }
  });
  it("fills a short case study or course description from its own data", () => {
    for (const seo of [
      ...projects.filter(isIndexedProject).map(projectSeo),
      ...courses.map(courseSeo),
    ])
      expect(seo.description.length, seo.description).toBeGreaterThanOrEqual(
        120,
      );
    expect(courseSeo(courses.find((c) => c.id === "fde")!).description).toBe(
      "Rudresh Oza: Working embedded with customers to turn business problems into deployed AI systems. A 60-hour, 7-module course, online or on-site.",
    );
  });
  it("names Rudresh Oza in every portfolio page title", () => {
    // Folio keeps its own app titles.
    for (const [path, seo] of Object.entries(pageSeo))
      if (!path.startsWith("/resume-builder"))
        expect(seo.title, path).toContain("Rudresh Oza");
  });
  it("never leaves a course description cut off mid-sentence", () => {
    for (const course of courses)
      expect(courseSeo(course).description, course.id).not.toMatch(/…$/);
  });
  it("answers course questions only from the course data", () => {
    for (const course of courses) {
      const faqs = courseFaqs(course);
      expect(faqs.length).toBeGreaterThanOrEqual(5);
      expect(faqs[0]!.question).toContain(
        course.id === "fde" ? "Forward" : course.title,
      );
      expect(
        faqs.find((f) => f.question.startsWith("How long"))?.answer,
      ).toContain(
        `${course.hours} hours across ${course.modules.length} modules`,
      );
      for (const faq of faqs)
        expect(faq.answer.trim().endsWith(".")).toBe(true);
    }
  });
  it("ends a trimmed description on a whole clause when it can", () => {
    const text = `${"Designing services ".repeat(5)}and performance—using patterns from production platforms that run long past the limit.`;
    const trimmed = metaDescription(text);
    expect(trimmed.endsWith("performance.")).toBe(true);
  });
  it("trims long text at a word boundary", () => {
    const trimmed = metaDescription("word ".repeat(60));
    expect(trimmed.length).toBeLessThanOrEqual(160);
    expect(trimmed.endsWith("…")).toBe(true);
    expect(metaDescription("Short and   tidy.")).toBe("Short and tidy.");
  });
});

describe("Commercial structured data", () => {
  const person = siteJsonLd()["@graph"].find(
    (node) => node["@type"] === "Person",
  ) as unknown as {
    hasCredential: unknown[];
    alumniOf: unknown;
    seeks: unknown;
    makesOffer?: unknown;
  };
  it("sells through courses rather than a separate services list", () => {
    expect(person.makesOffer).toBeUndefined();
  });
  it("adds verified credentials, education, and the roles sought", () => {
    expect(person.hasCredential).toHaveLength(certifications.length);
    expect(person.alumniOf).toMatchObject({
      name: "Poornima Institute of Engineering & Technology",
    });
    expect(person.seeks).toMatchObject({ "@type": "Demand" });
  });
  it("describes course delivery without invented prices", () => {
    for (const course of courses) {
      const data = courseJsonLd(course);
      expect(course.hours).toBeGreaterThan(0);
      expect(data.hasCourseInstance).toMatchObject({
        "@type": "CourseInstance",
        courseMode: ["Online", "Onsite"],
        courseWorkload: `PT${course.hours}H`,
      });
      expect(data.offers).not.toHaveProperty("price");
    }
  });
});

describe("Crawl files", () => {
  it("stamps every sitemap URL with the content date and ranks Training as the selling page", () => {
    const xml = sitemapXml();
    expect(contentUpdated).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    // Translated pages are listed once per language; every other page once.
    const translated = sitePages.filter((p) => isTranslatedPath(p.path)).length;
    expect(xml.match(/<lastmod>/g)).toHaveLength(
      sitePages.length + translated * (localeCodes.length - 1),
    );
    expect(xml).not.toContain("/services/");
    const training = sitePages.find((p) => p.path === "/training")!;
    for (const page of sitePages.filter((p) => p.path !== "/"))
      expect(page.priority).toBeLessThanOrEqual(training.priority);
  });
  it("summarizes courses, case studies, certifications, and contact in llms.txt", () => {
    const text = llmsTxt();
    expect(text.startsWith("# Rudresh Oza")).toBe(true);
    expect(text).not.toContain("## Services");
    for (const course of courses)
      expect(text).toContain(
        `https://rudresh98.github.io/training/${course.id}/`,
      );
    for (const project of projects) expect(text).toContain(project.title);
    expect(text).toContain("ozarudresh18@gmail.com");
  });
});

describe("Role landing pages", () => {
  it("targets each hiring phrase in the title and description", () => {
    const phrases: Record<string, RegExp> = {
      "/forward-deployed-engineer": /Forward Deployed Engineer/,
      "/genai-developer": /GenAI Developer/i,
      "/full-stack-developer": /Full-Stack Developer/i,
    };
    for (const role of roles) {
      const seo = pageSeo[role.path];
      expect(seo.title, role.path).toMatch(phrases[role.path]!);
      expect(seo.description, role.path).toMatch(phrases[role.path]!);
      expect(seo.description).toMatch(/US, UK, Europe and China/);
      expect(sitePages.map((p) => p.path)).toContain(role.path);
    }
  });
  it("only names regions where client work was delivered", () => {
    const places = deliveryRegions.flatMap((entry) => entry.places);
    for (const name of [
      "United States",
      "United Kingdom",
      "Germany",
      "Switzerland",
      "Sweden",
      "China",
    ])
      expect(places).toContain(name);
    for (const role of roles) {
      const regionAnswer = roleFaqs(role)[1]!.answer;
      expect(regionAnswer).toContain("China");
      expect(regionAnswer).toContain("Germany");
    }
  });
  it("lists every role page in llms.txt", () => {
    const text = llmsTxt();
    for (const role of roles) expect(text).toContain(role.path);
  });
});
