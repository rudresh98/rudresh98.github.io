import { createFileRoute } from "@tanstack/react-router";
import { breadcrumbJsonLd, pageHead, pageSeo } from "@/lib/seo";
import { snugbox } from "@/lib/snugbox";
import { SnugboxLegalPageView } from "@/components/portfolio/snugbox-legal";

export const Route = createFileRoute("/snugbox_/privacy")({
  head: ({ match }) =>
    pageHead(
      pageSeo["/snugbox/privacy"].title,
      pageSeo["/snugbox/privacy"].description,
      "/snugbox/privacy",
      {
        fullTitle: true,
        locale: match.context.locale,
        jsonLd: [
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: snugbox.name, path: "/snugbox" },
            { name: "Privacy Policy", path: "/snugbox/privacy" },
          ]),
        ],
      },
    ),
  component: () => <SnugboxLegalPageView id="privacy" />,
});
