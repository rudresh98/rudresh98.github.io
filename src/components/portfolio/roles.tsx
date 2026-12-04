import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  deliveryRegions,
  roleAreas,
  roleCertifications,
  roleCourse,
  roleFaqs,
  roleProjects,
  roles,
  type Role,
} from "@/lib/roles";
import { Page, PageIntro } from "./content";
import { FaqSection } from "./faq";
import { Reveal } from "./motion";

// One landing page per hiring search. Everything shown is read from the portfolio data modules.
export function RoleLanding({ role }: { role: Role }) {
  const course = roleCourse(role);
  return (
    <Page>
      <PageIntro
        eyebrow={role.eyebrow}
        title={role.title}
        description={role.intro}
        actions={
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button asChild className="h-12 px-6 shadow-none">
              <Link to="/contact">
                Contact me <ArrowUpRight />
              </Link>
            </Button>
            <Button asChild variant="outline" className="h-12 px-6 shadow-none">
              <Link to="/projects">See the case studies</Link>
            </Button>
          </div>
        }
      />
      <section className="section" aria-labelledby="role-work-heading">
        <Reveal>
          <p className="eyebrow">Proof</p>
          <h2 id="role-work-heading" className="section-heading">
            Work that shows it
          </h2>
        </Reveal>
        <ul className="mt-8 grid gap-6 md:grid-cols-3">
          {roleProjects(role).map((project) => (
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
          <p className="eyebrow">Stack</p>
          <h2 id="role-stack-heading" className="section-heading">
            What I build with
          </h2>
        </Reveal>
        <div className="mt-8 grid gap-8 md:grid-cols-3">
          {roleAreas(role).map((area) => (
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
      <section className="section" aria-labelledby="role-regions-heading">
        <Reveal>
          <p className="eyebrow">Where</p>
          <h2 id="role-regions-heading" className="section-heading">
            Working with teams in the US, UK, Europe and China
          </h2>
          <p className="section-description">
            Client work has been delivered across these regions, and I work
            remotely from Jaipur, India on IST (UTC+5:30).
          </p>
        </Reveal>
        <dl className="mt-8 grid gap-6 sm:grid-cols-2 md:grid-cols-3">
          {deliveryRegions.map((entry) => (
            <div key={entry.region} className="border-t border-border pt-4">
              <dt className="text-sm font-bold">{entry.region}</dt>
              {entry.places.join(", ") !== entry.region && (
                <dd className="mt-1 text-sm text-muted-foreground">
                  {entry.places.join(", ")}
                </dd>
              )}
            </div>
          ))}
        </dl>
      </section>
      <section className="section" aria-labelledby="role-proof-heading">
        <Reveal>
          <p className="eyebrow">Credentials</p>
          <h2 id="role-proof-heading" className="section-heading">
            Verified certifications
          </h2>
        </Reveal>
        <ul className="mt-8 grid gap-4 md:grid-cols-2">
          {roleCertifications(role).map((cert) => (
            <li key={cert.id} className="border-t border-border pt-4 text-sm">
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
                      Verify credential
                    </a>
                  </>
                )}
              </p>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-sm text-muted-foreground">
          I also teach this: see the{" "}
          <Link to="/training/$courseId" params={{ courseId: role.courseId }}>
            {course.title} course
          </Link>
          .
        </p>
      </section>
      <FaqSection
        faqs={roleFaqs(role)}
        eyebrow="Hiring questions"
        title={`Hiring a ${role.title}`}
      />
      <nav
        aria-label="Other roles"
        className="flex flex-wrap gap-x-6 gap-y-2 border-t border-border pb-16 pt-6 text-sm"
      >
        <span className="text-muted-foreground">Also:</span>
        {roles
          .filter((other) => other.id !== role.id)
          .map((other) => (
            <Link key={other.id} to={other.path}>
              {other.title}
            </Link>
          ))}
      </nav>
    </Page>
  );
}
