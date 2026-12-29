import { createFileRoute, notFound } from "@tanstack/react-router";
import { blogPostJsonLd, breadcrumbJsonLd, pageHead } from "@/lib/seo";
import { getPost, posts } from "@/lib/blog-posts";
import { BlogArticle } from "@/components/portfolio/blog";

export const Route = createFileRoute("/blog/$slug")({
  loader: async ({ params }) => {
    const post = await getPost(params.slug);
    if (!post) throw notFound();
    return post;
  },
  head: ({ loaderData, match }) => {
    if (!loaderData) return {};
    const { meta } = loaderData;
    const head = pageHead(meta.seoTitle, meta.description, meta.path, {
      fullTitle: true,
      type: "article",
      locale: match.context.locale,
      image: { path: meta.cover, width: 1200, height: 630, alt: meta.coverAlt },
      alternateFormats: [
        { href: "/blog/rss.xml", type: "application/rss+xml" },
      ],
      jsonLd: [
        blogPostJsonLd(meta),
        breadcrumbJsonLd(
          [
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog" },
            { name: meta.title, path: meta.path },
          ],
          match.context.locale,
        ),
      ],
    });
    return {
      ...head,
      meta: [
        ...head.meta,
        { property: "article:published_time", content: meta.published },
        { property: "article:modified_time", content: meta.updated },
      ],
    };
  },
  component: ArticlePage,
});

function ArticlePage() {
  const { meta, body } = Route.useLoaderData();
  return <BlogArticle post={meta} body={body} posts={posts} />;
}
