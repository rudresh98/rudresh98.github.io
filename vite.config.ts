// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import type { Plugin } from "vite";
import {
  canonicalUrl,
  llmsFullTxt,
  llmsTxt,
  redirectPages,
  sitemapXml,
} from "./src/lib/seo";
import { siteUrl } from "./src/lib/site-url";
import { guideMarkdown, guides } from "./src/lib/guides";
// The sitemap and llms.txt name pages in every language, so the build keeps all dictionaries in memory.
import "./src/lib/messages/all";
import { localeCodes, localePath } from "./src/lib/i18n";
import { serviceWorkerSource } from "./src/folio/lib/service-worker";
import { blogContent, blogPosts, rssXml } from "./scripts/blog";

// One id per build, shared by Folio's client bundle (VITE_ vars are inlined into import.meta.env)
// and its service worker, so an open tab can tell when a newer deploy is live. Kept on process.env
// so every environment that re-reads this file agrees on it.
const folioBuildId = (process.env["VITE_FOLIO_BUILD_ID"] ||=
  process.env["GITHUB_SHA"]?.slice(0, 12) || Date.now().toString(36));

// Emits sitemap.xml, llms.txt, llms-full.txt, and the redirect pages for retired URLs from portfolio data, so
// every page is listed with its canonical URL.
const sitemap: Plugin = {
  name: "portfolio-sitemap",
  apply: "build",
  applyToEnvironment: (environment) => environment.name === "client",
  generateBundle() {
    const posts = blogPosts();
    this.emitFile({
      type: "asset",
      fileName: "sitemap.xml",
      source: sitemapXml(
        posts.map((post) => ({
          path: post.path,
          priority: 0.8,
          changefreq: "monthly",
          updated: post.updated,
        })),
      ),
    });
    this.emitFile({
      type: "asset",
      fileName: "blog/rss.xml",
      source: rssXml(siteUrl, posts),
    });
    const blogList = posts
      .map(
        (post) =>
          `- [${post.title}](${canonicalUrl(post.path)}): ${post.description}`,
      )
      .join("\n");
    this.emitFile({
      type: "asset",
      fileName: "llms.txt",
      source: `${llmsTxt()}\n## Blog\n\n${blogList}\n`,
    });
    // A plain-text copy beside each guide (/guides/<slug>.md) for AI crawlers.
    for (const guide of guides)
      this.emitFile({
        type: "asset",
        fileName: `guides/${guide.slug}.md`,
        source: guideMarkdown(guide),
      });
    this.emitFile({
      type: "asset",
      fileName: "llms-full.txt",
      source: llmsFullTxt(),
    });
    // Retired landing URLs forward to the pages that replaced them.
    for (const page of redirectPages())
      this.emitFile({ type: "asset", ...page });
  },
};

// Folio's service worker, written beside its pages so its scope covers only /resume-builder/.
const folioServiceWorker: Plugin = {
  name: "folio-service-worker",
  apply: "build",
  applyToEnvironment: (environment) => environment.name === "client",
  generateBundle() {
    this.emitFile({
      type: "asset",
      fileName: "resume-builder/sw.js",
      source: serviceWorkerSource(folioBuildId),
    });
  },
};

export default defineConfig({
  plugins: [blogContent(), sitemap, folioServiceWorker],
  // GitHub Pages only serves static files, so skip the Cloudflare server bundle.
  nitro: false,
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
    // Prerender every route to static HTML (crawling finds each /projects/<id> page).
    prerender: {
      enabled: true,
      crawlLinks: true,
      autoSubfolderIndex: true,
      failOnError: true,
    },
    // Each language has its own home page; crawling its links prerenders the rest of that language's pages.
    // Folio's landing page links to its templates and editor, so crawling from it covers the app.
    pages: [
      ...localeCodes.map((code) => ({ path: localePath("/", code) })),
      { path: "/resume-builder/" },
    ],
    // Route-agnostic shell written to 404.html; GitHub Pages serves it for unknown URLs
    // and the client router renders the matching route or the not-found page.
    spa: {
      enabled: true,
      maskPath: "/?shell",
      prerender: { outputPath: "/404" },
    },
  },
});
