import { describe, expect, it } from "vitest";
import {
  landingPages,
  landingProjects,
  landingAreas,
  landingSkills,
} from "@/lib/landing-pages";
import {
  faqJsonLd,
  landingJsonLd,
  llmsFullTxt,
  llmsTxt,
  pageSeo,
  sitePages,
  sitemapXml,
  landingUpdated,
} from "@/lib/seo";
import { profile } from "@/lib/portfolio";
import { isTranslatedPath } from "@/lib/i18n";

describe("Place and engagement landing pages", () => {
  it("targets Rajasthan, India, and freelance hiring in titles and descriptions", () => {
    const seo = (id: string) =>
      pageSeo[landingPages.find((p) => p.id === id)!.path];
    expect(seo("rajasthan").title).toMatch(/Rajasthan/);
    expect(seo("rajasthan").description).toMatch(/Jaipur, Rajasthan/);
    expect(seo("india").title).toMatch(/India/);
    expect(seo("freelance").title).toMatch(/Freelance/);
    expect(pageSeo["/contact"].description).toMatch(/freelance/);
    expect(pageSeo["/training"].description).toMatch(/Jaipur/);
  });
  it("targets the freelance FDE, GenAI, and full-stack search in Jaipur", () => {
    const page = landingPages.find((p) => p.id === "jaipur")!;
    const seo = pageSeo[page.path];
    for (const term of [/Freelance/, /FDE/, /GenAI/, /Full-Stack/, /Jaipur/])
      expect(seo.title).toMatch(term);
    expect(seo.title.length).toBeLessThanOrEqual(60);
    expect(seo.description.length).toBeLessThanOrEqual(160);
    expect(seo.description).toMatch(/Forward Deployed Engineer/);
    expect(page.title).toBe(seo.title);
    expect(page.answer).toMatch(/Jaipur/);
    expect(page.places.map((p) => p.name)).toContain("Jaipur");
    // Leads the footer's hire links and stays out of the region group.
    expect(landingPages[0]).toBe(page);
    expect(page.region).toBeUndefined();
  });
  it("stays English-only, so each page canonicalizes to its English URL", () => {
    for (const page of landingPages)
      expect(isTranslatedPath(page.path)).toBe(false);
  });
  it("answers its question first, in a snippet-length summary with contact details", () => {
    for (const page of landingPages) {
      const words = page.answer.split(/\s+/).length;
      expect(words, page.id).toBeGreaterThanOrEqual(30);
      expect(words, page.id).toBeLessThanOrEqual(70);
      expect(page.answerHeading.endsWith("?")).toBe(true);
      expect(page.faqs.length).toBeGreaterThanOrEqual(4);
      expect(JSON.stringify(page.faqs)).toContain(profile.email);
    }
  });
  it("never states a price, rate, or client that the site does not already hold", () => {
    for (const page of landingPages) {
      const text = JSON.stringify(page);
      expect(text).not.toMatch(/₹|\$\d|USD|INR|per hour|\/hr/i);
    }
    expect(landingPages.every((p) => landingProjects(p).length >= 3)).toBe(
      true,
    );
    expect(
      landingPages.every(
        (p) => landingAreas(p).length + landingSkills(p).length >= 2,
      ),
    ).toBe(true);
  });
  it("is listed in the sitemap with its own date, llms.txt, and llms-full.txt", () => {
    const sitemap = sitemapXml();
    for (const page of landingPages) {
      expect(sitePages.map((p) => p.path)).toContain(page.path);
      expect(sitemap).toContain(`https://rudresh98.github.io${page.path}/`);
      expect(llmsTxt()).toContain(page.path);
      expect(llmsFullTxt()).toContain(page.answer);
    }
    expect(sitemap).toContain(`<lastmod>${landingUpdated}</lastmod>`);
    expect(llmsFullTxt().startsWith(llmsTxt().trimEnd())).toBe(true);
    expect(llmsFullTxt()).toContain("## Full text: case studies");
    expect(llmsFullTxt()).toContain("## Full text: course outlines");
  });
  it("marks the summary speakable and the page about the occupation in its place", () => {
    const ld = landingJsonLd(landingPages[0]!) as {
      speakable: { cssSelector: string[] };
      about: { occupationLocation: { name: string }[] };
    };
    expect(ld.speakable.cssSelector).toEqual(["[data-speakable]"]);
    expect(ld.about.occupationLocation.map((p) => p.name)).toEqual([
      "Rajasthan",
      "Jaipur",
    ]);
    const faq = faqJsonLd(landingPages[2]!.path, landingPages[2]!.faqs) as {
      mainEntity: unknown[];
    };
    expect(faq.mainEntity).toHaveLength(landingPages[2]!.faqs.length);
  });

  it("covers Rajasthan, Gujarat, Karnataka, and Indore with the full-stack, mobile, and FDE roles", () => {
    const regions = landingPages.filter((p) => p.region);
    expect(regions.map((p) => p.id).sort()).toEqual([
      "australia",
      "europe",
      "gujarat",
      "indore",
      "japan",
      "karnataka",
      "malaysia",
      "new-zealand",
      "rajasthan",
      "singapore",
      "uk",
      "usa",
    ]);
    for (const page of regions) {
      const seo = pageSeo[page.path];
      expect(seo.title, page.id).toMatch(
        /Rajasthan|Gujarat|Karnataka|Indore|US|UK|Europe|Australia|New Zealand|Japan|Singapore|Malaysia/,
      );
      expect(seo.title.length, page.id).toBeLessThanOrEqual(60);
      expect(seo.description.length, page.id).toBeLessThanOrEqual(160);
      const text = JSON.stringify(page);
      expect(text).toMatch(/mobile/i);
      expect(text).toMatch(/Forward Deployed Engineer/);
      expect(text).toMatch(/full-stack/i);
    }
  });
  it("claims client work abroad only where the client-geography data holds it", () => {
    const market = (id: string) =>
      JSON.stringify(landingPages.find((p) => p.id === id));
    for (const id of [
      "usa",
      "uk",
      "europe",
      "australia",
      "new-zealand",
      "singapore",
    ])
      expect(market(id), id).toContain("Client work has included");
    for (const id of ["japan", "malaysia"])
      expect(market(id), id).toContain("no client work in");
    expect(market("japan")).toContain("3 hours 30 minutes behind Japan");
    expect(market("singapore")).toContain(
      "2 hours 30 minutes behind Singapore",
    );
    expect(market("uk")).toContain("5 hours 30 minutes ahead of UK time");
    expect(market("new-zealand")).toContain(
      "6 hours 30 minutes behind New Zealand Time",
    );
  });
  it("claims client work only in cities from the client-geography data", () => {
    const gujarat = JSON.stringify(
      landingPages.find((p) => p.id === "gujarat"),
    );
    expect(gujarat).toContain("Ahmedabad");
    const karnataka = JSON.stringify(
      landingPages.find((p) => p.id === "karnataka"),
    );
    expect(karnataka).toContain("Bangalore");
    expect(
      JSON.stringify(landingPages.find((p) => p.id === "indore")),
    ).toContain("Indore");
  });
});
