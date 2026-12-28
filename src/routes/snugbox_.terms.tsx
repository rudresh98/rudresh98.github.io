import { createFileRoute } from "@tanstack/react-router";
import { breadcrumbJsonLd, pageHead, pageSeo } from "@/lib/seo";
import { snugbox } from "@/lib/snugbox";
import { SnugboxLegalPageView } from "@/components/portfolio/snugbox-legal";

export const Route = createFileRoute("/snugbox_/terms")({
  head: ({ match }) =>
    pageHead(
      pageSeo["/snugbox/terms"].title,
      pageSeo["/snugbox/terms"].description,
      "/snugbox/terms",
      {
        fullTitle: true,
        locale: match.context.locale,
        jsonLd: [
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: snugbox.name, path: "/snugbox" },
            { name: "Terms of Use", path: "/snugbox/terms" },
          ]),
        ],
      },
    ),
  component: () => <SnugboxLegalPageView id="terms" />,
});
