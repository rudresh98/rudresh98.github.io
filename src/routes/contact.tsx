import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowUpRight, Mail, MapPin, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/components/portfolio/auth";
import { Page, PageIntro } from "@/components/portfolio/content";
import { SocialLinks } from "@/components/portfolio/shell";
import { useI18n } from "@/components/portfolio/i18n";
import { fmt } from "@/lib/i18n";
import { navText } from "@/lib/navigation";
import { profile, emailDraft } from "@/lib/portfolio";
import { pageHead, pageSeo, breadcrumbJsonLd, faqJsonLd } from "@/lib/seo";
import { getContactFaqs } from "@/lib/faq";
import { FaqSection } from "@/components/portfolio/faq";
import resume from "@/assets/rudresh-oza-resume.pdf";
export const Route = createFileRoute("/contact")({
  head: ({ match }) => {
    const locale = match.context.locale;
    return pageHead(
      pageSeo["/contact"].title,
      pageSeo["/contact"].description,
      "/contact",
      {
        fullTitle: true,
        locale,
        jsonLd: [
          breadcrumbJsonLd(
            [
              { name: navText("/", locale).label, path: "/" },
              { name: navText("/contact", locale).label, path: "/contact" },
            ],
            locale,
          ),
          faqJsonLd("/contact", getContactFaqs(locale), locale),
        ],
      },
    );
  },
  component: Contact,
});
function Contact() {
  const { t, locale } = useI18n();
  const [status, setStatus] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const auth = useAuth();
  const form = useRef<HTMLFormElement>(null);
  useEffect(() => {
    const fields = form.current?.elements;
    if (!auth.user || !fields) return;
    // Fill only empty fields, so nothing the visitor already typed is overwritten.
    for (const [name, value] of [
      ["name", auth.user.name],
      ["email", auth.user.email],
    ] as const) {
      const input = fields.namedItem(name);
      if (input instanceof HTMLInputElement && !input.value && value)
        input.value = value;
    }
  }, [auth.user]);
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim(),
      email = String(data.get("email") ?? "").trim(),
      subject = String(data.get("subject") ?? "").trim(),
      message = String(data.get("message") ?? "").trim();
    const next: Record<string, string> = {};
    if (!name) next["name"] = t.contact.errorName;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      next["email"] = t.contact.errorEmail;
    if (!subject) next["subject"] = t.contact.errorSubject;
    if (!message) next["message"] = t.contact.errorMessage;
    setErrors(next);
    if (Object.keys(next).length) return;
    setBusy(true);
    try {
      window.location.href = emailDraft(name, email, subject, message);
      setStatus(t.contact.draftReady);
    } catch {
      setStatus(fmt(t.contact.draftFailed, { email: profile.email }));
    } finally {
      setBusy(false);
    }
  }
  return (
    <Page>
      <PageIntro
        eyebrow={t.contact.eyebrow}
        title={t.contact.title}
        description={t.contact.description}
      />
      <section className="section grid gap-14 md:grid-cols-[1fr_1.4fr]">
        <div>
          <h2 className="text-xl font-bold">{t.contact.heading}</h2>
          <p className="mt-4 text-sm leading-8 text-muted-foreground">
            {t.contact.intro}
          </p>
          <a
            className="mt-7 flex items-center gap-3 break-all text-sm font-semibold text-primary"
            href={`mailto:${profile.email}`}
          >
            <Mail size={17} />
            {profile.email}
          </a>
          <p className="mt-5 flex items-center gap-3 text-sm text-muted-foreground">
            <MapPin size={17} />
            {t.site.location}
          </p>
          <div className="mt-7">
            <SocialLinks />
          </div>
          <Button asChild variant="outline" className="mt-8 shadow-none">
            <a href={resume} download="Rudresh-Oza-Resume.pdf">
              <Download />
              {t.contact.downloadResume}
            </a>
          </Button>
        </div>
        <form ref={form} onSubmit={submit} noValidate className="space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            {field("name", t.contact.nameLabel, t.contact.namePlaceholder)}
            {field(
              "email",
              t.contact.emailLabel,
              t.contact.emailPlaceholder,
              "email",
            )}
          </div>
          {field(
            "subject",
            t.contact.subjectLabel,
            t.contact.subjectPlaceholder,
          )}
          <div>
            <label
              htmlFor="message"
              className="mb-2 block text-xs font-semibold"
            >
              {t.contact.messageLabel}
            </label>
            <textarea
              className="contact-input min-h-36 resize-y"
              name="message"
              id="message"
              placeholder={t.contact.messagePlaceholder}
              aria-invalid={!!errors["message"]}
              aria-describedby={errors["message"] ? "message-error" : undefined}
            />
            {errors["message"] && (
              <p id="message-error" className="mt-2 text-xs text-destructive">
                {errors["message"]}
              </p>
            )}
          </div>
          {auth.status === "signed-out" && (
            <p className="text-xs leading-6 text-muted-foreground">
              <button
                type="button"
                className="font-semibold text-primary underline-offset-4 hover:underline focus-visible:underline disabled:opacity-60"
                disabled={auth.pending}
                onPointerEnter={auth.warm}
                onFocus={auth.warm}
                onClick={auth.signIn}
              >
                {t.contact.signIn}
              </button>{" "}
              {t.contact.signInPrompt}
            </p>
          )}
          <p className="text-xs leading-6 text-muted-foreground">
            {t.contact.draftNote}
          </p>
          <Button
            type="submit"
            disabled={busy}
            className="h-11 px-5 shadow-none"
          >
            {busy ? t.contact.submitting : t.contact.submit}
            <ArrowUpRight />
          </Button>
          <p role="status" className="text-sm leading-7 text-primary">
            {status}
          </p>
        </form>
      </section>
      <FaqSection faqs={getContactFaqs(locale)} />
    </Page>
  );
  function field(
    name: string,
    label: string,
    placeholder: string,
    type = "text",
  ) {
    return (
      <div>
        <label htmlFor={name} className="mb-2 block text-xs font-semibold">
          {label}
        </label>
        <input
          className="contact-input"
          name={name}
          id={name}
          type={type}
          placeholder={placeholder}
          autoComplete={
            name === "name" ? "name" : name === "email" ? "email" : "off"
          }
          aria-invalid={!!errors[name]}
          aria-describedby={errors[name] ? `${name}-error` : undefined}
        />
        {errors[name] && (
          <p id={`${name}-error`} className="mt-2 text-xs text-destructive">
            {errors[name]}
          </p>
        )}
      </div>
    );
  }
}
