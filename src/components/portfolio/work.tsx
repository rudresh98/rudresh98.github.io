import { useState, type MouseEvent, type PointerEvent } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { motion, AnimatePresence, useReducedMotionConfig } from "motion/react";
import { ArrowDown, ArrowUpRight, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import resume from "@/assets/rudresh-oza-resume.pdf";
import {
  categories,
  filterProjects,
  projectCategories,
  projects,
  projectsInTier,
  profile,
  type Category,
  type Project,
} from "@/lib/portfolio";
import { projectVisuals } from "@/lib/portfolio-visuals";
import { Architecture } from "./visuals";
import { Reveal } from "./motion";
import { useI18n } from "./i18n";
import { fmt } from "@/lib/i18n";
export { Architecture } from "./visuals";

const liveCount = projects.filter((p) => p.links?.length).length;
const visibleTags = 4;
const namedClientList = [
  ...new Set(projects.flatMap((p) => (p.client ? [p.client] : []))),
].slice(0, 3);

// Decorative spotlight: CSS reads the pointer position, so moving the mouse never re-renders the card.
function trackSpotlight(e: PointerEvent<HTMLElement>) {
  if (e.pointerType !== "mouse") return;
  const box = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--spot-x", `${e.clientX - box.left}px`);
  e.currentTarget.style.setProperty("--spot-y", `${e.clientY - box.top}px`);
}

function ProjectCard({
  project: p,
  wide,
  flagship,
  heading: CardHeading,
  onOpen,
}: {
  project: Project;
  wide: boolean;
  flagship: boolean;
  heading: "h2" | "h3";
  onOpen: (e: MouseEvent<HTMLElement>, projectId: string) => void;
}) {
  const reduced = useReducedMotionConfig();
  const { t, contentLang } = useI18n();
  const tags = p.tags.slice(0, visibleTags);
  const hiddenTags = p.tags.length - tags.length;
  const visual = projectVisuals[p.id];
  const impact = visual?.impact;
  // A flagship names the request flow its diagram draws, so each lead card shows its own system.
  const steps = flagship && visual?.type === "system" ? visual.steps : [];
  return (
    <motion.article
      layout={reduced ? false : "position"}
      initial={false}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: reduced ? 1 : 0.97 }}
      transition={{ duration: reduced ? 0 : 0.3 }}
      className="project-card"
      data-wide={wide || undefined}
      data-flagship={flagship || undefined}
      onPointerMove={trackSpotlight}
      onClick={(e) => onOpen(e, p.id)}
    >
      <Reveal className="project-card-inner">
        <div className="project-media">
          <Architecture project={p} />
        </div>
        <div className="project-body">
          <div className="project-meta">
            <span className="project-categories">
              {projectCategories(p).map((c) => (
                <span key={c}>
                  {(t.work.categoryCard as Record<string, string>)[c] ??
                    t.work.categories[c]}
                </span>
              ))}
            </span>
          </div>
          <CardHeading className="project-title" lang={contentLang}>
            {p.title}
          </CardHeading>
          {p.client && (
            <p className="project-client">
              {t.work.client} · <strong lang={contentLang}>{p.client}</strong>
            </p>
          )}
          <p className="project-summary" lang={contentLang}>
            {p.description}
          </p>
          {steps.length > 0 && (
            <ol
              className="project-flow"
              aria-label={fmt(t.work.requestFlow, {
                title: visual?.title ?? p.title,
              })}
              lang={contentLang}
            >
              {steps.map((step) => (
                <li key={step.id}>{step.label}</li>
              ))}
            </ol>
          )}
          {impact && (
            <dl className="card-impact" lang={contentLang}>
              {impact.map((metric) => (
                <div key={metric.label}>
                  <dt>{metric.label}</dt>
                  <dd>{metric.value}</dd>
                </div>
              ))}
            </dl>
          )}
          <div className="project-tags">
            {tags.map((t) => (
              <span key={t}>{t}</span>
            ))}
            {hiddenTags > 0 && (
              <span className="project-tags-more">
                +{hiddenTags}
                <span className="sr-only"> {t.work.moreTech}</span>
              </span>
            )}
          </div>
          <div className="project-card-links">
            <Link
              to="/projects/$projectId"
              params={{ projectId: p.id }}
              className="case-study-link"
              aria-label={fmt(t.work.exploreCaseStudyAria, { title: p.title })}
            >
              {t.work.exploreCaseStudy} <ArrowRight aria-hidden="true" />
            </Link>
            {p.links?.[0] && (
              <a
                href={p.links[0].url}
                target="_blank"
                rel="noopener noreferrer"
                className="project-live-link"
                aria-label={fmt(t.work.liveAria, {
                  label: p.links[0].label,
                  title: p.title,
                })}
              >
                {t.work.live} <ArrowUpRight aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </Reveal>
    </motion.article>
  );
}

export function ProjectGrid({ preview = false }: { preview?: boolean }) {
  const [category, setCategory] = useState<Category>("All");
  const reduced = useReducedMotionConfig();
  const navigate = useNavigate();
  const { t, list, contentLang } = useI18n();
  const projectCount = (n: number) =>
    fmt(n === 1 ? t.work.projectOne : t.work.projectMany, { count: n });
  const shown = preview
    ? projectsInTier(projects, "flagship")
    : filterProjects(category);
  const flagships = projectsInTier(shown, "flagship");
  const standard = projectsInTier(shown, undefined);
  const briefs = projectsInTier(shown, "brief");
  const Heading = preview ? "h2" : "h1";
  const CardHeading = preview ? "h3" : "h2";
  // Pointer users can click anywhere on a card; keyboard and assistive tech keep the real case-study link.
  const openCaseStudy = (e: MouseEvent<HTMLElement>, projectId: string) => {
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey)
      return;
    if ((e.target as HTMLElement).closest("a, button")) return;
    if (window.getSelection()?.toString()) return;
    void navigate({ to: "/projects/$projectId", params: { projectId } });
  };
  return (
    <>
      <Reveal className="gallery-heading">
        <div>
          <Heading className="section-heading">
            {preview ? t.work.selectedHeading : t.work.galleryHeading}
          </Heading>
          <p className="section-description">
            {preview
              ? fmt(t.work.selectedDescription, { count: projects.length })
              : fmt(t.work.galleryDescription, {
                  count: projects.length,
                  clients: list(namedClientList),
                })}
          </p>
        </div>
        {preview ? (
          <Button asChild variant="link" className="gallery-all-link">
            <Link to="/projects">
              {fmt(t.work.viewAll, { count: projects.length })} <ArrowUpRight />
            </Link>
          </Button>
        ) : (
          <dl className="gallery-stats">
            <div>
              <dt>{t.work.caseStudies}</dt>
              <dd>{projects.length}</dd>
            </div>
            <div>
              <dt>{t.work.liveProducts}</dt>
              <dd>{liveCount}</dd>
            </div>
          </dl>
        )}
      </Reveal>
      {!preview && (
        <div
          className="project-filters"
          role="group"
          aria-label={t.work.categoriesLabel}
        >
          {categories.map((c) => (
            <Button
              key={c}
              variant="ghost"
              className="category-filter"
              onClick={() => setCategory(c)}
              aria-pressed={category === c}
            >
              {category === c && (
                <motion.span
                  layoutId="filter-indicator"
                  className="filter-indicator"
                  transition={{
                    duration: reduced ? 0 : 0.35,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                />
              )}
              {t.work.categories[c]}
              <span className="filter-count" aria-hidden="true">
                {filterProjects(c).length}
              </span>
              <span className="sr-only">
                , {projectCount(filterProjects(c).length)}
              </span>
            </Button>
          ))}
        </div>
      )}
      <div className="sr-only" role="status">
        {projectCount(shown.length)}
        {!preview &&
          ` ${fmt(t.work.inCategory, { category: t.work.categories[category] })}`}
      </div>
      {flagships.length > 0 && (
        <div className="project-grid project-grid-flagship">
          {flagships.map((p) => (
            <ProjectCard
              key={p.id}
              project={p}
              wide
              flagship
              heading={CardHeading}
              onOpen={openCaseStudy}
            />
          ))}
        </div>
      )}
      {standard.length > 0 && (
        <motion.div
          layout={reduced ? false : "position"}
          className="project-grid"
        >
          <AnimatePresence mode="popLayout">
            {standard.map((p, i) => (
              <ProjectCard
                key={p.id}
                project={p}
                // An odd count widens the last card so no row is left with one.
                wide={standard.length % 2 === 1 && i === standard.length - 1}
                flagship={false}
                heading={CardHeading}
                onOpen={openCaseStudy}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      )}
      {briefs.length > 0 && (
        <section className="project-briefs" aria-labelledby="briefs-heading">
          <h2 id="briefs-heading" className="project-briefs-heading">
            {t.work.companyWebsites}
          </h2>
          <ul>
            {briefs.map((p) => (
              <li key={p.id} className="project-brief">
                <div>
                  <h3 className="project-brief-title" lang={contentLang}>
                    {p.title}
                  </h3>
                  <p className="project-brief-summary" lang={contentLang}>
                    {p.description}
                  </p>
                </div>
                <div className="project-brief-links">
                  <Link
                    to="/projects/$projectId"
                    params={{ projectId: p.id }}
                    className="case-study-link"
                    aria-label={fmt(t.work.exploreCaseStudyAria, {
                      title: p.title,
                    })}
                  >
                    {t.work.caseStudy} <ArrowRight aria-hidden="true" />
                  </Link>
                  {p.links?.[0] && (
                    <a
                      href={p.links[0].url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-live-link"
                      aria-label={fmt(t.work.liveAria, {
                        label: p.links[0].label,
                        title: p.title,
                      })}
                    >
                      {t.work.live} <ArrowUpRight aria-hidden="true" />
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}
      {shown.length === 0 && (
        <div className="project-empty">
          <p>{t.work.empty}</p>
          <Button variant="outline" onClick={() => setCategory("All")}>
            {t.work.showAll}
          </Button>
        </div>
      )}
    </>
  );
}

export function Collaboration() {
  const { t } = useI18n();
  return (
    <section
      className="collaboration-band"
      aria-labelledby="collaboration-heading"
    >
      <Reveal className="container-shell collaboration-inner">
        <div>
          <h2 id="collaboration-heading">{t.site.availability}</h2>
          <p>
            {fmt(t.collab.description, {
              location: t.site.location,
              timezone: profile.timezone,
            })}
          </p>
        </div>
        <div className="collaboration-actions">
          <Button
            asChild
            className="h-12 w-full justify-between px-6 shadow-none"
          >
            <Link to="/contact">
              {t.collab.contact} <ArrowRight />
            </Link>
          </Button>
          <Button
            asChild
            variant="outline"
            className="h-11 w-full justify-between px-5 shadow-none"
          >
            <a href={resume} download="Rudresh-Oza-Resume.pdf">
              {t.collab.downloadResume} <ArrowDown />
            </a>
          </Button>
          <Button
            asChild
            variant="outline"
            className="h-11 w-full justify-between px-5 shadow-none"
          >
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t.collab.linkedin} <ArrowUpRight />
              <span className="sr-only"> {t.chrome.opensInNewTab}</span>
            </a>
          </Button>
        </div>
      </Reveal>
    </section>
  );
}
