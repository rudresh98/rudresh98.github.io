import { createFileRoute } from "@tanstack/react-router";
import { breadcrumbJsonLd, pageHead, pageSeo, faqJsonLd } from "@/lib/seo";
import { snugbox } from "@/lib/snugbox";
import { getSnugboxLegalPage } from "@/lib/snugbox-legal";
import { SnugboxLegalPageView } from "@/components/portfolio/snugbox-legal";

export const Route = createFileRoute("/snugbox_/support")({
  head: ({ match }) =>
    pageHead(
      pageSeo["/snugbox/support"].title,
      pageSeo["/snugbox/support"].description,
      "/snugbox/support",
      {
        fullTitle: true,
        locale: match.context.locale,
        jsonLd: [
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: snugbox.name, path: "/snugbox" },
            { name: "Support", path: "/snugbox/support" },
          ]),
          faqJsonLd(
            "/snugbox/support",
            getSnugboxLegalPage("support").faqs ?? [],
          ),
        ],
      },
    ),
  component: () => <SnugboxLegalPageView id="support" />,
});
