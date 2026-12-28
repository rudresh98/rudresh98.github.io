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

// Looked up inside head and the component, not once at module scope: a shared module-level value would be
// split into its own tiny chunk that every page then has to fetch.
export const Route = createFileRoute("/hire-remote-developer-new-zealand")({
  head: ({ match }) => {
    const page = getLanding("new-zealand");
    return pageHead(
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
    );
  },
  component: LandingPage,
});
function LandingPage() {
  return (
    <>
      <LandingPageView page={getLanding("new-zealand")} />
      <Collaboration />
    </>
  );
}
