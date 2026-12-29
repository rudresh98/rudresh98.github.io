import { createFileRoute } from "@tanstack/react-router";
import { blogListJsonLd, breadcrumbJsonLd, pageHead, pageSeo } from "@/lib/seo";
import { posts } from "@/lib/blog-posts";
import { BlogIndex } from "@/components/portfolio/blog";

export const Route = createFileRoute("/blog/")({
  head: ({ match }) =>
    pageHead(pageSeo["/blog"].title, pageSeo["/blog"].description, "/blog", {
      fullTitle: true,
      locale: match.context.locale,
      alternateFormats: [
        { href: "/blog/rss.xml", type: "application/rss+xml" },
      ],
      jsonLd: [
        blogListJsonLd(posts),
        breadcrumbJsonLd(
          [
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog" },
          ],
          match.context.locale,
        ),
      ],
    }),
  component: () => <BlogIndex posts={posts} />,
});
