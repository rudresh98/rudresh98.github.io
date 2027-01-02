import { describe, expect, it } from "vitest";
import {
  achievements,
  training,
  filterProjects,
  emailDraft,
  getProject,
  getNextProject,
  projectCategories,
  projects,
} from "@/lib/portfolio";
import { projectVisuals } from "@/lib/portfolio-visuals";
import { testimonials } from "@/lib/testimonials";
describe("Confirmed professional achievements", () => {
  it("keeps 15000 transactions over six months", () => {
    expect(achievements.transactions).toBe(15000);
    expect(achievements.transactionMonths).toBe(6);
  });
  it("keeps 200000 clients", () => expect(achievements.clients).toBe(200000));
  it("keeps 40 percent transaction speed improvement", () =>
    expect(achievements.transactionSpeedPercent).toBe(40));
  it("keeps 15 resolved issues within one month", () => {
    expect(achievements.issuesResolved).toBe(15);
    expect(achievements.issueMonths).toBe(1);
  });
  it("keeps 1 billion lines of code written", () =>
    expect(achievements.codeLines).toBe(1000000000));
  it("keeps 5000 students trained over five years", () => {
    expect(achievements.studentsTrained).toBe(5000);
    expect(achievements.trainingYears).toBe(5);
  });
  it("keeps only the confirmed training formats and topics", () => {
    expect(training.formats).toEqual([
      "Corporate training",
      "College & university sessions",
      "Own institute & online courses",
      "Mentoring & internships",
    ]);
    expect(training.topics).toEqual([
      "Full-stack web development",
      "Generative AI & LLMs",
    ]);
  });
});
describe("Portfolio interactions", () => {
  it("resolves every case study by stable ID", () => {
    for (const id of [
      "music-ai",
      "supply-chain",
      "anchor",
      "workforce-databricks",
      "izo-sdwan",
      "reporting",
      "death-portal",
      "plant-health",
      "mealboy",
      "tareek",
      "maitrii-infotech",
      "fundflick",
      "ai2go",
      "qualitech",
    ])
      expect(getProject(id)?.id).toBe(id);
  });
  it("gives every project an illustrative visual and only https live links", () => {
    for (const p of projects) {
      expect(projectVisuals[p.id]).toBeTruthy();
      for (const link of p.links ?? [])
        expect(new URL(link.url).protocol).toBe("https:");
    }
  });
  it("links client work to its confirmed public pages", () => {
    // The AI Agent Platform names no client and links no site, at Rudresh's request.
    expect(getProject("music-ai")?.client).toBeUndefined();
    expect(getProject("music-ai")?.links).toBeUndefined();
    expect(JSON.stringify(getProject("music-ai"))).not.toMatch(/pollstar/i);
    expect(getProject("plant-health")?.links?.[0]?.url).toBe(
      "https://play.google.com/store/apps/details?id=com.hydrofarmtech.Genie_AI",
    );
    expect(getProject("death-portal")?.links?.map((l) => l.url)).toEqual([
      "https://play.google.com/store/apps/details?id=com.ripme.production",
      "https://apps.apple.com/app/ripme/id6793415341",
    ]);
    expect(getProject("tareek")?.links).toBeUndefined();
    expect(getProject("mealboy")?.links).toBeUndefined();
  });
  it("does not resolve unknown case studies", () => {
    expect(getProject("unknown")).toBeUndefined();
    expect(getNextProject("unknown")).toBeUndefined();
  });
  it("advances case studies and wraps the final project", () => {
    expect(getNextProject("music-ai")?.id).toBe("supply-chain");
    expect(getNextProject("reporting")?.id).toBe("death-portal");
    expect(getNextProject("death-portal")?.id).toBe("plant-health");
    expect(getNextProject("plant-health")?.id).toBe("mealboy");
    expect(getNextProject("qualitech")?.id).toBe("music-ai");
  });
  it("filters GenAI projects, including platforms with a GenAI layer", () => {
    expect(filterProjects("GenAI").map((p) => p.id)).toEqual([
      "music-ai",
      "workforce-databricks",
      "fundflick",
    ]);
  });
  it("lists the Databricks workforce platform under Data Engineering and GenAI, with no client or link", () => {
    const p = getProject("workforce-databricks")!;
    expect(projectCategories(p)).toEqual(["Data Engineering", "GenAI"]);
    expect(filterProjects("Data Engineering").map((x) => x.id)).toEqual([
      "workforce-databricks",
      "izo-sdwan",
    ]);
    // Rudresh described the engagement without naming a client or a public page.
    expect(p.client).toBeUndefined();
    expect(p.links).toBeUndefined();
    expect(getNextProject("anchor")?.id).toBe("workforce-databricks");
  });
  it("lists Fund Flick under both Full Stack and GenAI as one case study", () => {
    expect(getProject("fundflick-hrms")).toBeUndefined();
    expect(projectCategories(getProject("fundflick")!)).toEqual([
      "Full Stack",
      "GenAI",
    ]);
    expect(filterProjects("Full Stack").map((p) => p.id)).toContain(
      "fundflick",
    );
    expect(getNextProject("fundflick")?.id).toBe("ai2go");
  });
  it("filters mobile work", () =>
    expect(filterProjects("Mobile").map((p) => p.id)).toEqual([
      "death-portal",
      "plant-health",
      "tareek",
    ]));
  it("filters web work", () =>
    expect(filterProjects("Web").map((p) => p.id)).toEqual([
      "resume-builder",
      "maitrii-infotech",
      "ai2go",
      "qualitech",
    ]));
  it("links Fund Flick to its Play Store app and website", () => {
    const p = getProject("fundflick")!;
    expect(p.category).toBe("Full Stack");
    expect(p.links?.map((l) => l.url)).toEqual([
      "https://play.google.com/store/apps/details?id=com.maitrii.losapp",
      "https://www.fundflick.in/",
    ]);
  });
  it("filters cloud work", () =>
    expect(filterProjects("Cloud").map((p) => p.id)).toEqual([
      "supply-chain",
      "reporting",
    ]));
  it("builds an email draft with actual recipient and encoded user input", () => {
    const url = emailDraft(
      "Ada",
      "ada@example.com",
      "AI & cloud",
      "Hello\nWorld",
    );
    expect(url).toContain("mailto:ozarudresh18@gmail.com?");
    expect(url).toContain("subject=AI%20%26%20cloud");
    expect(decodeURIComponent(url)).toContain(
      "From: Ada\nEmail: ada@example.com\n\nHello\nWorld",
    );
  });
});
describe("Approved testimonials", () => {
  it("publishes the seven quotes Rudresh supplied, attributed by name", () => {
    expect(testimonials).toHaveLength(7);
    expect(testimonials.map((t) => t.name)).toEqual([
      "Rami Chaar",
      "Prashant Kumar",
      "Neetu Dave",
      "Aatharv Bharve",
      "Harshal Jain",
      "Khushal Gupta",
      "Aman Bhargav",
    ]);
    for (const t of testimonials) expect(t.quote.length).toBeGreaterThan(40);
  });
  it("keeps no placeholder entries in the published quotes", () => {
    for (const t of testimonials) {
      expect(t.quote).not.toContain("pending");
      expect(t.quote).not.toContain("Placeholder");
      expect(t.quote).not.toContain("to be added");
    }
  });
});
