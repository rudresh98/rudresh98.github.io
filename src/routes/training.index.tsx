import { createFileRoute } from "@tanstack/react-router";
import {
  pageHead,
  pageSeo,
  breadcrumbJsonLd,
  courseListJsonLd,
  faqJsonLd,
} from "@/lib/seo";
import { getTrainingFaqs } from "@/lib/faq";
import { useI18n } from "@/components/portfolio/i18n";
import { fmt } from "@/lib/i18n";
import { FaqSection } from "@/components/portfolio/faq";
import { Page, PageIntro } from "@/components/portfolio/content";
import {
  CourseCards,
  CourseComparison,
  TrainingCta,
  TrainingFormats,
  TrainingStats,
} from "@/components/portfolio/training";
import { achievements } from "@/lib/portfolio";

export const Route = createFileRoute("/training/")({
  head: ({ match }) =>
    pageHead(
      pageSeo["/training"].title,
      pageSeo["/training"].description,
      "/training",
      {
        fullTitle: true,
        locale: match.context.locale,
        jsonLd: [
          courseListJsonLd(),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Training", path: "/training" },
          ]),
          faqJsonLd("/training", getTrainingFaqs(match.context.locale)),
        ],
      },
    ),
  component: Training,
});
function Training() {
  const { t, locale, number } = useI18n();
  return (
    <>
      <Page>
        <PageIntro
          eyebrow={t.intros.training.eyebrow}
          title={t.intros.training.title}
          description={fmt(t.intros.training.description, {
            students: number(achievements.studentsTrained),
            trainingYears: achievements.trainingYears,
          })}
        />
        <TrainingStats />
        <CourseCards />
        <CourseComparison />
        <TrainingFormats />
        <FaqSection faqs={getTrainingFaqs(locale)} />
      </Page>
      <TrainingCta />
    </>
  );
}
