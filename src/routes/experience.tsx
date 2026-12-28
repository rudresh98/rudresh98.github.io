import { createFileRoute } from "@tanstack/react-router";
import { pageHead, pageSeo, breadcrumbJsonLd } from "@/lib/seo";
import { achievements, profile } from "@/lib/portfolio";
import { fdeDefinitionFor } from "@/lib/faq";
import { useI18n } from "@/components/portfolio/i18n";
import { fmt } from "@/lib/i18n";
import {
  Page,
  PageIntro,
  ExperienceContent,
} from "@/components/portfolio/content";
export const Route = createFileRoute("/experience")({
  head: ({ match }) =>
    pageHead(
      pageSeo["/experience"].title,
      pageSeo["/experience"].description,
      "/experience",
      {
        fullTitle: true,
        locale: match.context.locale,
        jsonLd: [
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Experience", path: "/experience" },
          ]),
        ],
      },
    ),
  component: Experience,
});
function Experience() {
  const { t, locale, number } = useI18n();
  return (
    <Page>
      <PageIntro
        eyebrow={t.intros.experience.eyebrow}
        title={t.intros.experience.title}
        description={fmt(t.intros.experience.description, {
          years: profile.experience,
          students: number(achievements.studentsTrained),
          definition: fdeDefinitionFor(locale),
        })}
      />
      <ExperienceContent />
    </Page>
  );
}
