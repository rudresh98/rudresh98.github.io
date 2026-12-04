// Search landing pages for the hiring searches people type with a place or an engagement in them
// ("full stack developer in Rajasthan", "hire a freelance full-stack developer", "... in India").
// Browser-safe and asset-free so the SEO module, sitemap, llms.txt, and navigation can import it.
// Every claim restates data already on the site (profile, client geography, projects, courses); no rates,
// client names, reviews, or credentials are added. These pages are English-only: they canonicalize to the
// English URL and are marked lang="en" inside translated chrome.
import { clientCountries } from "./client-countries";
import { list, type Faq } from "./faq";
import { achievements, profile, projects } from "./portfolio";
import { featuredAreas, skills } from "./skills";
import { courses, coursePath } from "./training";

export type LandingId = "rajasthan" | "india" | "freelance";
export type LandingPath =
  | "/full-stack-developer-rajasthan"
  | "/full-stack-developer-india"
  | "/hire-freelance-full-stack-developer";
export type LandingPage = {
  id: LandingId;
  path: LandingPath;
  // Short label for the footer and ⌘K palette.
  label: string;
  eyebrow: string;
  // The page H1.
  title: string;
  // Sentence that answers the page's search directly; shown first and marked as speakable.
  answerHeading: string;
  answer: string;
  intro: string;
  // Project ids shown as proof, then the featured skill areas.
  projectIds: string[];
  areaIds: string[];
  // Where the work happens: a heading and short paragraphs (all restating profile data).
  placeHeading: string;
  placeParagraphs: string[];
  faqs: Faq[];
  keywords: string[];
};

// Client cities in India from the client-geography data; the globe on Home draws the same list.
const indianCities = clientCountries
  .filter((country) => country.code.startsWith("IN-"))
  .map((country) => country.name.replace(", India", ""));
const rajasthanCities = indianCities.filter(
  (city) => city === "Jaipur" || city === "Jodhpur",
);
const stack = featuredAreas.find((area) => area.id === "full-stack")!;
const stackNames = stack.skills.map(
  (id) => skills.find((skill) => skill.id === id)!.name,
);
const years = profile.experience;
const email = profile.email;
const fullStackCourse = courses.find((course) => course.id === "full-stack")!;
const students = achievements.studentsTrained.toLocaleString("en-US");

const contactFaq: Faq = {
  question: "How do I contact Rudresh Oza about a full-stack project?",
  answer: `Use the contact page or email ${email}. Describe the product, the stack you use, and the timeline. LinkedIn (${profile.linkedin}) also works for a first message.`,
};

export const landingPages: LandingPage[] = [
  {
    id: "rajasthan",
    path: "/full-stack-developer-rajasthan",
    label: "Full-Stack Developer in Rajasthan",
    eyebrow: "Full-stack developer in Rajasthan",
    title: "Full-Stack Developer in Rajasthan (Jaipur)",
    answerHeading: "Who is a full-stack developer I can hire in Rajasthan?",
    answer: `Rudresh Oza is a freelance full-stack developer based in Jaipur, Rajasthan, with ${years} years of professional experience in React, Next.js, Node.js, FastAPI, and Azure and AWS cloud platforms. He works on-site in Jaipur and remotely with teams across Rajasthan, India, and abroad.`,
    intro:
      "Web apps, internal dashboards, booking and payment flows, and AI features, built end to end from Jaipur. Contact details are at the bottom of this page.",
    projectIds: ["anchor", "izo-sdwan", "mealboy", "maitrii-infotech"],
    areaIds: ["full-stack", "cloud", "data"],
    placeHeading: "Based in Jaipur, working across Rajasthan",
    placeParagraphs: [
      `Rudresh works from ${profile.location} on ${profile.timezone}. Client work has included ${list(rajasthanCities)} in Rajasthan, and he is available on-site in Jaipur.`,
      "For teams elsewhere in Rajasthan, such as Udaipur, Kota, Ajmer, or Bikaner, work runs remotely, the same way he has worked with clients in the United States, the United Kingdom, Europe, China, and Australia.",
    ],
    faqs: [
      {
        question:
          "Is there a freelance full-stack developer in Jaipur, Rajasthan I can hire?",
        answer: `Yes. Rudresh Oza is a freelance Forward Deployed Engineer and full-stack developer based in ${profile.location}, with ${years} years of experience. He builds the front end, back end, and cloud setup of a product, and works inside the client's team.`,
      },
      {
        question: "Does Rudresh work on-site in Jaipur or only remotely?",
        answer:
          "Both. He is available on-site in Jaipur and works remotely with teams elsewhere in Rajasthan, across India, and abroad.",
      },
      {
        question: "Which technologies does a full-stack project use?",
        answer: `The core stack is ${list(stackNames)}, plus Azure and AWS for hosting and Databricks for data work. The Expertise page lists every skill.`,
      },
      {
        question: "Has Rudresh worked with clients in Rajasthan?",
        answer: `Yes. Client work has included ${list(rajasthanCities)}, and one case study is the website for Maitrii Infotech, a Jaipur-based custom software studio.`,
      },
      contactFaq,
      {
        question: "Does Rudresh teach full-stack development in Jaipur?",
        answer: `Yes. He has trained ${students}+ students and professionals over ${achievements.trainingYears} years. The ${fullStackCourse.hours}-hour ${fullStackCourse.title} course runs online or on-site. Contact Rudresh for course details.`,
      },
    ],
    keywords: [
      "Rajasthan",
      "Jaipur",
      "full stack developer in Rajasthan",
      "freelance developer Jaipur",
    ],
  },
  {
    id: "india",
    path: "/full-stack-developer-india",
    label: "Hire a Full-Stack Developer in India",
    eyebrow: "Hire a full-stack developer in India",
    title: "Hire a Full-Stack Developer in India",
    answerHeading: "Where can I hire a full-stack developer in India?",
    answer: `Rudresh Oza is a full-stack developer in Jaipur, India, available as a freelancer with ${years} years of experience. He builds React and Next.js interfaces, Node.js and FastAPI services, and Azure and AWS platforms, and has delivered for clients in ${list(indianCities.slice(0, 4))} and abroad.`,
    intro:
      "A Jaipur-based freelance full-stack developer for Indian startups, agencies, and product teams, and for companies hiring from outside India.",
    projectIds: ["anchor", "izo-sdwan", "mealboy", "fundflick"],
    areaIds: ["full-stack", "cloud", "data"],
    placeHeading: "Clients across India",
    placeParagraphs: [
      `Client work has been delivered for businesses in ${list(indianCities)}. Rudresh works on ${profile.timezone} and is available on-site in Jaipur.`,
      "Teams outside India work with him the same way: remotely, from the first conversation to production. Client work has spanned the United States, the United Kingdom, Europe, China, and Australia.",
    ],
    faqs: [
      {
        question:
          "Can I hire a full-stack developer in India for a remote project?",
        answer: `Yes. Rudresh Oza works from ${profile.location} on ${profile.timezone} and is open to remote projects with teams in India and worldwide.`,
      },
      {
        question: "Which Indian cities has Rudresh worked with?",
        answer: `Client work has included ${list(indianCities)}.`,
      },
      {
        question: "What does a full-stack developer from Rudresh cover?",
        answer: `${stack.description} The stack includes ${list(stackNames)}.`,
      },
      {
        question: "Does Rudresh work with companies outside India?",
        answer:
          "Yes. Client work has spanned the United States, the United Kingdom, Germany, Switzerland, Sweden, China, Australia, and India.",
      },
      contactFaq,
    ],
    keywords: [
      "India",
      "full stack developer India",
      "hire developer India",
      "freelance developer India",
    ],
  },
  {
    id: "freelance",
    path: "/hire-freelance-full-stack-developer",
    label: "Hire a Freelance Full-Stack Developer",
    eyebrow: "Hire a freelance full-stack developer",
    title: "Hire a Freelance Full-Stack Developer",
    answerHeading: "How do I hire a freelance full-stack developer?",
    answer: `Email ${email} or use the contact page with a short description of the product, your stack, and the timeline. Rudresh Oza is a freelance full-stack developer in Jaipur, India with ${years} years of experience, working inside client teams from first conversation to production.`,
    intro:
      "A freelance full-stack developer who joins your team and works with you from the first conversation to production. Direct contact details are below.",
    projectIds: ["anchor", "izo-sdwan", "mealboy", "fundflick"],
    areaIds: ["full-stack", "cloud", "data"],
    placeHeading: "How the work runs",
    placeParagraphs: [
      "Rudresh works inside the client's team rather than handing over a spec at the end: from the first conversation to production, across the front end, back end, and cloud.",
      `He works from ${profile.location} on ${profile.timezone} and has delivered for clients in the United States, the United Kingdom, Europe, China, Australia, and India. Rates and terms are agreed per project; there is no public price list, so contact him for a quote.`,
    ],
    faqs: [
      {
        question:
          "How do I hire Rudresh Oza as a freelance full-stack developer?",
        answer: `Email ${email} or use the contact form, and include the product, your stack, and the timeline. The contact form opens a pre-filled email draft; nothing is sent until you send it.`,
      },
      {
        question: "How much does a freelance full-stack developer cost?",
        answer:
          "Rates and engagement terms are agreed per project. There is no public price list, so share the scope and timeline to get a quote.",
      },
      {
        question: "What can a freelance full-stack developer build for me?",
        answer: `${stack.description} Case studies on the Projects page show finished work.`,
      },
      {
        question: "Which time zone and countries does Rudresh work with?",
        answer: `He works on ${profile.timezone} from ${profile.location}, and client work has spanned the United States, the United Kingdom, Europe, China, Australia, and India.`,
      },
      {
        question: "Does Rudresh offer full-stack training as well?",
        answer: `Yes. He has trained ${students}+ students and professionals, and the ${fullStackCourse.title} course runs online or on-site.`,
      },
      contactFaq,
    ],
    keywords: [
      "freelance",
      "freelancer",
      "hire",
      "contract developer",
      "full stack developer contact",
    ],
  },
];

export const getLanding = (id: LandingId) =>
  landingPages.find((page) => page.id === id)!;
export const landingProjects = (page: LandingPage) =>
  page.projectIds.map((id) => projects.find((project) => project.id === id)!);
export const landingAreas = (page: LandingPage) =>
  page.areaIds.map((id) => {
    const area = featuredAreas.find((entry) => entry.id === id)!;
    return {
      ...area,
      skillNames: area.skills.map(
        (skillId) => skills.find((skill) => skill.id === skillId)!.name,
      ),
    };
  });
export const landingCoursePath = coursePath("full-stack");
