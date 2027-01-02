import portrait from "@/assets/rudresh-oza.webp";
import { createFileRoute } from "@tanstack/react-router";
import {
  pageHead,
  pageSeo,
  profilePageJsonLd,
  breadcrumbJsonLd,
  faqJsonLd,
  seoText,
} from "@/lib/seo";
import { getAboutFaqs } from "@/lib/faq";
import { navText } from "@/lib/navigation";
import { useI18n } from "@/components/portfolio/i18n";
import { FaqSection } from "@/components/portfolio/faq";
import {
  Page,
  PageIntro,
  AboutContent,
  AboutPortrait,
} from "@/components/portfolio/content";
import { Collaboration } from "@/components/portfolio/work";
export const Route = createFileRoute("/about")({
  head: ({ match }) => {
    const locale = match.context.locale;
    return pageHead(
      pageSeo["/about"].title,
      pageSeo["/about"].description,
      "/about",
      {
        fullTitle: true,
        type: "profile",
        locale,
        jsonLd: [
          profilePageJsonLd(
            "/about",
            seoText("/about", locale).title,
            portrait,
            locale,
          ),
          breadcrumbJsonLd(
            [
              { name: navText("/", locale).label, path: "/" },
              { name: navText("/about", locale).label, path: "/about" },
            ],
            locale,
          ),
          faqJsonLd("/about", getAboutFaqs(locale), locale),
        ],
      },
    );
  },
  component: About,
});
function About() {
  const { t, locale } = useI18n();
  const faqs = getAboutFaqs(locale);
  return (
    <>
      <Page>
        <PageIntro
          eyebrow={t.about.eyebrow}
          title={t.about.title}
          description={t.about.description}
          aside={<AboutPortrait />}
        />
        <AboutContent />
        <section className="border-t border-border pb-16 pt-10">
          <p className="eyebrow">{t.about.philosophyEyebrow}</p>
          <h2 className="section-heading">{t.about.philosophyHeading}</h2>
          <div className="mt-8 grid gap-8 md:grid-cols-2">
            {t.about.philosophy.map(({ title, text }) => (
              <div key={title}>
                <h3 className="text-sm font-bold">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">
                  {text}
                </p>
              </div>
            ))}
          </div>
        </section>
        <FaqSection faqs={faqs} />
      </Page>
      <Collaboration />
    </>
  );
}
