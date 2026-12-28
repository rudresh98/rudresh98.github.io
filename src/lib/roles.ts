// Role landing pages: one page per phrase a hiring manager or client searches ("forward deployed engineer",
// "GenAI developer", "full stack developer"). Browser-safe and asset-free so the SEO module and navigation can
// import it. Every claim restates existing portfolio data (projects, skill areas, certifications, client
// countries); nothing here adds a figure, client, or credential.
import { clientCountries } from "./client-countries";
import { certifications } from "./certifications";
import { fdeDefinition, fdeDefinitionFor, list, type Faq } from "./faq";
import {
  defaultLocale,
  fmt,
  formatList,
  formatNumber,
  type Locale,
} from "./i18n";
import { messagesFor } from "./messages";
import { en } from "./messages/en";
import { achievements, profile, projects } from "./portfolio";
import { featuredAreas, skills } from "./skills";
import { coursePath, getCourse, type Course } from "./training";

export type RoleId =
  "forward-deployed-engineer" | "genai-developer" | "full-stack-developer";
export type Role = {
  id: RoleId;
  path: `/${RoleId}`;
  // Short label for the footer and ⌘K palette.
  label: string;
  eyebrow: string;
  // The page H1.
  title: string;
  // The role name used in schema.org Occupation and in answers.
  occupation: string;
  // Opening paragraph (also the lead of the page).
  intro: string;
  // Project ids, in the order they are shown.
  projectIds: string[];
  // Featured skill-area ids from the skills module.
  areaIds: string[];
  // Certification ids from the certifications module.
  certIds: string[];
  // The matching course, when Rudresh teaches the subject.
  courseId: Course["id"];
  // Extra ⌘K search words.
  keywords: string[];
};

// Where client work has been delivered, grouped the way people search. Names come from the client-country data,
// so adding or removing a country there updates every page.
const named = (code: string) =>
  clientCountries.find((country) => country.code === code)!.name;
export const deliveryRegions = [
  { region: "United States", places: [named("US")] },
  { region: "Canada", places: [named("CA")] },
  { region: "United Kingdom", places: [named("UK")] },
  { region: "Europe", places: [named("DE"), named("CH"), named("SE")] },
  { region: "China", places: [named("CN")] },
  {
    region: "Asia-Pacific",
    places: [named("SG"), named("AU"), named("NZ")],
  },
  { region: "India", places: ["India"] },
] as const;
// "the United States, the United Kingdom, Germany, ..." as one phrase for copy and answers.
const countryPhrase = list([
  "the United States",
  "Canada",
  "the United Kingdom",
  ...deliveryRegions.find((entry) => entry.region === "Europe")!.places,
  "China",
  "Singapore",
  "Australia",
  "New Zealand",
  "India",
]);

export const roles: Role[] = [
  {
    id: "forward-deployed-engineer",
    path: "/forward-deployed-engineer",
    label: "Forward Deployed Engineer",
    eyebrow: "Hire a Forward Deployed Engineer",
    title: "Forward Deployed Engineer",
    occupation: "Forward Deployed Engineer (FDE)",
    intro: `${fdeDefinition} Rudresh Oza works this way from ${profile.location}: inside the client's team, from the first conversation to production, building GenAI agents, full-stack products, and cloud platforms. Client work has spanned the United States, the United Kingdom, Europe, and China.`,
    projectIds: ["music-ai", "supply-chain", "anchor"],
    areaIds: ["genai", "full-stack", "cloud"],
    certIds: ["claude-developer-foundations", "azure-fundamentals"],
    courseId: "fde",
    keywords: [
      "FDE",
      "forward deployed",
      "hire",
      "customer-facing engineer",
      "solutions engineer",
    ],
  },
  {
    id: "genai-developer",
    path: "/genai-developer",
    label: "GenAI Developer",
    eyebrow: "Hire a GenAI developer",
    title: "GenAI Developer",
    occupation: "Generative AI Developer",
    intro: `Rudresh Oza builds Generative AI agents with LangChain and LangGraph: tool-connected agents with memory, checkpointed state, structured outputs, and traced execution. He works from ${profile.location} with teams in the United States, the United Kingdom, Europe, and China.`,
    projectIds: ["music-ai", "supply-chain", "fundflick"],
    areaIds: ["genai", "data"],
    certIds: ["claude-developer-foundations", "claude-101"],
    courseId: "genai",
    keywords: [
      "GenAI",
      "generative AI",
      "LLM",
      "AI agents",
      "LangGraph",
      "LangChain",
      "RAG",
      "hire",
    ],
  },
  {
    id: "full-stack-developer",
    path: "/full-stack-developer",
    label: "Full-Stack Developer",
    eyebrow: "Hire a full-stack developer",
    title: "Full-Stack Developer",
    occupation: "Full-Stack Developer",
    intro: `Rudresh Oza is a full-stack developer with ${profile.experience} years of experience: React and Next.js interfaces, Node.js and FastAPI services, and Azure and AWS cloud platforms. The work includes transfer and split for ${achievements.clients.toLocaleString("en-US")}+ clients, analytical dashboards, and AI features. He works remotely from ${profile.location} with teams in the United States, the United Kingdom, Europe, and China.`,
    projectIds: ["anchor", "izo-sdwan", "mealboy", "fundflick"],
    areaIds: ["full-stack", "cloud", "data"],
    certIds: ["azure-fundamentals", "databricks-data-engineer-professional"],
    courseId: "full-stack",
    keywords: [
      "full stack",
      "React",
      "Node.js",
      "Next.js",
      "FastAPI",
      "web developer",
      "hire",
    ],
  },
];

export const getRole = (id: string) => roles.find((role) => role.id === id);
export const roleProjects = (role: Role) =>
  role.projectIds.map((id) => projects.find((project) => project.id === id)!);
export const roleAreas = (role: Role) =>
  role.areaIds.map((id) => {
    const area = featuredAreas.find((entry) => entry.id === id)!;
    return {
      ...area,
      skillNames: area.skills.map(
        (skillId) => skills.find((skill) => skill.id === skillId)!.name,
      ),
    };
  });
export const roleCertifications = (role: Role) =>
  role.certIds.map((id) => certifications.find((cert) => cert.id === id)!);
export const roleCourse = (role: Role) => getCourse(role.courseId)!;
export const roleCoursePath = (role: Role) => coursePath(role.courseId);

const roleKey = {
  "forward-deployed-engineer": "fde",
  "genai-developer": "genai",
  "full-stack-developer": "fullstack",
} as const;

// A country's name in a language, found by its English name (the form the client-country data stores).
export function countryName(name: string, locale: Locale) {
  const code = (
    Object.keys(en.site.countries) as (keyof typeof en.site.countries)[]
  ).find((key) => en.site.countries[key] === name);
  return code ? messagesFor(locale).site.countries[code] : name;
}
export function regionName(region: string, locale: Locale) {
  return (
    (messagesFor(locale).site.regions as Record<string, string>)[region] ??
    region
  );
}

// A role page's headline copy in a language; English reproduces the strings above exactly.
export function roleText(role: Role, locale: Locale = defaultLocale) {
  const m = messagesFor(locale);
  const text = m.roles[roleKey[role.id]];
  const values = {
    definition: fdeDefinitionFor(locale),
    location: m.site.location,
    years: profile.experience,
    clients: formatNumber(achievements.clients, locale),
  };
  return {
    label: text.label,
    eyebrow: text.eyebrow,
    title: text.title,
    occupation: text.occupation,
    intro: fmt(text.intro, values),
  };
}

// Questions answered only from the data above; the same entries feed the visible FAQ and the FAQPage JSON-LD.
export function roleFaqs(role: Role, locale: Locale = defaultLocale): Faq[] {
  const m = messagesFor(locale);
  const t = m.roles;
  const text = t[roleKey[role.id]];
  const examples = formatList(
    roleProjects(role).map((project) =>
      project.client
        ? `${project.title} (${project.client.split(" · ")[0]})`
        : project.title,
    ),
    locale,
  );
  const countries =
    locale === defaultLocale
      ? countryPhrase
      : formatList(
          (
            Object.keys(m.site.countries) as (keyof typeof m.site.countries)[]
          ).map((key) => m.site.countries[key]),
          locale,
        );
  // English joins the availability sentence mid-sentence in lower case; other languages keep it as written.
  const availability =
    locale === defaultLocale
      ? m.site.availability.toLowerCase()
      : m.site.availability;
  const values = {
    definition: fdeDefinitionFor(locale),
    examples,
    countries,
    availability,
    location: m.site.location,
    timezone: profile.timezone,
    email: profile.email,
    occupation: text.occupation,
  };
  const lead: Faq = {
    question: text.leadQuestion,
    answer: fmt(text.leadAnswer, values),
  };
  return [
    lead,
    {
      question: t.regionQuestion,
      answer: fmt(t.regionAnswer, values),
    },
    {
      question: fmt(t.projectsQuestion, values),
      answer: fmt(t.projectsAnswer, values),
    },
    {
      question: fmt(t.hireQuestion, values),
      answer: fmt(t.hireAnswer, values),
    },
  ];
}
