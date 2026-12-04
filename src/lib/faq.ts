// Question-and-answer copy for answer engines (featured snippets, AI answers, voice) and the
// visible FAQ sections. Browser-safe and asset-free so the SEO module can turn the same entries
// into FAQPage JSON-LD and llms.txt. Every answer restates facts already in the portfolio data:
// no new figures, prices, dates, or claims.
import { achievements, experience, profile, projects } from "./portfolio";
import { certifications, sortCertifications } from "./certifications";
import { courses, trainingFormats, type Course } from "./training";
import {
  defaultLocale,
  fmt,
  formatList,
  formatNumber,
  type Locale,
} from "./i18n";
import { messagesFor } from "./messages";

export type Faq = { question: string; answer: string };

const firstRole = experience[experience.length - 1]!;
const firstYear = firstRole.date.split(" ")[1];
const clients = projects
  .map((project) => project.client)
  .filter((client): client is string => Boolean(client))
  .map((client) => client.split(" · ")[0]!);
export const list = (items: string[]) =>
  items.length < 2
    ? (items[0] ?? "")
    : `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
const shortest = Math.min(...courses.map((course) => course.hours));
const longest = Math.max(...courses.map((course) => course.hours));

// The one-sentence definition, reused on Home, Experience, and the FDE course so the term is explained
// wherever it is central.
export const fdeDefinitionFor = (locale: Locale = defaultLocale) =>
  messagesFor(locale).faq.fdeDefinition;
export const fdeDefinition = fdeDefinitionFor();

export function getAboutFaqs(locale: Locale = defaultLocale): Faq[] {
  const t = messagesFor(locale).faq;
  const items = (values: string[]) => formatList(values, locale);
  const values = {
    definition: t.fdeDefinition,
    name: profile.name,
    role: profile.role,
    location: messagesFor(locale).site.location,
    clients: items(clients.slice(0, 4)),
    years: profile.experience,
    year: firstYear ?? "",
    trainingYears: achievements.trainingYears,
    students: formatNumber(achievements.studentsTrained, locale),
    count: certifications.length,
    list: items(
      sortCertifications(certifications).map((cert) =>
        fmt(t.certificationItem, { name: cert.name, issuer: cert.issuer }),
      ),
    ),
  };
  return t.about.map((faq) => ({
    question: fmt(faq.question, values),
    answer: fmt(faq.answer, values),
  }));
}
export const aboutFaqs: Faq[] = getAboutFaqs();

export function getContactFaqs(locale: Locale = defaultLocale): Faq[] {
  const m = messagesFor(locale);
  const values = {
    name: profile.name,
    location: m.site.location,
    timezone: profile.timezone,
    email: profile.email,
  };
  return m.faq.contact.map((faq) => ({
    question: fmt(faq.question, values),
    answer: fmt(faq.answer, values),
  }));
}
export const contactFaqs: Faq[] = getContactFaqs();

export function getTrainingFaqs(locale: Locale = defaultLocale): Faq[] {
  const t = messagesFor(locale).faq;
  const formats = formatList(
    trainingFormats.map((format) => format.title),
    locale,
  );
  const courseList = formatList(
    courses.map((course) =>
      fmt(t.courseHours, { title: course.title, hours: course.hours }),
    ),
    locale,
  );
  const [formatsFaq, lengthFaq, bookFaq] = t.training;
  return [
    {
      question: formatsFaq!.question,
      answer: fmt(formatsFaq!.answer, {
        count: trainingFormats.length,
        list: formats,
      }),
    },
    {
      question: lengthFaq!.question,
      answer: fmt(lengthFaq!.answer, {
        count: courses.length,
        min: shortest,
        max: longest,
        list: courseList,
      }),
    },
    { question: bookFaq!.question, answer: bookFaq!.answer },
  ];
}
export const trainingFaqs: Faq[] = getTrainingFaqs();

// Per-course questions answered only from the course's own data (hours, modules, audience, tools) and
// the confirmed training formats, so nothing is added beyond what the course page already states.
export function courseFaqs(course: Course): Faq[] {
  const faqs: Faq[] = [
    {
      question: `How long is the ${course.title} course?`,
      answer: `${course.hours} hours across ${course.modules.length} modules, ending in a capstone project.`,
    },
    {
      question: `Who is the ${course.title} course for?`,
      answer: `${course.audience.replace(/\.$/, "")}.`,
    },
    {
      question: `What does the ${course.title} course cover?`,
      answer: `${course.modules.length} modules: ${list(course.modules.map((module) => module.title))}.`,
    },
    {
      question: `Which tools does the ${course.title} course use?`,
      answer: `${list(course.tools)}.`,
    },
    {
      question: `Is the ${course.title} course online or on-site?`,
      answer: `It runs online or on-site, in these formats: ${list(trainingFormats.map((format) => format.title))}.`,
    },
  ];
  // The FDE course is built around the term, so it opens by defining it.
  if (course.id === "fde") faqs.unshift(aboutFaqs[0]!);
  return faqs;
}
