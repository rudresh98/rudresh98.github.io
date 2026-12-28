import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { guides, type Guide } from "@/lib/guides";
import { Page, PageIntro } from "./content";
import { FaqSection } from "./faq";
import { Reveal } from "./motion";
import { useI18n } from "./i18n";

const dateLabel = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

// Guides are English-only: translated chrome surrounds content marked lang="en".
export function GuideIndex() {
  const { contentLang } = useI18n();
  return (
    <Page>
      <div lang={contentLang}>
        <PageIntro
          eyebrow="Guides"
          title="Guides on hiring, FDE and mobile apps"
          description="Practical write-ups drawn from real client work: what a Forward Deployed Engineer does, how to hire a freelance full-stack developer, and building iOS and Android apps with React Native."
        />
        <ul className="grid gap-8 pb-16 md:grid-cols-3">
          {guides.map((guide) => (
            <li key={guide.slug} className="border-t border-border pt-5">
              <p className="eyebrow">{guide.eyebrow}</p>
              <h2 className="mt-2 text-lg font-bold">
                <Link to="/guides/$slug" params={{ slug: guide.slug }}>
                  {guide.title}
                </Link>
              </h2>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                {guide.description}
              </p>
              <p className="mt-4 text-xs text-muted-foreground">
                Updated{" "}
                <time dateTime={guide.updated}>{dateLabel(guide.updated)}</time>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </Page>
  );
}

export function GuideArticle({ guide }: { guide: Guide }) {
  const { contentLang } = useI18n();
  return (
    <Page>
      <div lang={contentLang}>
        <PageIntro
          eyebrow={guide.eyebrow}
          title={guide.title}
          description={`By Rudresh Oza · Published ${dateLabel(guide.published)} · Updated ${dateLabel(guide.updated)}`}
        />
        <article className="max-w-3xl pb-10">
          <Reveal>
            <h2 className="section-heading">{guide.answerHeading}</h2>
            <p className="section-description" data-speakable>
              {guide.answer}
            </p>
          </Reveal>
          {guide.sections.map((section) => (
            <section key={section.heading} className="mt-10">
              <h2 className="text-xl font-bold">{section.heading}</h2>
              {section.paragraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="mt-4 text-sm leading-7 text-muted-foreground"
                >
                  {paragraph}
                </p>
              ))}
              {section.bullets && (
                <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-7 text-muted-foreground">
                  {section.bullets.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </article>
        <FaqSection faqs={guide.faqs} eyebrow="FAQ" title="Quick answers" />
        <nav
          aria-label="Related pages"
          className="flex flex-wrap gap-x-6 gap-y-2 border-t border-border pb-16 pt-6 text-sm"
        >
          <span className="text-muted-foreground">Related:</span>
          {guide.related.map((link) => (
            <Link key={link.path} to={link.path}>
              {link.label}{" "}
              <ArrowRight aria-hidden="true" className="inline size-3" />
            </Link>
          ))}
          <Link to="/guides">All guides</Link>
        </nav>
      </div>
    </Page>
  );
}
