import { createFileRoute } from "@tanstack/react-router";
import {
  breadcrumbJsonLd,
  folioEditorJsonLd,
  pageHead,
  pageSeo,
} from "@/lib/seo";
import { Editor } from "@/folio/components/editor/editor";

const seo = pageSeo["/resume-builder/editor"];

export const Route = createFileRoute("/resume-builder/editor")({
  head: () =>
    pageHead(seo.title, seo.description, "/resume-builder/editor", {
      fullTitle: true,
      jsonLd: [
        breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Projects", path: "/projects" },
          { name: "Folio", path: "/resume-builder" },
          { name: "Editor", path: "/resume-builder/editor" },
        ]),
        folioEditorJsonLd(),
      ],
    }),
  component: Editor,
});
