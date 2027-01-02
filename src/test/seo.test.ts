import { describe, expect, it } from "vitest";
import { getProject, projects, profile } from "@/lib/portfolio";
import {
  canonicalUrl,
  defaultMeta,
  isIndexedProject,
  pageHead,
  sitemapXml,
  sitePages,
  siteJsonLd,
  profilePageJsonLd,
  projectJsonLd,
  googleAnalyticsScript,
  site,
} from "@/lib/seo";

describe("Canonical URLs", () => {
  it("matches the trailing-slash URLs GitHub Pages serves", () => {
    expect(canonicalUrl("/")).toBe("https://rudresh98.github.io/");
    expect(canonicalUrl("/about")).toBe("https://rudresh98.github.io/about/");
    expect(canonicalUrl("/projects/anchor/")).toBe(
      "https://rudresh98.github.io/projects/anchor/",
    );
  });
  it("emits one canonical link and matching og:url per page", () => {
    const head = pageHead("About", "Description", "/about");
    expect(head.links.filter((link) => link.rel === "canonical")).toEqual([
      { rel: "canonical", href: "https://rudresh98.github.io/about/" },
    ]);
    expect(head.meta).toContainEqual({
      property: "og:url",
      content: "https://rudresh98.github.io/about/",
    });
    expect(head.meta).toContainEqual({
      title: "About | Rudresh Oza — Forward Deployed Engineer (FDE)",
    });
  });
  it("lets a page replace the site preview image with all of its tags", () => {
    const head = pageHead("App", "Description", "/snugbox", {
      image: { path: "/app.jpg", width: 1200, height: 630, alt: "App card" },
    });
    const image = "https://rudresh98.github.io/app.jpg";
    for (const tag of [
      { property: "og:image", content: image },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "App card" },
      { name: "twitter:image", content: image },
      { name: "twitter:image:alt", content: "App card" },
    ])
      expect(head.meta).toContainEqual(tag);
    expect(pageHead("About", "Description", "/about").meta).not.toContainEqual(
      expect.objectContaining({ property: "og:image" }),
    );
    expect(defaultMeta()).toContainEqual({
      property: "og:image",
      content: "https://rudresh98.github.io/og-image.png",
    });
  });
  it("keeps unavailable pages out of the index", () => {
    const head = pageHead("Missing", "Description", "/projects/missing", {
      noindex: true,
    });
    expect(head.links).toEqual([]);
    expect(head.meta).toContainEqual({
      name: "robots",
      content: "noindex, follow",
    });
  });
});

describe("Sitemap", () => {
  it("lists every named page and case study once", () => {
    const xml = sitemapXml();
    for (const path of [
      "/",
      "/about/",
      "/expertise/",
      "/experience/",
      "/projects/",
      "/certifications/",
      "/training/",
      "/training/full-stack/",
      "/training/backend/",
      "/training/database/",
      "/training/infra/",
      "/training/databricks/",
      "/training/genai/",
      "/training/fde/",
      "/contact/",
      ...projects.filter(isIndexedProject).map((p) => `/projects/${p.id}/`),
    ])
      expect(xml).toContain(`<loc>https://rudresh98.github.io${path}</loc>`);
    // Briefs stay reachable from the gallery but out of the sitemap and search results.
    const briefs = projects.filter((p) => p.tier === "brief");
    expect(briefs.length).toBeGreaterThan(0);
    for (const brief of briefs)
      expect(xml).not.toContain(`/projects/${brief.id}/`);
    expect(new Set(sitePages.map((p) => p.path)).size).toBe(sitePages.length);
  });
  it("does not list the SPA shell or not-found page", () => {
    expect(sitemapXml()).not.toMatch(/shell|404/);
  });
});

describe("Structured data", () => {
  it("names the site for Google site names rather than the github.io host", () => {
    const website = siteJsonLd()["@graph"].find(
      (node) => node["@type"] === "WebSite",
    );
    expect(website).toMatchObject({
      name: "Rudresh Oza",
      alternateName: ["Rudresh Oza Portfolio", "rudresh98.github.io"],
      url: "https://rudresh98.github.io/",
    });
  });
  it("points linked case studies at their live pages", () => {
    expect(projectJsonLd(getProject("maitrii-infotech")!)).toMatchObject({
      sameAs: ["https://www.maitriiinfotech.com/"],
    });
    // The site now at mealboy.nl is a later rebuild by another team, so the case study does not link it.
    expect(projectJsonLd(getProject("mealboy")!)).not.toHaveProperty("sameAs");
    expect(projectJsonLd(getProject("anchor")!)).not.toHaveProperty("sameAs");
  });
  it("names the portrait as the picture of a profile page", () => {
    const url = "https://rudresh98.github.io/assets/portrait.webp";
    expect(
      profilePageJsonLd("/", "Home", "/assets/portrait.webp"),
    ).toMatchObject({ primaryImageOfPage: { url }, thumbnailUrl: url });
  });
  it("describes the person with verified profile links", () => {
    const person = siteJsonLd("/assets/portrait.png")["@graph"].find(
      (node) => node["@type"] === "Person",
    );
    expect(person).toMatchObject({
      name: profile.name,
      jobTitle: profile.role,
      image: "https://rudresh98.github.io/assets/portrait.png",
      // Profiles only: credential pages belong to hasCredential, not sameAs.
      sameAs: [profile.linkedin, profile.github],
    });
    // areaServed is not a Person property; it describes the work the person seeks.
    expect(person).not.toHaveProperty("areaServed");
    expect(
      (
        person as { seeks: { areaServed: { name: string }[] } }
      ).seeks.areaServed.map((area) => area.name),
    ).toEqual(expect.arrayContaining(["India", "Jaipur"]));
  });
  it("attributes each case study to the site author", () => {
    for (const project of projects)
      expect(projectJsonLd(project)).toMatchObject({
        name: project.title,
        url: canonicalUrl(`/projects/${project.id}`),
        author: { "@id": "https://rudresh98.github.io/#person" },
      });
  });
});

describe("Google Analytics", () => {
  const run = (search: string) => {
    window.history.replaceState(null, "", `/${search}`);
    document.head.innerHTML = "";
    delete (window as { dataLayer?: unknown }).dataLayer;
    new Function(googleAnalyticsScript)();
    return document.head.querySelector<HTMLScriptElement>(
      'script[src*="googletagmanager.com/gtag/js"]',
    );
  };
  it("loads gtag.js and configures the measurement ID", () => {
    expect(run("")?.src).toBe(
      `https://www.googletagmanager.com/gtag/js?id=${site.googleAnalyticsId}`,
    );
    const calls = (window as { dataLayer?: IArguments[] }).dataLayer?.map(
      (args) => Array.from(args),
    );
    expect(calls).toContainEqual(["config", site.googleAnalyticsId]);
  });
  it("stays off in dock previews", () => {
    expect(run("?preview=1")).toBeNull();
    expect((window as { dataLayer?: unknown }).dataLayer).toBeUndefined();
  });
});
