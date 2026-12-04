import { createFileRoute, notFound } from "@tanstack/react-router";
import {
  breadcrumbJsonLd,
  faqJsonLd,
  guideJsonLd,
  guideMarkdownPath,
  guideSeo,
  pageHead,
} from "@/lib/seo";
import { getGuide } from "@/lib/guides";
import { GuideArticle } from "@/components/portfolio/guides";
import { Collaboration } from "@/components/portfolio/work";

export const Route = createFileRoute("/guides/$slug")({
  loader: ({ params }) => {
    const guide = getGuide(params.slug);
    if (!guide) throw notFound();
    return guide;
  },
  head: ({ loaderData, match }) =>
    loaderData
      ? pageHead(
          guideSeo(loaderData).title,
          guideSeo(loaderData).description,
          loaderData.path,
          {
            fullTitle: true,
            type: "article",
            locale: match.context.locale,
            alternateFormats: [
              {
                href: guideMarkdownPath(loaderData),
                type: "text/markdown",
              },
            ],
            jsonLd: [
              guideJsonLd(loaderData),
              breadcrumbJsonLd(
                [
                  { name: "Home", path: "/" },
                  { name: "Guides", path: "/guides" },
                  { name: loaderData.title, path: loaderData.path },
                ],
                match.context.locale,
              ),
              faqJsonLd(loaderData.path, loaderData.faqs, match.context.locale),
            ],
          },
        )
      : {},
  component: GuidePage,
});
function GuidePage() {
  const guide = Route.useLoaderData();
  return (
    <>
      <GuideArticle guide={guide} />
      <Collaboration />
    </>
  );
}
