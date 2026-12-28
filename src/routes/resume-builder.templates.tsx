import { createFileRoute } from "@tanstack/react-router";
import {
  breadcrumbJsonLd,
  folioTemplatesJsonLd,
  pageHead,
  pageSeo,
} from "@/lib/seo";
import { TEMPLATES } from "@/folio/components/resume/templates/registry";
import { TemplatesPage } from "@/folio/pages/templates";

const seo = pageSeo["/resume-builder/templates"];

export const Route = createFileRoute("/resume-builder/templates")({
  head: ({ match }) =>
    pageHead(seo.title, seo.description, "/resume-builder/templates", {
      fullTitle: true,
      locale: match.context.locale,
      jsonLd: [
        breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Projects", path: "/projects" },
          { name: "Folio", path: "/resume-builder" },
          { name: "Templates", path: "/resume-builder/templates" },
        ]),
        folioTemplatesJsonLd(TEMPLATES),
      ],
    }),
  component: TemplatesPage,
});
