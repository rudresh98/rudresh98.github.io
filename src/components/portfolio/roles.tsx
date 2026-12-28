import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  countryName,
  deliveryRegions,
  regionName,
  roleAreas,
  roleCertifications,
  roleCourse,
  roleFaqs,
  roleProjects,
  roleText,
  roles,
  type Role,
} from "@/lib/roles";
import { fmt } from "@/lib/i18n";
import { landingPages } from "@/lib/landing-pages";
import { guidesFor } from "@/lib/guides";
import { Page, PageIntro } from "./content";
import { FaqSection } from "./faq";
import { Reveal } from "./motion";
import { RichText, useI18n } from "./i18n";

// One landing page per hiring search. Everything shown is read from the portfolio data modules.
export function RoleLanding({ role }: { role: Role }) {
  const course = roleCourse(role);
  const { t, locale, contentLang } = useI18n();
  const text = roleText(role, locale);
  return (
    <Page>
      <PageIntro
        eyebrow={text.eyebrow}
        title={text.title}
        description={text.intro}
        actions={
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button asChild className="h-12 px-6 shadow-none">
              <Link to="/contact">
                {t.roles.contact} <ArrowUpRight />
              </Link>
            </Button>
            <Button asChild variant="outline" className="h-12 px-6 shadow-none">
              <Link to="/projects">{t.roles.seeCaseStudies}</Link>
            </Button>
          </div>
        }
      />
      <section className="section" aria-labelledby="role-work-heading">
        <Reveal>
          <p className="eyebrow">{t.roles.proofEyebrow}</p>
          <h2 id="role-work-heading" className="section-heading">
            {t.roles.workHeading}
          </h2>
        </Reveal>
        <ul className="mt-8 grid gap-6 md:grid-cols-3">
          {roleProjects(role).map((project) => (
            <li
              key={project.id}
              className="border-t border-border pt-5"
              lang={contentLang}
            >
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
              <div className="project-tags mt-4">
                {project.tags.slice(0, 5).map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </li>
          ))}
        </ul>
      </section>
      <section className="section" aria-labelledby="role-stack-heading">
        <Reveal>
          <p className="eyebrow">{t.roles.stackEyebrow}</p>
          <h2 id="role-stack-heading" className="section-heading">
            {t.roles.stackHeading}
          </h2>
        </Reveal>
        <div className="mt-8 grid gap-8 md:grid-cols-3">
          {roleAreas(role).map((area) => (
            <div key={area.id} lang={contentLang}>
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
      <section className="section" aria-labelledby="role-regions-heading">
        <Reveal>
          <p className="eyebrow">{t.roles.whereEyebrow}</p>
          <h2 id="role-regions-heading" className="section-heading">
            {t.roles.whereHeading}
          </h2>
          <p className="section-description">{t.roles.whereDescription}</p>
        </Reveal>
        <dl className="mt-8 grid gap-6 sm:grid-cols-2 md:grid-cols-3">
          {deliveryRegions.map((entry) => (
            <div key={entry.region} className="border-t border-border pt-4">
              <dt className="text-sm font-bold">
                {regionName(entry.region, locale)}
              </dt>
              {entry.places.join(", ") !== entry.region && (
                <dd className="mt-1 text-sm text-muted-foreground">
                  {entry.places
                    .map((place) => countryName(place, locale))
                    .join(", ")}
                </dd>
              )}
            </div>
          ))}
        </dl>
      </section>
      <section className="section" aria-labelledby="role-proof-heading">
        <Reveal>
          <p className="eyebrow">{t.roles.credentialsEyebrow}</p>
          <h2 id="role-proof-heading" className="section-heading">
            {t.roles.credentialsHeading}
          </h2>
        </Reveal>
        <ul className="mt-8 grid gap-4 md:grid-cols-2">
          {roleCertifications(role).map((cert) => (
            <li
              key={cert.id}
              className="border-t border-border pt-4 text-sm"
              lang={contentLang}
            >
              <p className="font-bold">{cert.name}</p>
              <p className="mt-1 text-muted-foreground">
                {cert.issuer}
                {cert.verifyUrl && (
                  <>
                    {" · "}
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {t.roles.verify}
                    </a>
                  </>
                )}
              </p>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-sm text-muted-foreground">
          <RichText
            template={t.roles.alsoTeach}
            parts={{
              course: (
                <Link
                  to="/training/$courseId"
                  params={{ courseId: role.courseId }}
                  lang={contentLang}
                >
                  {course.title}
                </Link>
              ),
            }}
          />
        </p>
      </section>
      <FaqSection
        faqs={roleFaqs(role, locale)}
        eyebrow={t.roles.faqEyebrow}
        title={fmt(t.roles.faqTitle, { role: text.title })}
      />
      <nav
        aria-label={t.chrome.otherRoles}
        className="flex flex-wrap gap-x-6 gap-y-2 border-t border-border pb-16 pt-6 text-sm"
      >
        <span className="text-muted-foreground">{t.chrome.also}</span>
        {roles
          .filter((other) => other.id !== role.id)
          .map((other) => (
            <Link key={other.id} to={other.path}>
              {roleText(other, locale).title}
            </Link>
          ))}
        {/* The guides written for this role's search, in English. */}
        {guidesFor(role.path).map((guide) => (
          <Link
            key={guide.slug}
            to="/guides/$slug"
            params={{ slug: guide.slug }}
            lang={contentLang}
          >
            {guide.title} (guide)
          </Link>
        ))}
        {/* Every role links the Jaipur and remote-hiring pages; the full-stack role also the place pages. */}
        {landingPages
          .filter(
            (page) =>
              page.id === "jaipur" ||
              page.id === "remote" ||
              (role.id === "full-stack-developer" &&
                page.occupation === "Full-Stack Developer"),
          )
          .map((page) => (
            <Link key={page.id} to={page.path} lang={contentLang}>
              {page.label}
            </Link>
          ))}
      </nav>
    </Page>
  );
}
