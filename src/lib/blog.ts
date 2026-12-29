// Types and pure helpers for the blog. Posts are Markdown files in src/content/blog; scripts/blog.ts validates
// and renders them at build time, so no Markdown parser or highlighter ships to the browser.
export type BlogMeta = {
  slug: string;
  path: `/blog/${string}`;
  title: string;
  seoTitle: string;
  description: string;
  author: string;
  published: string;
  updated: string;
  category: string;
  tags: string[];
  primaryKeyword: string;
  secondaryKeywords: string[];
  cover: string;
  coverAlt: string;
  readingMinutes: number;
  draft: boolean;
  references: { title: string; url: string }[];
};

export type BlogBody = {
  html: string;
  toc: { id: string; text: string }[];
};

// Newest first; drafts are never listed.
export const publishedPosts = (posts: BlogMeta[]) =>
  posts
    .filter((post) => !post.draft)
    .sort(
      (a, b) =>
        b.published.localeCompare(a.published) || a.slug.localeCompare(b.slug),
    );

export function filterPosts(
  posts: BlogMeta[],
  { query = "", category = "", tag = "" },
) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  return posts.filter((post) => {
    const text = [
      post.title,
      post.description,
      post.category,
      post.primaryKeyword,
      ...post.secondaryKeywords,
      ...post.tags,
    ]
      .join(" ")
      .toLowerCase();
    return (
      (!category || post.category === category) &&
      (!tag || post.tags.includes(tag)) &&
      words.every((word) => text.includes(word))
    );
  });
}

// Posts sharing a category or tags, best match first.
export function relatedPosts(posts: BlogMeta[], post: BlogMeta, limit = 3) {
  return posts
    .filter((other) => other.slug !== post.slug)
    .map((other) => ({
      other,
      score:
        other.tags.filter((tag) => post.tags.includes(tag)).length +
        (other.category === post.category ? 1 : 0),
    }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ other }) => other);
}

// `posts` is newest first, so the previous (older) post is the next item in the list.
export function adjacentPosts(posts: BlogMeta[], slug: string) {
  const index = posts.findIndex((post) => post.slug === slug);
  return {
    previous: index < 0 ? undefined : posts[index + 1],
    next: index > 0 ? posts[index - 1] : undefined,
  };
}

export const dateLabel = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
