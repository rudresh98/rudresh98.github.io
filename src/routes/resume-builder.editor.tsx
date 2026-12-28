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
  head: ({ match }) =>
    pageHead(seo.title, seo.description, "/resume-builder/editor", {
      fullTitle: true,
      // The app's working screen: nothing of its own to rank. Search lands on /resume-builder.
      noindex: true,
      locale: match.context.locale,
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
