import { describe, expect, it } from "vitest";
import { isFolioPath } from "@/lib/navigation";
import { llmsTxt, pageSeo, sitemapXml } from "@/lib/seo";
import { getProject } from "@/lib/portfolio";
import { serviceWorkerSource } from "@/folio/lib/service-worker";

describe("Folio resume builder", () => {
  it("treats only /resume-builder pages as the standalone app", () => {
    for (const path of [
      "/resume-builder",
      "/resume-builder/",
      "/resume-builder/editor/",
      "/resume-builder/templates",
    ])
      expect(isFolioPath(path), path).toBe(true);
    for (const path of [
      "/",
      "/projects/resume-builder/",
      "/resume-builder-pro/",
    ])
      expect(isFolioPath(path), path).toBe(false);
  });

  it("ships a service worker that caches only Folio's pages", () => {
    const source = serviceWorkerSource("build-123");
    expect(() => new Function(source)).not.toThrow();
    expect(source).toContain('const VERSION = "build-123";');
    const pages = source.match(/const PAGES = (\[[^\]]*\])/)?.[1];
    expect(JSON.parse(pages ?? "[]")).toEqual([
      "/resume-builder/",
      "/resume-builder/editor/",
      "/resume-builder/templates/",
    ]);
  });

  it("lists the app in the sitemap, llms.txt, and Projects", () => {
    const xml = sitemapXml();
    // The editor is the app's working screen, so it is noindex and stays out of the sitemap.
    const editor = "/resume-builder/editor";
    for (const path of Object.keys(pageSeo).filter(isFolioPath)) {
      const loc = `<loc>https://rudresh98.github.io${path}/</loc>`;
      if (path === editor) expect(xml).not.toContain(loc);
      else expect(xml).toContain(loc);
    }
    expect(llmsTxt()).toContain("https://rudresh98.github.io/resume-builder/");
    expect(getProject("resume-builder")?.links?.[0]?.url).toBe(
      "https://rudresh98.github.io/resume-builder/",
    );
  });
});
