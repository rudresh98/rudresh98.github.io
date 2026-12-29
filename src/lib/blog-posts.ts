// Every Markdown file in src/content/blog is discovered here; adding a post needs no code change.
import { publishedPosts, type BlogBody, type BlogMeta } from "./blog";

const metas = import.meta.glob<BlogMeta>("../content/blog/*.md", {
  eager: true,
  query: "?meta",
  import: "default",
});
// Each article body is its own chunk, so the listing doesn't download every post.
const bodies = import.meta.glob<BlogBody>("../content/blog/*.md", {
  query: "?body",
  import: "default",
});

export const posts = publishedPosts(Object.values(metas));

export async function getPost(slug: string) {
  const meta = posts.find((post) => post.slug === slug);
  const load = bodies[`../content/blog/${slug}.md`];
  return meta && load ? { meta, body: await load() } : undefined;
}
