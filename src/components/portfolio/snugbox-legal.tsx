import { Link } from "@tanstack/react-router";
import { Mail } from "lucide-react";
import {
  getSnugboxLegalPage,
  snugboxLegalContact,
  snugboxLegalPages,
  snugboxLegalUpdated,
  supportMailto,
  type SnugboxLegalId,
} from "@/lib/snugbox-legal";
import { Button } from "@/components/ui/button";
import { Page, PageIntro } from "./content";
import { FaqSection } from "./faq";
import { Reveal } from "./motion";
import { useI18n } from "./i18n";

const updatedLabel = new Date(
  `${snugboxLegalUpdated}T00:00:00Z`,
).toLocaleDateString("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

// The three Snugbox pages link to each other and back to the app page.
export function SnugboxLegalLinks({ current }: { current?: SnugboxLegalId }) {
  return (
    <nav
      aria-label="Snugbox policies and support"
      className="flex flex-wrap gap-x-6 gap-y-2 text-sm"
    >
      <Link to="/snugbox">About Snugbox</Link>
      {snugboxLegalPages.map((page) =>
        page.id === current ? (
          <span key={page.id} aria-current="page" className="font-semibold">
            {page.label.replace("Snugbox ", "")}
          </span>
        ) : (
          <Link key={page.id} to={page.path}>
            {page.label.replace("Snugbox ", "")}
          </Link>
        ),
      )}
    </nav>
  );
}

// Policy copy is English-only: translated chrome surrounds content marked lang="en".
export function SnugboxLegalPageView({ id }: { id: SnugboxLegalId }) {
  const { contentLang } = useI18n();
  const page = getSnugboxLegalPage(id);
  return (
    <Page>
      <div lang={contentLang}>
        <PageIntro
          eyebrow={page.eyebrow}
          title={page.title}
          description={`Last updated ${updatedLabel}`}
          actions={
            id === "support" ? (
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <Button asChild>
                  <a href={supportMailto()}>
                    <Mail aria-hidden="true" />
                    Email Snugbox support
                  </a>
                </Button>
                <p className="text-sm text-muted-foreground">
                  Opens a draft in your mail app to {snugboxLegalContact.email}.
                  Nothing is sent until you send it.
                </p>
              </div>
            ) : undefined
          }
        />
        <article className="max-w-3xl pb-10">
          <Reveal>
            <p className="section-description" data-speakable>
              {page.summary}
            </p>
          </Reveal>
          {page.sections.map((section) => (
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
        {page.faqs && (
          <FaqSection
            faqs={page.faqs}
            eyebrow="Help"
            title="Common questions"
          />
        )}
        <div className="border-t border-border pb-16 pt-6">
          <SnugboxLegalLinks current={id} />
        </div>
      </div>
    </Page>
  );
}
