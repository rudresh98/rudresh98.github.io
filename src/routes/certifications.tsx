import { createFileRoute } from "@tanstack/react-router";
import {
  pageHead,
  pageSeo,
  breadcrumbJsonLd,
  certificationListJsonLd,
} from "@/lib/seo";
import { useI18n } from "@/components/portfolio/i18n";
import { Page, PageIntro } from "@/components/portfolio/content";
import { CertificationGrid } from "@/components/portfolio/certifications";
import { Collaboration } from "@/components/portfolio/work";

export const Route = createFileRoute("/certifications")({
  head: ({ match }) =>
    pageHead(
      pageSeo["/certifications"].title,
      pageSeo["/certifications"].description,
      "/certifications",
      {
        fullTitle: true,
        locale: match.context.locale,
        jsonLd: [
          certificationListJsonLd(),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Certifications", path: "/certifications" },
          ]),
        ],
      },
    ),
  component: Certifications,
});
function Certifications() {
  const { t } = useI18n();
  return (
    <>
      <Page>
        <PageIntro
          eyebrow={t.intros.certifications.eyebrow}
          title={t.intros.certifications.title}
          description={t.intros.certifications.description}
        />
        <CertificationGrid />
      </Page>
      <Collaboration />
    </>
  );
}
