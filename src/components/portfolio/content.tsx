import { type ReactNode } from "react";
import { ArrowUpRight, MapPin } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import portrait from "@/assets/rudresh-oza.webp";
import { Counter, Reveal } from "./motion";
import { RichText, useI18n } from "./i18n";
import { ExperienceRoute } from "./experience-route";
import { achievements, profile, training } from "@/lib/portfolio";
import { fdeDefinitionFor } from "@/lib/faq";
import { fmt } from "@/lib/i18n";
export function PageIntro({
  eyebrow,
  title,
  description,
  aside,
  actions,
}: {
  eyebrow: string;
  title: string;
  description: string;
  aside?: ReactNode;
  actions?: ReactNode;
}) {
  const copy = (
    <>
      <p className="eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      <p className="section-description">{description}</p>
      {actions}
    </>
  );
  if (!aside) return <Reveal className="page-intro">{copy}</Reveal>;
  return (
    <Reveal className="page-intro page-intro-split">
      <div>{copy}</div>
      {aside}
    </Reveal>
  );
}
// Mirrors the Home hero's figure chrome; the frame crops the square upload to the illustration panel.
export function AboutPortrait() {
  const { t } = useI18n();
  return (
    <figure className="about-portrait">
      <div className="hero-map-head">
        <span>{t.about.figure}</span>
        <span className="hero-map-live">
          <i aria-hidden="true" />
          {t.about.illustrated}
        </span>
      </div>
      <div className="about-portrait-stage">
        <span className="about-portrait-grid" aria-hidden="true" />
        <span className="about-portrait-axis" aria-hidden="true" />
        <div className="about-portrait-frame">
          <span className="about-portrait-marks" aria-hidden="true" />
          <div className="about-portrait-photo">
            <img
              src={portrait}
              alt={t.about.portraitAlt}
              width={1024}
              height={1024}
              decoding="async"
            />
          </div>
        </div>
        <p className="about-portrait-hub">
          <strong>
            <i aria-hidden="true" />
            {fmt(t.about.hubYears, { years: profile.experience })}
          </strong>
          <span>{t.about.hubCaption}</span>
        </p>
      </div>
      <figcaption className="about-portrait-caption">
        <strong>{profile.name}</strong>
        <span>{profile.role}</span>
        <span className="about-portrait-location">
          <MapPin size={11} aria-hidden="true" />
          {t.site.location} · {profile.timezone}
        </span>
      </figcaption>
    </figure>
  );
}
export function Page({ children }: { children: ReactNode }) {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="container-shell min-h-[65vh]"
    >
      {children}
    </main>
  );
}
export function AboutContent({ compact = false }: { compact?: boolean }) {
  const { t, locale } = useI18n();
  const a = t.about;
  return (
    <section className="section grid gap-12 md:grid-cols-2">
      <div>
        <h2 className="section-heading">{a.howIWork}</h2>
        <div className="content-prose mt-6">
          {compact && <p>{fdeDefinitionFor(locale)}</p>}
          {compact && (
            <p>
              <RichText
                template={a.hireAs}
                parts={{
                  fde: (
                    <Link to="/forward-deployed-engineer">
                      {a.roleNames.fde}
                    </Link>
                  ),
                  genai: <Link to="/genai-developer">{a.roleNames.genai}</Link>,
                  fullstack: (
                    <Link to="/full-stack-developer">
                      {a.roleNames.fullstack}
                    </Link>
                  ),
                }}
              />
            </p>
          )}
          <p>{fmt(a.paragraph1, { years: profile.experience })}</p>
          <p>{a.paragraph2}</p>
          {!compact && <p>{a.paragraph3}</p>}
        </div>
        {compact && (
          <Button asChild variant="link" className="mt-5 px-0">
            <Link to="/about">
              {a.moreAboutMe} <ArrowUpRight />
            </Link>
          </Button>
        )}
      </div>
      <div>
        {a.principles.map(({ title, text }, i) => (
          <Reveal key={i} delay={i * 0.06} className="principle flex gap-5">
            <span className="pt-1 text-[0.625rem] text-primary">0{i + 1}</span>
            <div>
              <h3 className="text-sm font-bold">{title}</h3>
              <p className="mt-2 text-xs leading-6 text-muted-foreground">
                {text}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
export function ExperienceContent() {
  const { t, contentLang } = useI18n();
  return (
    <>
      <ExperienceRoute />
      <TrainingContent />
      <div className="border-t border-border pb-14 pt-8">
        <p className="eyebrow">{t.experienceExtras.education}</p>
        <h2 className="mt-4 text-lg font-bold">{t.experienceExtras.degree}</h2>
        <p className="mt-2 text-sm text-muted-foreground" lang={contentLang}>
          Poornima Institute of Engineering & Technology · Jaipur, India
        </p>
      </div>
    </>
  );
}
export function TrainingContent() {
  const { t, contentLang } = useI18n();
  return (
    <Reveal className="border-t border-border pb-14 pt-8">
      <section
        aria-labelledby="training-heading"
        className="grid gap-10 md:grid-cols-[220px_1fr] md:gap-[50px]"
      >
        <div>
          <p className="eyebrow">{t.experienceExtras.trainingEyebrow}</p>
          <p className="mt-5 text-4xl font-semibold tracking-tight tabular-nums">
            <Counter value={achievements.studentsTrained} suffix="+" />
          </p>
          <p className="mt-2 text-xs text-muted-foreground">
            {t.experienceExtras.studentsTrained}
          </p>
        </div>
        <div>
          <div lang={contentLang}>
            <h2 id="training-heading" className="text-xl font-bold">
              {training.role}
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              {training.span}
            </p>
            <p className="mt-5 text-sm leading-7 text-muted-foreground">
              {training.summary}
            </p>
          </div>
          <Button asChild variant="link" className="mt-4 px-0">
            <Link to="/training">
              {t.experienceExtras.viewTraining} <ArrowUpRight />
            </Link>
          </Button>
        </div>
      </section>
    </Reveal>
  );
}
