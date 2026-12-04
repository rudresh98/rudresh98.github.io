// Role landing pages: one page per phrase a hiring manager or client searches ("forward deployed engineer",
// "GenAI developer", "full stack developer"). Browser-safe and asset-free so the SEO module and navigation can
// import it. Every claim restates existing portfolio data (projects, skill areas, certifications, client
// countries); nothing here adds a figure, client, or credential.
import { clientCountries } from "./client-countries";
import { certifications } from "./certifications";
import { fdeDefinition, list, type Faq } from "./faq";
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
  { region: "United Kingdom", places: [named("UK")] },
  { region: "Europe", places: [named("DE"), named("CH"), named("SE")] },
  { region: "China", places: [named("CN")] },
  { region: "Australia", places: [named("AU")] },
  { region: "India", places: ["India"] },
] as const;
// "the United States, the United Kingdom, Germany, ..." as one phrase for copy and answers.
const countryPhrase = list([
  "the United States",
  "the United Kingdom",
  ...deliveryRegions[2]!.places,
  "China",
  "Australia",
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

// Questions answered only from the data above; the same entries feed the visible FAQ and the FAQPage JSON-LD.
export function roleFaqs(role: Role): Faq[] {
  const shown = roleProjects(role).map((project) =>
    project.client
      ? `${project.title} (${project.client.split(" · ")[0]})`
      : project.title,
  );
  const areas = roleAreas(role);
  const lead: Faq =
    role.id === "forward-deployed-engineer"
      ? {
          question: "What is a Forward Deployed Engineer?",
          answer: `${fdeDefinition} Rudresh Oza scopes the problem with users, builds and integrates the software, and stays through production rollout.`,
        }
      : {
          question: `What does Rudresh Oza build as a ${role.id === "genai-developer" ? "GenAI developer" : "full-stack developer"}?`,
          answer: `${areas[0]!.description} Examples: ${list(shown)}.`,
        };
  return [
    lead,
    {
      question: `Does Rudresh Oza work with ${role.id === "forward-deployed-engineer" ? "teams" : "companies"} in the US, UK, Europe, and China?`,
      answer: `Yes. Client work has spanned ${countryPhrase}, and ${profile.availability.toLowerCase()}. He is based in ${profile.location} on ${profile.timezone}.`,
    },
    {
      question: `Which projects show his ${role.occupation} work?`,
      answer: `${list(shown)}. Each has a case study with the architecture and what he contributed.`,
    },
    {
      question: `How can I hire Rudresh Oza as a ${role.occupation}?`,
      answer: `Email ${profile.email}, use the contact page, or message him on LinkedIn. Including the role or project, timeline, and team size helps him reply with specifics.`,
    },
  ];
}
