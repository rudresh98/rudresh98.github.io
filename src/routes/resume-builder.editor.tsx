import { createFileRoute } from "@tanstack/react-router";
import { pageHead, pageSeo } from "@/lib/seo";
import { Editor } from "@/folio/components/editor/editor";

const seo = pageSeo["/resume-builder/editor"];

export const Route = createFileRoute("/resume-builder/editor")({
  head: () =>
    pageHead(seo.title, seo.description, "/resume-builder/editor", {
      fullTitle: true,
    }),
  component: Editor,
});
