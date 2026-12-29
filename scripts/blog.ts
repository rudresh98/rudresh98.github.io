// Build-time side of the blog: reads src/content/blog/*.md, fails the build on invalid front matter or a missing
// image, renders Markdown to HTML, and emits the RSS feed.
import fs from "node:fs";
import path from "node:path";
import hljs from "highlight.js/lib/common";
import { Marked } from "marked";
import { parse as parseYaml } from "yaml";
import type { Plugin } from "vite";
import { z } from "zod";
import { publishedPosts, type BlogBody, type BlogMeta } from "../src/lib/blog";

const root = path.resolve(import.meta.dirname, "..");
export const blogDir = path.join(root, "src/content/blog");

const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "use YYYY-MM-DD");
const frontMatter = z.strictObject({
  title: z.string().min(1),
  seoTitle: z.string().min(1).max(60),
  description: z.string().min(120).max(160),
  author: z.string().min(1),
  published: isoDate,
  updated: isoDate,
  category: z.string().min(1),
  tags: z.array(z.string().min(1)).min(1),
  primaryKeyword: z.string().min(1),
  secondaryKeywords: z.array(z.string().min(1)),
  cover: z.string().startsWith("/blog/"),
  coverAlt: z.string().min(20),
  draft: z.boolean(),
  references: z.array(z.strictObject({ title: z.string(), url: z.url() })),
});

function requireAsset(url: string, file: string) {
  if (!fs.existsSync(path.join(root, "public", url)))
    throw new Error(`${file}: image ${url} is missing from public/`);
}

export function parsePost(file: string, source: string) {
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/.exec(source);
  if (!match) throw new Error(`${file}: missing front matter`);
  const parsed = frontMatter.safeParse(parseYaml(match[1]!));
  if (!parsed.success)
    throw new Error(`${file}: ${z.prettifyError(parsed.error)}`);
  const slug = path.basename(file, ".md");
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug))
    throw new Error(`${file}: the file name is the slug; use kebab-case`);
  const markdown = match[2]!;
  requireAsset(parsed.data.cover, file);
  const meta: BlogMeta = {
    ...parsed.data,
    slug,
    path: `/blog/${slug}`,
    readingMinutes: Math.max(
      1,
      Math.round(markdown.split(/\s+/).filter(Boolean).length / 220),
    ),
  };
  return { meta, markdown };
}

const escapeHtml = (text: string) =>
  text.replace(
    /[&<>"]/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c as "&"],
  );

export function renderMarkdown(file: string, markdown: string): BlogBody {
  const toc: BlogBody["toc"] = [];
  const used = new Map<string, number>();
  const marked = new Marked({
    renderer: {
      heading({ tokens, depth, text }) {
        const base =
          text
            .toLowerCase()
            .replace(/`/g, "")
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/^-|-$/g, "") || "section";
        const count = used.get(base) ?? 0;
        used.set(base, count + 1);
        const id = count ? `${base}-${count}` : base;
        const inner = this.parser.parseInline(tokens);
        if (depth === 2) toc.push({ id, text: text.replace(/`/g, "") });
        return `<h${depth} id="${id}">${inner}<a class="heading-anchor" href="#${id}" aria-label="Link to this section">#</a></h${depth}>\n`;
      },
      code({ text, lang }) {
        const language = lang && hljs.getLanguage(lang) ? lang : "plaintext";
        const html = hljs.highlight(text, { language }).value;
        return `<div class="code-block"><button type="button" data-copy>Copy</button><pre tabindex="0"><code class="hljs language-${language}">${html}</code></pre></div>\n`;
      },
      table(token) {
        const cell = (tag: string, c: (typeof token.header)[number]) =>
          `<${tag}${c.align ? ` style="text-align:${c.align}"` : ""}>${this.parser.parseInline(c.tokens)}</${tag}>`;
        const head = token.header.map((c) => cell("th", c)).join("");
        const rows = token.rows
          .map((row) => `<tr>${row.map((c) => cell("td", c)).join("")}</tr>`)
          .join("");
        return `<div class="table-scroll"><table><thead><tr>${head}</tr></thead><tbody>${rows}</tbody></table></div>\n`;
      },
      link({ href, tokens }) {
        const external = /^https?:\/\//.test(href);
        return `<a href="${escapeHtml(href)}"${external ? ' target="_blank" rel="noopener noreferrer"' : ""}>${this.parser.parseInline(tokens)}</a>`;
      },
      // An image title such as "1080x1350" reserves its space, so the page doesn't shift while it loads.
      image({ href, title, text }) {
        if (href.startsWith("/")) requireAsset(href, file);
        const size = /^(\d+)x(\d+)$/.exec(title ?? "");
        return `<img src="${escapeHtml(href)}" alt="${escapeHtml(text)}"${size ? ` width="${size[1]}" height="${size[2]}"` : ""} loading="lazy" decoding="async">`;
      },
      html({ text }) {
        return escapeHtml(text);
      },
    },
  });
  return { html: marked.parse(markdown) as string, toc };
}

export function readPosts() {
  if (!fs.existsSync(blogDir)) return [];
  return fs
    .readdirSync(blogDir)
    .filter((name) => name.endsWith(".md"))
    .map((name) =>
      parsePost(name, fs.readFileSync(path.join(blogDir, name), "utf8")),
    );
}

export const blogPosts = () =>
  publishedPosts(readPosts().map((post) => post.meta));

export function rssXml(siteUrl: string, posts: BlogMeta[]) {
  const items = posts
    .map((post) => {
      const url = `${siteUrl}${post.path}/`;
      return `  <item>\n    <title>${escapeHtml(post.title)}</title>\n    <link>${url}</link>\n    <guid>${url}</guid>\n    <pubDate>${new Date(`${post.published}T00:00:00Z`).toUTCString()}</pubDate>\n    <description>${escapeHtml(post.description)}</description>\n  </item>`;
    })
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0">\n<channel>\n  <title>Rudresh Oza — Blog</title>\n  <link>${siteUrl}/blog/</link>\n  <description>Engineering articles by Rudresh Oza.</description>\n  <language>en</language>\n${items}\n</channel>\n</rss>\n`;
}

// Turns `post.md?meta` and `post.md?body` into JavaScript modules (see src/lib/blog-posts.ts).
export function blogContent(): Plugin {
  return {
    name: "blog-content",
    enforce: "pre",
    transform(source, id) {
      const [file, query] = id.split("?") as [string, string?];
      if (!file.endsWith(".md") || (query !== "meta" && query !== "body"))
        return;
      const { meta, markdown } = parsePost(file, source);
      const value =
        query === "meta" ? meta : renderMarkdown(path.basename(file), markdown);
      return { code: `export default ${JSON.stringify(value)};`, map: null };
    },
  };
}
