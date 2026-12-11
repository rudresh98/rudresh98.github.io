import { createFileRoute } from "@tanstack/react-router";
import { breadcrumbJsonLd, pageHead, pageSeo } from "@/lib/seo";
import { LandingPage } from "@/folio/pages/landing";

const seo = pageSeo["/resume-builder"];

export const Route = createFileRoute("/resume-builder/")({
  head: () =>
    pageHead(seo.title, seo.description, "/resume-builder", {
      fullTitle: true,
      jsonLd: [
        breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Projects", path: "/projects" },
          { name: "Folio", path: "/resume-builder" },
        ]),
      ],
    }),
  component: LandingPage,
});
