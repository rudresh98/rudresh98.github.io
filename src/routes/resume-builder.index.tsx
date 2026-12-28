import { createFileRoute } from "@tanstack/react-router";
import {
  breadcrumbJsonLd,
  faqJsonLd,
  folioHowToJsonLd,
  folioWebAppJsonLd,
  pageHead,
  pageSeo,
} from "@/lib/seo";
import { FOLIO_FAQ } from "@/folio/lib/seo-data";
import { LandingPage } from "@/folio/pages/landing";

const seo = pageSeo["/resume-builder"];

export const Route = createFileRoute("/resume-builder/")({
  head: ({ match }) =>
    pageHead(seo.title, seo.description, "/resume-builder", {
      fullTitle: true,
      locale: match.context.locale,
      jsonLd: [
        breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Projects", path: "/projects" },
          { name: "Folio", path: "/resume-builder" },
        ]),
        folioWebAppJsonLd(),
        folioHowToJsonLd(),
        faqJsonLd("/resume-builder", FOLIO_FAQ),
      ],
    }),
  component: LandingPage,
});
