import { createFileRoute } from "@tanstack/react-router";
import {
  breadcrumbJsonLd,
  guideListJsonLd,
  pageHead,
  pageSeo,
} from "@/lib/seo";
import { GuideIndex } from "@/components/portfolio/guides";
import { Collaboration } from "@/components/portfolio/work";

export const Route = createFileRoute("/guides/")({
  head: ({ match }) =>
    pageHead(
      pageSeo["/guides"].title,
      pageSeo["/guides"].description,
      "/guides",
      {
        fullTitle: true,
        locale: match.context.locale,
        jsonLd: [
          guideListJsonLd(),
          breadcrumbJsonLd(
            [
              { name: "Home", path: "/" },
              { name: "Guides", path: "/guides" },
            ],
            match.context.locale,
          ),
        ],
      },
    ),
  component: () => (
    <>
      <GuideIndex />
      <Collaboration />
    </>
  ),
});
