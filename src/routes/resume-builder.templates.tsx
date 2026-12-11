import { createFileRoute } from "@tanstack/react-router";
import { pageHead, pageSeo } from "@/lib/seo";
import { TemplatesPage } from "@/folio/pages/templates";

const seo = pageSeo["/resume-builder/templates"];

export const Route = createFileRoute("/resume-builder/templates")({
  head: () =>
    pageHead(seo.title, seo.description, "/resume-builder/templates", {
      fullTitle: true,
    }),
  component: TemplatesPage,
});
