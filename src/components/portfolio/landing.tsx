import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  isRegionPage,
  landingAreas,
  landingClientWork,
  landingCoursePath,
  landingPages,
  landingProjects,
  landingSkills,
  type LandingPage,
} from "@/lib/landing-pages";
import { guidesFor } from "@/lib/guides";
import { locales, localePath, rememberLanguage } from "@/lib/i18n";
import { roles } from "@/lib/roles";
import { profile } from "@/lib/portfolio";
import { landingUpdated, landingUpdatedLabel } from "@/lib/seo";
import { Page, PageIntro } from "./content";
import { FaqSection } from "./faq";
import { Reveal } from "./motion";
import { useI18n } from "./i18n";

// One landing page per place or engagement search. Everything shown is read from the portfolio data modules;
// the copy is English, so translated chrome around it marks the content lang="en".
export function LandingPageView({ page }: { page: LandingPage }) {
  const { t, contentLang } = useI18n();
  const clientWork = landingClientWork(page);
  // A region page leads with its own delivered projects, so the list further down shows only the others.
  const otherProjects = landingProjects(page).filter(
    (project) => !clientWork.some((item) => item.project.id === project.id),
  );
  // The footer lists the place and engagement pages; region pages are reached from the remote-hiring page,
  // and link to it, to each other, and to the freelance page.
  const related = landingPages.filter(
    (other) =>
      other.id !== page.id &&
      (isRegionPage(page)
        ? isRegionPage(other) ||
          other.id === "remote" ||
          other.id === "freelance"
        : page.id === "remote" || !isRegionPage(other)),
  );
  return (
    <Page>
      <div lang={contentLang}>
        <PageIntro
          eyebrow={page.eyebrow}
          title={page.title}
          description={page.intro}
          actions={
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button asChild className="h-12 px-6 shadow-none">
                <Link to="/contact">
                  Contact Rudresh <ArrowUpRight />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                className="h-12 px-6 shadow-none"
              >
                <Link to="/projects">See case studies</Link>
              </Button>
            </div>
          }
        />
        <section className="section" aria-labelledby="landing-answer-heading">
          <Reveal>
            <h2 id="landing-answer-heading" className="section-heading">
              {page.answerHeading}
            </h2>
            <p
              className="section-description"
              data-speakable
              style={{ maxWidth: "62ch" }}
            >
              {page.answer}
            </p>
            <p className="mt-4 text-xs text-muted-foreground">
              Last updated{" "}
              <time dateTime={landingUpdated}>{landingUpdatedLabel}</time>
            </p>
          </Reveal>
        </section>
        {clientWork.length > 0 && (
          <section
            className="section"
            aria-labelledby="landing-client-work-heading"
          >
            <Reveal>
              <h2 id="landing-client-work-heading" className="section-heading">
                {page.clientWork!.heading}
              </h2>
            </Reveal>
            <div className="mt-8 grid gap-10 lg:grid-cols-2">
              {clientWork.map(({ project, for: madeFor }) => (
                <article
                  key={project.id}
                  className="border-t border-border pt-5"
                >
                  <h3 className="text-lg font-bold">
                    <Link
                      to="/projects/$projectId"
                      params={{ projectId: project.id }}
                    >
                      {project.title}
                    </Link>
                  </h3>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {project.client ? `${project.client} · ` : ""}
                    {madeFor}
                  </p>
                  <p className="mt-3 text-sm leading-7 text-muted-foreground">
                    {project.description}
                  </p>
                  <ul className="mt-4 grid list-disc gap-2 pl-5 text-sm leading-7 text-muted-foreground">
                    {project.contributions.slice(0, 4).map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <p className="mt-4 text-sm leading-7">
                    <strong>Outcome:</strong> {project.outcome}
                  </p>
                  <div className="project-tags mt-4">
                    {project.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}
        <section className="section" aria-labelledby="landing-place-heading">
          <Reveal>
            <h2 id="landing-place-heading" className="section-heading">
              {page.placeHeading}
            </h2>
          </Reveal>
          <div className="mt-6 grid max-w-3xl gap-4">
            {page.placeParagraphs.map((paragraph) => (
              <p
                key={paragraph}
                className="text-sm leading-7 text-muted-foreground"
              >
                {paragraph}
              </p>
            ))}
            {page.languages && (
              <p className="text-sm leading-7 text-muted-foreground">
                Read the Forward Deployed Engineer page in{" "}
                {page.languages.map((code, index) => (
                  <span key={code}>
                    {index > 0 && ", "}
                    <a
                      href={localePath("/forward-deployed-engineer", code)}
                      lang={locales[code].hreflang}
                      hrefLang={locales[code].hreflang}
                      onClick={() => rememberLanguage(code)}
                    >
                      {locales[code].native}
                    </a>
                  </span>
                ))}
                , translated with AI assistance.
              </p>
            )}
          </div>
        </section>
        {page.timeZones && (
          <section className="section" aria-labelledby="landing-zones-heading">
            <Reveal>
              <h2 id="landing-zones-heading" className="section-heading">
                India Standard Time against your working day
              </h2>
            </Reveal>
            {/* Focusable so keyboard users can scroll the table sideways on a narrow screen. */}
            <div
              className="mt-8 overflow-x-auto"
              role="region"
              aria-labelledby="landing-zones-heading"
              tabIndex={0}
            >
              <table className="w-full min-w-[40rem] border-collapse text-left text-sm">
                <caption className="sr-only">
                  Where India Standard Time sits against each market&apos;s time
                  zone, and whether client work has been delivered there
                </caption>
                <thead>
                  <tr className="border-b border-border">
                    <th scope="col" className="py-3 pr-4 font-bold">
                      Market
                    </th>
                    <th scope="col" className="py-3 pr-4 font-bold">
                      Time zone
                    </th>
                    <th scope="col" className="py-3 pr-4 font-bold">
                      India is
                    </th>
                    <th scope="col" className="py-3 pr-4 font-bold">
                      In daylight saving time
                    </th>
                    <th scope="col" className="py-3 font-bold">
                      Client work
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {page.timeZones.flatMap((row) =>
                    row.zones.map((zone, index) => (
                      <tr
                        key={`${row.id}-${zone.name}`}
                        id={index === 0 ? row.id : undefined}
                        className="scroll-mt-24 border-b border-border align-top"
                      >
                        {index === 0 && (
                          <th
                            scope="row"
                            rowSpan={row.zones.length}
                            className="py-3 pr-4 font-bold"
                          >
                            {row.path ? (
                              <Link to={row.path}>{row.market}</Link>
                            ) : (
                              row.market
                            )}
                          </th>
                        )}
                        <td className="py-3 pr-4 text-muted-foreground">
                          {zone.name}
                        </td>
                        <td className="py-3 pr-4">{zone.standard}</td>
                        <td className="py-3 pr-4 text-muted-foreground">
                          {zone.daylight ?? "No daylight saving time"}
                        </td>
                        {index === 0 && (
                          <td
                            rowSpan={row.zones.length}
                            className="py-3 text-muted-foreground"
                          >
                            {row.clientWork}
                          </td>
                        )}
                      </tr>
                    )),
                  )}
                </tbody>
              </table>
            </div>
          </section>
        )}
        <section className="section" aria-labelledby="landing-work-heading">
          <Reveal>
            <h2 id="landing-work-heading" className="section-heading">
              {clientWork.length > 0
                ? "More work to look at"
                : "Work to look at"}
            </h2>
          </Reveal>
          <ul className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {otherProjects.map((project) => (
              <li key={project.id} className="border-t border-border pt-5">
                <h3 className="text-base font-bold">
                  <Link
                    to="/projects/$projectId"
                    params={{ projectId: project.id }}
                  >
                    {project.title}
                  </Link>
                </h3>
                {project.client && (
                  <p className="mt-1 text-xs text-muted-foreground">
                    {project.client}
                  </p>
                )}
                <p className="mt-3 text-sm leading-7 text-muted-foreground">
                  {project.description}
                </p>
              </li>
            ))}
          </ul>
        </section>
        <section className="section" aria-labelledby="landing-stack-heading">
          <Reveal>
            <h2 id="landing-stack-heading" className="section-heading">
              Technologies and areas
            </h2>
          </Reveal>
          {page.skillIds && (
            <dl className="mt-8 grid gap-6 md:grid-cols-3">
              {landingSkills(page).map((skill) => (
                <div key={skill.id} className="border-t border-border pt-4">
                  <dt className="text-base font-bold">{skill.name}</dt>
                  <dd className="mt-2 text-sm leading-7 text-muted-foreground">
                    {skill.usage}
                  </dd>
                </div>
              ))}
            </dl>
          )}
          <div className="mt-8 grid gap-8 md:grid-cols-3">
            {landingAreas(page).map((area) => (
              <div key={area.id}>
                <h3 className="text-base font-bold">{area.title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">
                  {area.description}
                </p>
                <div className="project-tags mt-4">
                  {area.skillNames.map((name) => (
                    <span key={name}>{name}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
        <section className="section" aria-labelledby="landing-contact-heading">
          <Reveal>
            <h2 id="landing-contact-heading" className="section-heading">
              Contact details
            </h2>
          </Reveal>
          <dl className="mt-8 grid max-w-3xl gap-4 text-sm sm:grid-cols-2">
            <div className="border-t border-border pt-4">
              <dt className="font-bold">Email</dt>
              <dd className="mt-1">
                <a href={`mailto:${profile.email}`}>
                  <Mail aria-hidden="true" className="mr-1 inline size-4" />
                  {profile.email}
                </a>
              </dd>
            </div>
            <div className="border-t border-border pt-4">
              <dt className="font-bold">Location</dt>
              <dd className="mt-1 text-muted-foreground">
                {profile.location} · {profile.timezone}
              </dd>
            </div>
            <div className="border-t border-border pt-4">
              <dt className="font-bold">LinkedIn</dt>
              <dd className="mt-1">
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  linkedin.com/in/rudreshoza
                  <span className="sr-only"> {t.chrome.opensInNewTab}</span>
                </a>
              </dd>
            </div>
            <div className="border-t border-border pt-4">
              <dt className="font-bold">Contact form</dt>
              <dd className="mt-1">
                <Link to="/contact">Open the contact page</Link>
              </dd>
            </div>
          </dl>
          <p className="mt-6 text-sm text-muted-foreground">
            Also teaching:{" "}
            <Link to={landingCoursePath}>Full-stack developer course</Link>
          </p>
        </section>
        <FaqSection
          faqs={page.faqs}
          eyebrow="FAQ"
          title={`Questions about ${page.title.toLowerCase()}`}
        />
        <nav
          aria-label="More ways to hire"
          className="flex flex-wrap gap-x-6 gap-y-2 border-t border-border pb-16 pt-6 text-sm"
        >
          <span className="text-muted-foreground">Also:</span>
          {related.map((other) => (
            <Link key={other.id} to={other.path}>
              {other.label}
            </Link>
          ))}
          {/* The hire page for this page's occupation, so each place page points at the one page for the role. */}
          {roles
            .filter((role) => role.title === page.occupation)
            .map((role) => (
              <Link key={role.id} to={role.path}>
                {role.title} for hire (worldwide)
              </Link>
            ))}
          {guidesFor(page.path).map((guide) => (
            <Link
              key={guide.slug}
              to="/guides/$slug"
              params={{ slug: guide.slug }}
            >
              {guide.title} (guide)
            </Link>
          ))}
        </nav>
      </div>
    </Page>
  );
}
