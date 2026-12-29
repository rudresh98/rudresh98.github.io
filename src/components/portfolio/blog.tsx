import { useEffect, useRef, useState, type MouseEvent } from "react";
import { Link } from "@tanstack/react-router";
import {
  adjacentPosts,
  dateLabel,
  filterPosts,
  relatedPosts,
  type BlogBody,
  type BlogMeta,
} from "@/lib/blog";
import { profile } from "@/lib/portfolio";
import { siteUrl } from "@/lib/site-url";
import { Page, PageIntro } from "./content";
import { useI18n } from "./i18n";

// Static files live in public/; a .webp sits beside each cover for the page itself.
const webp = (cover: string) => cover.replace(/\.png$/, ".webp");

function Byline({ post }: { post: BlogMeta }) {
  return (
    <p className="text-xs text-muted-foreground">
      <time dateTime={post.published}>{dateLabel(post.published)}</time>
      {post.updated !== post.published && (
        <>
          {" · Updated "}
          <time dateTime={post.updated}>{dateLabel(post.updated)}</time>
        </>
      )}
      {` · ${post.readingMinutes} min read · ${post.category}`}
    </p>
  );
}

function PostCard({ post }: { post: BlogMeta }) {
  return (
    <li className="border-t border-border pt-5">
      <Link to="/blog/$slug" params={{ slug: post.slug }}>
        <img
          src={webp(post.cover)}
          alt={post.coverAlt}
          width={1200}
          height={630}
          loading="lazy"
          decoding="async"
          className="mb-4 h-auto w-full rounded-lg border border-border"
        />
        <h2 className="text-lg font-bold">{post.title}</h2>
      </Link>
      <p className="mt-3 text-sm leading-7 text-muted-foreground">
        {post.description}
      </p>
      <div className="mt-3">
        <Byline post={post} />
      </div>
    </li>
  );
}

function FilterRow({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: string[];
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div role="group" aria-label={label} className="blog-filters">
      <span className="text-xs text-muted-foreground">{label}:</span>
      {["", ...options].map((option) => (
        <button
          key={option || "all"}
          type="button"
          aria-pressed={value === option}
          onClick={() => onChange(option)}
        >
          {option || "All"}
        </button>
      ))}
    </div>
  );
}

const unique = (values: string[]) => [...new Set(values)].sort();

export function BlogIndex({ posts }: { posts: BlogMeta[] }) {
  const { contentLang } = useI18n();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [tag, setTag] = useState("");
  const shown = filterPosts(posts, { query, category, tag });
  return (
    <Page>
      <div lang={contentLang} className="pb-16">
        <PageIntro
          eyebrow="Blog"
          title="Engineering notes on AI agents and full-stack systems"
          description="Tested, practical articles on building reliable software, with working code and honest trade-offs."
        />
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search articles"
          aria-label="Search articles"
          className="blog-search"
        />
        <FilterRow
          label="Category"
          options={unique(posts.map((post) => post.category))}
          value={category}
          onChange={setCategory}
        />
        <FilterRow
          label="Tag"
          options={unique(posts.flatMap((post) => post.tags))}
          value={tag}
          onChange={setTag}
        />
        <p role="status" className="mt-4 text-xs text-muted-foreground">
          {shown.length} {shown.length === 1 ? "article" : "articles"}
        </p>
        <ul className="mt-6 grid gap-8 md:grid-cols-2">
          {shown.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </ul>
        <p className="mt-10 text-sm">
          <a href="/blog/rss.xml">RSS feed</a>
        </p>
      </div>
    </Page>
  );
}

function ReadingProgress() {
  const bar = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const done = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      if (bar.current) bar.current.style.transform = `scaleX(${done})`;
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  return <div ref={bar} className="reading-progress" aria-hidden="true" />;
}

// One listener serves every code block in the rendered Markdown.
async function copyCode(event: MouseEvent<HTMLDivElement>) {
  const button = (event.target as HTMLElement).closest<HTMLButtonElement>(
    "button[data-copy]",
  );
  const code = button?.parentElement?.querySelector("code")?.textContent;
  if (!button || !code) return;
  try {
    await navigator.clipboard.writeText(code);
    button.textContent = "Copied";
  } catch {
    button.textContent = "Select and copy";
  }
  window.setTimeout(() => (button.textContent = "Copy"), 2000);
}

function ShareLinks({ post }: { post: BlogMeta }) {
  const [copied, setCopied] = useState(false);
  const url = `${siteUrl}${post.path}/`;
  const encoded = encodeURIComponent(url);
  return (
    <div className="blog-share">
      <span className="text-muted-foreground">Share:</span>
      <a
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${encoded}`}
        target="_blank"
        rel="noopener noreferrer"
      >
        LinkedIn
      </a>
      <a
        href={`https://www.reddit.com/submit?url=${encoded}&title=${encodeURIComponent(post.title)}`}
        target="_blank"
        rel="noopener noreferrer"
      >
        Reddit
      </a>
      <button
        type="button"
        onClick={() =>
          navigator.clipboard.writeText(url).then(() => setCopied(true))
        }
      >
        {copied ? "Link copied" : "Copy link"}
      </button>
    </div>
  );
}

export function BlogArticle({
  post,
  body,
  posts,
}: {
  post: BlogMeta;
  body: BlogBody;
  posts: BlogMeta[];
}) {
  const { contentLang } = useI18n();
  const related = relatedPosts(posts, post);
  const { previous, next } = adjacentPosts(posts, post.slug);
  return (
    <Page>
      <ReadingProgress />
      <article lang={contentLang} className="mx-auto max-w-3xl pb-16 pt-8">
        <nav aria-label="Breadcrumb" className="blog-breadcrumbs">
          <Link to="/">Home</Link>
          <span aria-hidden="true">/</span>
          <Link to="/blog">Blog</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{post.title}</span>
        </nav>
        <h1 className="blog-title">{post.title}</h1>
        <p className="mt-3 text-sm">
          By <Link to="/about">{post.author}</Link>
        </p>
        <Byline post={post} />
        <ShareLinks post={post} />
        <img
          src={webp(post.cover)}
          alt={post.coverAlt}
          width={1200}
          height={630}
          fetchPriority="high"
          className="mt-6 h-auto w-full rounded-lg border border-border"
        />
        {body.toc.length > 1 && (
          <nav aria-label="Table of contents" className="blog-toc">
            <p className="eyebrow">On this page</p>
            <ul>
              {body.toc.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`}>{item.text}</a>
                </li>
              ))}
            </ul>
          </nav>
        )}
        {/* Rendered at build time from this repository's own Markdown, with raw HTML escaped. */}
        <div
          className="blog-prose"
          onClick={copyCode}
          dangerouslySetInnerHTML={{ __html: body.html }}
        />
        <ul className="blog-tags" aria-label="Tags">
          {post.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
        <aside className="blog-author" aria-label="About the author">
          <strong>{profile.name}</strong>
          <p>
            Senior Software Engineer, Forward Deployed Engineer, and Full-Stack
            &amp; Generative AI Engineer in Jaipur, India.{" "}
            <Link to="/about">About me</Link> ·{" "}
            <Link to="/contact">Contact</Link>
          </p>
        </aside>
        <ShareLinks post={post} />
        {related.length > 0 && (
          <section className="mt-10">
            <h2 className="text-xl font-bold">Related articles</h2>
            <ul className="mt-4 space-y-2 text-sm">
              {related.map((item) => (
                <li key={item.slug}>
                  <Link to="/blog/$slug" params={{ slug: item.slug }}>
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
        <nav aria-label="More articles" className="blog-pager">
          {previous ? (
            <Link to="/blog/$slug" params={{ slug: previous.slug }}>
              ← {previous.title}
            </Link>
          ) : (
            <Link to="/blog">← All articles</Link>
          )}
          {next && (
            <Link to="/blog/$slug" params={{ slug: next.slug }}>
              {next.title} →
            </Link>
          )}
        </nav>
      </article>
    </Page>
  );
}
