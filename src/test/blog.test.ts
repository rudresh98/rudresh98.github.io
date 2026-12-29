import { describe, expect, it } from "vitest";
import {
  adjacentPosts,
  filterPosts,
  publishedPosts,
  relatedPosts,
  type BlogMeta,
} from "@/lib/blog";
import { getPost, posts } from "@/lib/blog-posts";
import { parsePost, renderMarkdown, rssXml } from "../../scripts/blog";

const post = (slug: string, extra: Partial<BlogMeta> = {}): BlogMeta => ({
  ...posts[0]!,
  slug,
  path: `/blog/${slug}`,
  title: slug,
  ...extra,
});

describe("Blog posts", () => {
  it("discovers published Markdown posts and loads their body", async () => {
    expect(posts.length).toBeGreaterThan(0);
    for (const meta of posts) {
      const loaded = await getPost(meta.slug);
      expect(loaded?.body.html).toContain("<h2 id=");
      expect(meta.path).toBe(`/blog/${meta.slug}`);
    }
    expect(await getPost("missing")).toBeUndefined();
  });

  it("hides drafts and lists newest first", () => {
    const list = publishedPosts([
      post("old", { published: "2026-01-01" }),
      post("draft", { draft: true }),
      post("new", { published: "2026-02-01" }),
    ]);
    expect(list.map((p) => p.slug)).toEqual(["new", "old"]);
  });

  it("searches, filters, and links neighbouring posts", () => {
    const list = [
      post("c", { tags: ["Python"], category: "AI" }),
      post("b", { tags: ["AWS"], category: "Cloud" }),
      post("a", { tags: ["Python"], category: "Backend" }),
    ];
    expect(filterPosts(list, { tag: "Python" })).toHaveLength(2);
    expect(filterPosts(list, { category: "Cloud" })[0]?.slug).toBe("b");
    expect(filterPosts(list, { query: "no-such-word" })).toEqual([]);
    expect(relatedPosts(list, list[0]!).map((p) => p.slug)).toEqual(["a"]);
    expect(adjacentPosts(list, "b").previous?.slug).toBe("a");
    expect(adjacentPosts(list, "b").next?.slug).toBe("c");
  });

  it("fails on incomplete front matter", () => {
    expect(() => parsePost("x.md", "no front matter")).toThrow(/front matter/);
    expect(() => parsePost("x.md", "---\ntitle: A\n---\nBody")).toThrow(
      /description/,
    );
  });

  it("escapes raw HTML and builds the table of contents", () => {
    const { html, toc } = renderMarkdown(
      "x.md",
      "## One\n\n<script>alert(1)</script>\n\n## One\n\n```python\nx = 1\n```",
    );
    expect(html).not.toContain("<script>");
    expect(toc.map((item) => item.id)).toEqual(["one", "one-1"]);
    expect(html).toContain("data-copy");
  });

  it("lists each post in the RSS feed under its canonical URL", () => {
    const xml = rssXml("https://rudresh98.github.io", posts);
    for (const meta of posts)
      expect(xml).toContain(`https://rudresh98.github.io${meta.path}/`);
  });
});
