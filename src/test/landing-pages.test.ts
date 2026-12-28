import { describe, expect, it } from "vitest";
import {
  isRegionPage,
  landingClientWork,
  landingPages,
  landingProjects,
  landingRedirects,
  landingAreas,
  landingSkills,
} from "@/lib/landing-pages";
import {
  faqJsonLd,
  landingJsonLd,
  llmsFullTxt,
  llmsTxt,
  pageSeo,
  redirectPages,
  sitePages,
  sitemapXml,
  landingUpdated,
} from "@/lib/seo";
import { getProject, profile } from "@/lib/portfolio";
import { isTranslatedPath, localeCodes } from "@/lib/i18n";
import { clientCountries } from "@/lib/client-countries";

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
    // The heading on the page names all four; the search title gives "Full-Stack" up for the name,
    // and the description keeps it.
    for (const term of [/Freelance/, /FDE/, /GenAI/, /Full-Stack/, /Jaipur/])
      expect(page.title).toMatch(term);
    for (const term of [/Freelance/, /FDE/, /GenAI/, /Developer/, /Jaipur/])
      expect(seo.title).toMatch(term);
    expect(seo.title).toMatch(/\| Rudresh Oza$/);
    expect(seo.title.length).toBeLessThanOrEqual(60);
    expect(seo.description.length).toBeLessThanOrEqual(160);
    expect(seo.description).toMatch(/Forward Deployed Engineer/);
    expect(seo.description).toMatch(/full-stack developer in Jaipur/);
    expect(page.answer).toMatch(/Jaipur/);
    expect(page.places.map((p) => p.name)).toContain("Jaipur");
    // Leads the footer's hire links.
    expect(landingPages[0]).toBe(page);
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

  it("answers remote hiring for every market on one page", () => {
    const page = landingPages.find((p) => p.id === "remote")!;
    const seo = pageSeo[page.path];
    expect(page.path).toBe("/hire-remote-developer");
    expect(seo.title.length).toBeLessThanOrEqual(60);
    expect(seo.description.length).toBeLessThanOrEqual(160);
    // A market without a delivered project, and every Indian state, has no page of its own.
    expect(
      landingPages.filter((p) =>
        /-(usa|japan|singapore|malaysia|gujarat|karnataka|indore)$/.test(
          p.path,
        ),
      ),
    ).toEqual([]);
    expect(page.timeZones!.map((row) => row.id)).toEqual([
      "usa",
      "canada",
      "uk",
      "europe",
      "china",
      "singapore",
      "malaysia",
      "japan",
      "australia",
      "new-zealand",
    ]);
    const text = JSON.stringify(page);
    expect(text).toMatch(/mobile|React Native/i);
    expect(text).toMatch(/Forward Deployed Engineer/);
    expect(text).toMatch(/full-stack/i);
  });
  it("gives a market its own page only where a project was delivered for a client there", () => {
    const regions = landingPages.filter(isRegionPage);
    expect(regions.map((p) => p.id)).toEqual([
      "uk",
      "europe",
      "china",
      "australia",
      "new-zealand",
      "canada",
    ]);
    const work = (id: string) =>
      landingClientWork(landingPages.find((p) => p.id === id)!).map(
        (item) => item.project.id,
      );
    // As Rudresh confirmed them.
    expect(work("uk")).toEqual(["music-ai", "anchor"]);
    expect(work("europe")).toEqual(["supply-chain", "mealboy"]);
    expect(work("china")).toEqual(["supply-chain"]);
    expect(work("australia")).toEqual(["death-portal"]);
    expect(work("new-zealand")).toEqual(["mealboy"]);
    expect(work("canada")).toEqual(["tareek"]);
    // Canada is not in the client-geography data: the claim rests on the case study itself.
    expect(getProject("tareek")!.context).toMatch(/Canadian market/);
    // Every other landing page has no region work, and the remote page links each region from its table.
    const remote = landingPages.find((p) => p.id === "remote")!;
    expect(
      remote
        .timeZones!.filter((row) => row.path)
        .map((row) => row.path)
        .sort(),
    ).toEqual(regions.map((p) => p.path).sort());
    for (const page of landingPages.filter((p) => !isRegionPage(p)))
      expect(landingClientWork(page)).toEqual([]);
  });
  it("makes each region page about its own work, not a copy with the place swapped", () => {
    const regions = landingPages.filter(isRegionPage);
    const unique = (values: string[]) =>
      expect(new Set(values).size).toBe(values.length);
    unique(regions.map((p) => p.title));
    unique(regions.map((p) => p.answer));
    unique(regions.map((p) => p.intro));
    unique(regions.map((p) => pageSeo[p.path].title));
    unique(regions.map((p) => pageSeo[p.path].description));
    // No two regions show the same set of delivered projects.
    unique(
      regions.map((p) =>
        landingClientWork(p)
          .map((item) => item.project.id)
          .join(),
      ),
    );
    // No region question is asked on another region's page, apart from the shared contact question.
    const questions = regions.flatMap((p) =>
      p.faqs.slice(0, -1).map((faq) => faq.question),
    );
    unique(questions);
    for (const page of regions) {
      const seo = pageSeo[page.path];
      // The page says he works remotely from India, never that he is based in the market.
      expect(page.answer).toContain(`remotely from ${profile.location}`);
      expect(seo.description).toMatch(/from India/);
      expect(seo.title).toMatch(/^Freelance .*Developer for /);
      expect(seo.title.length).toBeLessThanOrEqual(60);
      expect(seo.description.length).toBeGreaterThanOrEqual(120);
      expect(seo.description.length).toBeLessThanOrEqual(160);
      // Its answer and first question name the delivered work.
      const named = landingClientWork(page).some(
        ({ project }) =>
          page.answer.includes(project.title.split(" ")[0]!) ||
          (project.client !== undefined &&
            page.answer.includes(project.client)),
      );
      expect(named, page.id).toBe(true);
      // Only its own market's row, with no link back to itself.
      expect(page.timeZones).toHaveLength(1);
      expect(page.timeZones![0]!.path).toBeUndefined();
    }
  });
  it("converts a working day abroad to Indian time on each region page", () => {
    const text = (id: string) =>
      JSON.stringify(landingPages.find((p) => p.id === id)!.placeParagraphs);
    expect(text("uk")).toContain(
      "A 09:00 to 17:00 day on UK time is 14:30 to 22:30 in India, or 13:30 to 21:30 during daylight saving time.",
    );
    expect(text("china")).toContain(
      "A 09:00 to 17:00 day on China Standard Time is 06:30 to 14:30 in India.",
    );
    expect(text("canada")).toContain(
      "A 09:00 to 17:00 day on Eastern Time (Toronto) is 19:30 to 03:30 the next day in India",
    );
    expect(text("new-zealand")).toContain("is 02:30 to 10:30 in India");
  });
  it("states the real time difference from India for each market", () => {
    const rows = landingPages.find((p) => p.id === "remote")!.timeZones!;
    const zone = (id: string, index = 0) =>
      rows.find((row) => row.id === id)!.zones[index]!;
    expect(zone("uk")).toEqual({
      name: "UK time",
      standard: "5 hours 30 minutes ahead",
      daylight: "4 hours 30 minutes ahead",
    });
    expect(zone("usa").standard).toBe("10 hours 30 minutes ahead");
    expect(zone("usa", 1).standard).toBe("13 hours 30 minutes ahead");
    expect(zone("japan")).toEqual({
      name: "Japan Standard Time",
      standard: "3 hours 30 minutes behind",
    });
    expect(zone("singapore").standard).toBe("2 hours 30 minutes behind");
    expect(zone("new-zealand").standard).toBe("6 hours 30 minutes behind");
    const faq = JSON.stringify(
      landingPages.find((p) => p.id === "remote")!.faqs,
    );
    expect(faq).toContain("5 hours 30 minutes ahead of UK time");
    expect(faq).toContain("3 hours 30 minutes behind Japan Standard Time");
  });
  it("claims client work abroad only where the client-geography data holds it", () => {
    const page = landingPages.find((p) => p.id === "remote")!;
    const work = (id: string) =>
      page.timeZones!.find((row) => row.id === id)!.clientWork;
    const codes: Record<string, string[]> = {
      usa: ["US"],
      uk: ["UK"],
      europe: ["DE", "CH", "SE"],
      china: ["CN"],
      singapore: ["SG"],
      australia: ["AU"],
      "new-zealand": ["NZ"],
    };
    for (const [id, held] of Object.entries(codes)) {
      expect(work(id), id).toMatch(/^Yes: /);
      for (const code of held)
        expect(work(id)).toContain(
          clientCountries.find((country) => country.code === code)!.name,
        );
    }
    expect(work("canada")).toBe("Yes: Canada");
    for (const id of ["japan", "malaysia"])
      expect(work(id), id).toBe("Not yet");
    expect(JSON.stringify(page.placeParagraphs)).toContain(
      "no client work in Malaysia and Japan yet",
    );
  });
  it("answers for Gujarat, Karnataka, and Indore on the India page, from client-geography cities", () => {
    const india = JSON.stringify(landingPages.find((p) => p.id === "india"));
    for (const place of [
      "Gujarat",
      "Karnataka",
      "Madhya Pradesh",
      "Ahmedabad",
      "Bangalore",
      "Indore",
    ])
      expect(india).toContain(place);
    for (const city of ["Ahmedabad", "Bangalore", "Indore"])
      expect(clientCountries.map((c) => c.name)).toContain(`${city}, India`);
  });
  it("forwards every retired landing URL, in every language, to the page that replaced it", () => {
    const paths = new Set(sitePages.map((p) => p.path));
    for (const redirect of landingRedirects) {
      expect(paths.has(redirect.from)).toBe(false);
      expect(paths.has(redirect.to)).toBe(true);
    }
    const pages = redirectPages();
    expect(pages).toHaveLength(landingRedirects.length * localeCodes.length);
    const file = (name: string) =>
      pages.find((page) => page.fileName === name)!.source;
    const japan = file("hire-remote-developer-japan/index.html");
    expect(japan).toContain(
      '<meta http-equiv="refresh" content="0; url=/hire-remote-developer/#japan">',
    );
    expect(japan).toContain(
      '<link rel="canonical" href="https://rudresh98.github.io/hire-remote-developer/">',
    );
    expect(japan).toContain('content="noindex, follow"');
    expect(file("de/full-stack-developer-gujarat/index.html")).toContain(
      "url=/de/full-stack-developer-india/",
    );
    // The sitemap lists the shared page and the region pages, never a retired URL.
    const sitemap = sitemapXml();
    expect(sitemap).toContain("/hire-remote-developer/</loc>");
    expect(sitemap).toContain("/hire-remote-developer-uk/</loc>");
    for (const retired of ["usa", "japan", "singapore", "malaysia"])
      expect(sitemap).not.toContain(`hire-remote-developer-${retired}`);
    expect(sitemap).not.toContain("full-stack-developer-gujarat");
  });
});
