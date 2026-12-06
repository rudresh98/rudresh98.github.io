import { createFileRoute } from "@tanstack/react-router";
import {
  pageHead,
  pageSeo,
  breadcrumbJsonLd,
  faqJsonLd,
  landingJsonLd,
} from "@/lib/seo";
import { getLanding } from "@/lib/landing-pages";
import { Collaboration } from "@/components/portfolio/work";
import { LandingPageView } from "@/components/portfolio/landing";

const page = getLanding("new-zealand");
export const Route = createFileRoute("/hire-remote-developer-new-zealand")({
  head: ({ match }) =>
    pageHead(
      pageSeo[page.path].title,
      pageSeo[page.path].description,
      page.path,
      {
        fullTitle: true,
        locale: match.context.locale,
        jsonLd: [
          landingJsonLd(page),
          breadcrumbJsonLd(
            [
              { name: "Home", path: "/" },
              { name: page.title, path: page.path },
            ],
            match.context.locale,
          ),
          faqJsonLd(page.path, page.faqs, match.context.locale),
        ],
      },
    ),
  component: LandingPage,
});
function LandingPage() {
  return (
    <>
      <LandingPageView page={page} />
      <Collaboration />
    </>
  );
}
