// Search landing pages for the hiring searches people type with a place or an engagement in them
// ("full stack developer in Rajasthan", "hire a freelance full-stack developer", "... in India").
// Browser-safe and asset-free so the SEO module, sitemap, llms.txt, and navigation can import it.
// Every claim restates data already on the site (profile, client geography, projects, courses); no rates,
// client names, reviews, or credentials are added. These pages are English-only: they canonicalize to the
// English URL and are marked lang="en" inside translated chrome.
import { clientCountries } from "./client-countries";
import { list, type Faq } from "./faq";
import { achievements, experience, profile, projects } from "./portfolio";
import { featuredAreas, skills } from "./skills";
import { courses, coursePath } from "./training";
import type { Locale } from "./i18n";

export type LandingId =
  | "jaipur"
  | "rajasthan"
  | "india"
  | "freelance"
  | "mobile"
  | "mobile-jaipur"
  | "gujarat"
  | "karnataka"
  | "indore"
  | MarketId;
export type LandingPath =
  | "/freelance-developer-jaipur"
  | "/full-stack-developer-rajasthan"
  | "/full-stack-developer-india"
  | "/hire-freelance-full-stack-developer"
  | "/mobile-app-developer"
  | "/mobile-app-developer-jaipur"
  | "/full-stack-developer-gujarat"
  | "/full-stack-developer-karnataka"
  | "/full-stack-developer-indore"
  | `/hire-remote-developer-${MarketId}`;
export type MarketId =
  | "usa"
  | "uk"
  | "europe"
  | "australia"
  | "new-zealand"
  | "japan"
  | "singapore"
  | "malaysia";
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
  // A state or region page; these are grouped in the footer and kept out of the other pages' related links.
  region?: boolean;
  // The occupation named in structured data, and where it is practised.
  occupation: string;
  places: { type: "AdministrativeArea" | "City" | "Country"; name: string }[];
  // Project ids shown as proof, then the featured skill areas (or, for pages without a matching area, skills).
  projectIds: string[];
  areaIds: string[];
  skillIds?: string[];
  // Where the work happens: a heading and short paragraphs (all restating profile data).
  placeHeading: string;
  placeParagraphs: string[];
  faqs: Faq[];
  keywords: string[];
  // Languages the site's translated pages are published in that readers in this market use, linked from the page.
  languages?: Locale[];
};

// Client cities in India from the client-geography data; the globe on Home draws the same list.
const indianCities = clientCountries
  .filter((country) => country.code.startsWith("IN-"))
  .map((country) => country.name.replace(", India", ""));
const rajasthanCities = indianCities.filter(
  (city) => city === "Jaipur" || city === "Jodhpur",
);
const stack = featuredAreas.find((area) => area.id === "full-stack")!;
// The freelance FDE role in the experience data, and the month it started.
const freelanceFde = experience.find((entry) => entry.id === "freelance-fde")!;
const fdeSince = freelanceFde.date.split(" — ")[0]!;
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

const regionPage = (region: {
  id: "gujarat" | "karnataka" | "indore";
  path: LandingPath;
  state: string;
  city: string;
}): LandingPage => {
  const { state, city } = region;
  const inState = city === "Indore" ? "Indore, Madhya Pradesh" : `${state}`;
  return {
    id: region.id,
    region: true,
    path: region.path,
    label: `Developer in ${city === "Indore" ? "Indore" : state}`,
    eyebrow: `Full-stack, mobile and FDE developer in ${inState}`,
    title: `Full-Stack, Mobile & FDE Developer in ${city === "Indore" ? "Indore" : state}`,
    answerHeading: `Who can I hire for full-stack, mobile or FDE work in ${inState}?`,
    answer: `Rudresh Oza is a freelance full-stack developer, React Native mobile app developer, and Forward Deployed Engineer based in Jaipur, India, with ${years} years of experience. He works remotely with businesses in ${inState} on the same time zone, and client work has included ${city}.`,
    intro: `One developer for web apps, iOS and Android apps, and GenAI or cloud platforms, working with teams in ${inState}. Contact details are at the bottom of this page.`,
    occupation: "Full-Stack Developer",
    places: [
      {
        type: "AdministrativeArea",
        name: city === "Indore" ? "Madhya Pradesh" : state,
      },
      { type: "City", name: city },
    ],
    projectIds: ["anchor", "death-portal", "music-ai", "fundflick"],
    areaIds: ["full-stack", "genai", "cloud"],
    placeHeading: `Working with teams in ${inState}`,
    placeParagraphs: [
      `Client work has included ${city}. Rudresh works from ${profile.location} on ${profile.timezone}, the same time zone as ${inState}, so calls and reviews happen during your working day.`,
      "The work runs remotely, from the first conversation to production: web front ends and back ends, React Native apps for iOS and Android, and GenAI agents and cloud platforms. He is available on-site in Jaipur.",
    ],
    faqs: [
      {
        question: `Is there a freelance full-stack developer for businesses in ${inState}?`,
        answer: `Yes. Rudresh Oza is a freelance full-stack developer in ${profile.location} with ${years} years of experience, working remotely with teams in ${inState} and elsewhere in India.`,
      },
      {
        question: `Can Rudresh work as a mobile developer or Forward Deployed Engineer for a company in ${inState}?`,
        answer:
          "Yes. He builds iOS and Android apps in React Native, and works as a Forward Deployed Engineer building GenAI agents and cloud platforms inside client teams.",
      },
      {
        question: `Has Rudresh worked with clients in ${city}?`,
        answer: `Yes. Client work has included ${city}, alongside ${list(indianCities.filter((name) => name !== city).slice(0, 4))} and clients abroad.`,
      },
      {
        question: "Which time zone does Rudresh work in?",
        answer: `${profile.timezone}, the same as the rest of India, so overlap with teams in ${inState} covers the whole working day.`,
      },
      contactFaq,
    ],
    keywords: [
      state,
      city,
      `developer in ${city}`,
      `full stack developer ${city}`,
      `mobile app developer ${city}`,
      `FDE ${city}`,
    ],
  };
};

// International market pages: the English searches companies abroad type ("hire remote GenAI developer UK",
// "forward deployed engineer Singapore"). Each states the real time difference from India and claims client work
// only where the client-geography data holds it; elsewhere it says so plainly.
type Market = {
  id: MarketId;
  // Name as it reads mid-sentence ("the United Kingdom") and the short form for titles ("UK").
  name: string;
  short: string;
  // "UK teams", "teams in Japan": how the title addresses the reader.
  teams: string;
  heading: string;
  countries: string[];
  // Client-country codes from the client-geography data; empty when there has been no client work there yet.
  clientCodes: string[];
  // Time zones as minutes from UTC, with the daylight-saving offset where the zone has one.
  zones: { name: string; standard: number; daylight?: number }[];
  languages?: Locale[];
  keywords: string[];
};
const istOffset = 330;
const duration = (minutes: number) => {
  const hours = Math.floor(Math.abs(minutes) / 60);
  const rest = Math.abs(minutes) % 60;
  return [
    hours ? `${hours} hour${hours === 1 ? "" : "s"}` : "",
    rest ? `${rest} minutes` : "",
  ]
    .filter(Boolean)
    .join(" ");
};
// "India Standard Time is 5 hours 30 minutes ahead of UK time (4 hours 30 minutes in summer)".
const zoneGap = (zone: Market["zones"][number]) => {
  const gap = istOffset - zone.standard;
  const side = gap > 0 ? "ahead of" : "behind";
  const summer =
    zone.daylight === undefined
      ? ""
      : ` (${duration(istOffset - zone.daylight)} while ${zone.name} is on daylight saving time)`;
  return `${duration(gap)} ${side} ${zone.name}${summer}`;
};
const clientNames = (codes: string[]) =>
  codes.map((code) => clientCountries.find((c) => c.code === code)!.name);
const allClientCountries = clientCountries
  .filter((country) => !country.code.startsWith("IN-"))
  .map((country): string => country.name)
  .concat("India");

const marketPage = (market: Market): LandingPage => {
  const clients = clientNames(market.clientCodes);
  const clientLine = clients.length
    ? `Client work has included ${list(clients.map((name) => (name.startsWith("United") ? `the ${name}` : name)))}.`
    : `There has been no client work in ${market.name} yet; client work so far has spanned ${list(allClientCountries.map((name) => (name.startsWith("United") ? `the ${name}` : name)))}.`;
  const gaps = market.zones.map(
    (zone) => `India Standard Time is ${zoneGap(zone)}`,
  );
  return {
    id: market.id,
    region: true,
    path: `/hire-remote-developer-${market.id}`,
    label: `Remote developer for ${market.short}`,
    eyebrow: `Hire a remote developer for ${market.teams}`,
    title: `Remote FDE, GenAI & Full-Stack Developer for ${market.heading}`,
    answerHeading: `Can ${market.teams} hire Rudresh Oza remotely?`,
    answer: `Yes. Rudresh Oza is a Forward Deployed Engineer (FDE), GenAI developer, and full-stack developer with ${years} years of experience, open to international remote work from ${profile.location}. He builds LangGraph agents, React and Next.js apps, Node.js and FastAPI services, and Azure and AWS platforms for teams in ${market.name}.`,
    intro: `One remote engineer for the AI agent, the web or mobile app around it, and the cloud it runs on, working inside your team from Jaipur, India. Contact details are at the bottom of this page.`,
    occupation: "Forward Deployed Engineer",
    places: market.countries.map((name) => ({ type: "Country", name })),
    projectIds: ["music-ai", "supply-chain", "anchor", "death-portal"],
    areaIds: ["genai", "full-stack", "cloud"],
    placeHeading: `Working with ${market.teams} from India`,
    placeParagraphs: [
      `${gaps.join(". ")}. Meeting times and working-hour overlap are agreed per project.`,
      clientLine,
      "The work runs remotely, from the first conversation to production: GenAI agents and LLM workflows, web front ends and back ends, React Native apps for iOS and Android, and Azure or AWS cloud platforms.",
    ],
    faqs: [
      {
        question: `Can a company in ${market.name} hire Rudresh Oza remotely?`,
        answer: `Yes. Rudresh is open to international remote opportunities and works from ${profile.location} on ${profile.timezone}. ${clientLine}`,
      },
      {
        question: `What is the time difference between India and ${market.name}?`,
        answer: `${gaps.join(". ")}.`,
      },
      {
        question: `Can Rudresh work as a Forward Deployed Engineer or GenAI developer for a team in ${market.name}?`,
        answer:
          "Yes. As a Forward Deployed Engineer he joins the client's team and builds GenAI agents with LangChain and LangGraph, the full-stack app around them, and the cloud platform they run on. He also builds iOS and Android apps in React Native.",
      },
      ...(market.languages?.length
        ? [
            {
              question: "Is this site available in a local language?",
              answer:
                "Yes. The home, about, contact, projects, and hire pages are also published in the languages linked on this page, translated with AI assistance. Case studies stay in English.",
            },
          ]
        : []),
      contactFaq,
    ],
    keywords: market.keywords,
    ...(market.languages ? { languages: market.languages } : {}),
  };
};
const markets: Market[] = [
  {
    id: "usa",
    name: "the United States",
    short: "the US",
    teams: "US teams",
    heading: "US Teams",
    countries: ["United States"],
    clientCodes: ["US"],
    zones: [
      { name: "US Eastern Time", standard: -300, daylight: -240 },
      { name: "US Pacific Time", standard: -480, daylight: -420 },
    ],
    keywords: ["USA", "United States", "US", "America", "remote developer USA"],
  },
  {
    id: "uk",
    name: "the United Kingdom",
    short: "the UK",
    teams: "UK teams",
    heading: "UK Teams",
    countries: ["United Kingdom"],
    clientCodes: ["UK"],
    zones: [{ name: "UK time", standard: 0, daylight: 60 }],
    keywords: [
      "UK",
      "United Kingdom",
      "London",
      "Britain",
      "remote developer UK",
    ],
  },
  {
    id: "europe",
    name: "Europe",
    short: "Europe",
    teams: "European teams",
    heading: "European Teams",
    countries: [
      "Germany",
      "Switzerland",
      "Sweden",
      "France",
      "Netherlands",
      "Spain",
      "Italy",
    ],
    clientCodes: ["DE", "CH", "SE"],
    zones: [{ name: "Central European Time", standard: 60, daylight: 120 }],
    languages: ["de", "fr", "es", "it", "nl", "sv"],
    keywords: [
      "Europe",
      "EU",
      "Germany",
      "Switzerland",
      "Sweden",
      "Netherlands",
      "remote developer Europe",
    ],
  },
  {
    id: "australia",
    name: "Australia",
    short: "Australia",
    teams: "Australian teams",
    heading: "Australian Teams",
    countries: ["Australia"],
    clientCodes: ["AU"],
    zones: [
      {
        name: "Australian Eastern Time (Sydney)",
        standard: 600,
        daylight: 660,
      },
    ],
    keywords: [
      "Australia",
      "Sydney",
      "Melbourne",
      "remote developer Australia",
    ],
  },
  {
    id: "new-zealand",
    name: "New Zealand",
    short: "New Zealand",
    teams: "New Zealand teams",
    heading: "New Zealand Teams",
    countries: ["New Zealand"],
    clientCodes: ["NZ"],
    zones: [{ name: "New Zealand Time", standard: 720, daylight: 780 }],
    keywords: [
      "New Zealand",
      "NZ",
      "Auckland",
      "Wellington",
      "remote developer New Zealand",
    ],
  },
  {
    id: "japan",
    name: "Japan",
    short: "Japan",
    teams: "teams in Japan",
    heading: "Teams in Japan",
    countries: ["Japan"],
    clientCodes: [],
    zones: [{ name: "Japan Standard Time", standard: 540 }],
    languages: ["ja"],
    keywords: ["Japan", "Tokyo", "日本", "remote developer Japan"],
  },
  {
    id: "singapore",
    name: "Singapore",
    short: "Singapore",
    teams: "Singapore teams",
    heading: "Singapore Teams",
    countries: ["Singapore"],
    clientCodes: ["SG"],
    zones: [{ name: "Singapore Time", standard: 480 }],
    languages: ["zh", "ms"],
    keywords: ["Singapore", "SG", "remote developer Singapore"],
  },
  {
    id: "malaysia",
    name: "Malaysia",
    short: "Malaysia",
    teams: "Malaysian teams",
    heading: "Malaysian Teams",
    countries: ["Malaysia"],
    clientCodes: [],
    zones: [{ name: "Malaysia Time", standard: 480 }],
    languages: ["ms", "zh"],
    keywords: ["Malaysia", "Kuala Lumpur", "MY", "remote developer Malaysia"],
  },
];

export const landingPages: LandingPage[] = [
  {
    // The combined local search: "freelance FDE / GenAI / full-stack developer in Jaipur".
    id: "jaipur",
    path: "/freelance-developer-jaipur",
    label: "Freelance FDE, GenAI & Full-Stack Developer in Jaipur",
    eyebrow: "Freelance developer in Jaipur",
    title: "Freelance FDE, GenAI & Full-Stack Developer in Jaipur",
    answerHeading:
      "Is there a freelance FDE, GenAI and full-stack developer in Jaipur?",
    answer: `Yes. Rudresh Oza is a freelance Forward Deployed Engineer (FDE), GenAI developer, and full-stack developer based in Jaipur, Rajasthan, with ${years} years of experience. He builds LangGraph agents with RAG, React and Next.js apps, Node.js and FastAPI services, and Azure and AWS platforms, on-site in Jaipur or remotely.`,
    intro:
      "One engineer in Jaipur for the AI agent, the web app around it, and the cloud it runs on, working inside your team. Contact details are at the bottom of this page.",
    occupation: "Forward Deployed Engineer",
    places: [
      { type: "AdministrativeArea", name: "Rajasthan" },
      { type: "City", name: "Jaipur" },
    ],
    projectIds: ["music-ai", "supply-chain", "fundflick", "anchor"],
    areaIds: ["genai", "full-stack", "cloud"],
    placeHeading: "Freelancing from Jaipur",
    placeParagraphs: [
      `Since ${fdeSince}, Rudresh has worked from ${profile.location} as a freelance Forward Deployed Engineer, building LLM workflows, LangChain and LangGraph agents, and FastAPI services inside client teams.`,
      `He is available on-site in Jaipur and works on ${profile.timezone} with teams elsewhere in Rajasthan, across India, and in the United States, the United Kingdom, Europe, China, Singapore, Australia, and New Zealand.`,
      "Jaipur client work includes the Fund Flick lending operations suite and the website for Maitrii Infotech, a Jaipur-based custom software studio.",
    ],
    faqs: [
      {
        question:
          "Is there a freelance Forward Deployed Engineer (FDE) in Jaipur?",
        answer: `Yes. Rudresh Oza has worked as a freelance Forward Deployed Engineer from Jaipur since ${fdeSince}. He joins the client's team and builds GenAI agents, APIs, and cloud platforms from the first conversation to production.`,
      },
      {
        question: "Can I hire a GenAI developer in Jaipur?",
        answer:
          "Yes. Rudresh builds LangChain and LangGraph agents with memory, checkpointing, structured outputs, and RAG, traced in LangSmith and Langfuse. The AI Agent Platform for Pollstar is one case study.",
      },
      {
        question: "Is there a freelance full-stack developer in Jaipur?",
        answer: `Yes. Rudresh builds the front end, back end, and cloud setup of a product with ${list(stackNames)}, hosted on Azure or AWS.`,
      },
      {
        question: "Does Rudresh work on-site in Jaipur or only remotely?",
        answer:
          "Both. He is available on-site in Jaipur and works remotely with teams elsewhere in Rajasthan, across India, and abroad.",
      },
      {
        question: "Has Rudresh worked with clients in Jaipur?",
        answer:
          "Yes. The Fund Flick lending operations suite and the Maitrii Infotech website were both built with Maitrii Infotech, a Jaipur-based software studio.",
      },
      contactFaq,
    ],
    keywords: [
      "Jaipur",
      "freelance developer Jaipur",
      "freelancer Jaipur",
      "FDE Jaipur",
      "Forward Deployed Engineer Jaipur",
      "GenAI developer Jaipur",
      "AI developer Jaipur",
      "LangGraph developer Jaipur",
      "full stack developer Jaipur",
    ],
  },
  {
    id: "rajasthan",
    region: true,
    path: "/full-stack-developer-rajasthan",
    label: "Full-Stack Developer in Rajasthan",
    eyebrow: "Full-stack developer in Rajasthan",
    title: "Full-Stack Developer in Rajasthan (Jaipur)",
    answerHeading: "Who is a full-stack developer I can hire in Rajasthan?",
    answer: `Rudresh Oza is a freelance full-stack developer based in Jaipur, Rajasthan, with ${years} years of professional experience in React, Next.js, Node.js, FastAPI, and Azure and AWS cloud platforms. He works on-site in Jaipur and remotely with teams across Rajasthan, India, and abroad.`,
    intro:
      "Web apps, internal dashboards, booking and payment flows, and AI features, built end to end from Jaipur. Contact details are at the bottom of this page.",
    occupation: "Full-Stack Developer",
    places: [
      { type: "AdministrativeArea", name: "Rajasthan" },
      { type: "City", name: "Jaipur" },
    ],
    projectIds: ["anchor", "izo-sdwan", "mealboy", "maitrii-infotech"],
    areaIds: ["full-stack", "cloud", "data"],
    placeHeading: "Based in Jaipur, working across Rajasthan",
    placeParagraphs: [
      `Rudresh works from ${profile.location} on ${profile.timezone}. Client work has included ${list(rajasthanCities)} in Rajasthan, and he is available on-site in Jaipur.`,
      "For teams elsewhere in Rajasthan, such as Udaipur, Kota, Ajmer, or Bikaner, work runs remotely, the same way he has worked with clients in the United States, the United Kingdom, Europe, China, Singapore, Australia, and New Zealand.",
      "Besides full-stack development, Rudresh works as a React Native mobile app developer and as a Forward Deployed Engineer building GenAI agents and cloud platforms inside client teams.",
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
        question:
          "Does Rudresh also work as a mobile developer or Forward Deployed Engineer in Rajasthan?",
        answer:
          "Yes. He builds iOS and Android apps in React Native, and works as a Forward Deployed Engineer on GenAI agents and cloud platforms. He is available on-site in Jaipur and remotely elsewhere in Rajasthan.",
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
    label: "Freelance Full-Stack Developer in India",
    eyebrow: "Freelance full-stack developer in India",
    title: "Hire a Freelance Full-Stack Developer in India",
    answerHeading: "Where can I hire a full-stack developer in India?",
    answer: `Rudresh Oza is a full-stack developer in Jaipur, India, available as a freelancer with ${years} years of experience. He builds React and Next.js interfaces, Node.js and FastAPI services, and Azure and AWS platforms, and has delivered for clients in ${list(indianCities.slice(0, 4))} and abroad.`,
    intro:
      "A Jaipur-based freelance full-stack developer for Indian startups, agencies, and product teams, and for companies hiring from outside India.",
    occupation: "Full-Stack Developer",
    places: [{ type: "Country", name: "India" }],
    projectIds: ["anchor", "izo-sdwan", "mealboy", "fundflick"],
    areaIds: ["full-stack", "cloud", "data"],
    placeHeading: "Clients across India",
    placeParagraphs: [
      `Client work has been delivered for businesses in ${list(indianCities)}. Rudresh works on ${profile.timezone} and is available on-site in Jaipur.`,
      "Teams outside India work with him the same way: remotely, from the first conversation to production. Client work has spanned the United States, the United Kingdom, Europe, China, Singapore, Australia, and New Zealand.",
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
          "Yes. Client work has spanned the United States, the United Kingdom, Germany, Switzerland, Sweden, China, Singapore, Australia, New Zealand, and India.",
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
    occupation: "Full-Stack Developer",
    places: [{ type: "Country", name: "India" }],
    projectIds: ["anchor", "izo-sdwan", "mealboy", "fundflick"],
    areaIds: ["full-stack", "cloud", "data"],
    placeHeading: "How the work runs",
    placeParagraphs: [
      "Rudresh works inside the client's team rather than handing over a spec at the end: from the first conversation to production, across the front end, back end, and cloud.",
      `He works from ${profile.location} on ${profile.timezone} and has delivered for clients in the United States, the United Kingdom, Europe, China, Singapore, Australia, New Zealand, and India. Rates and terms are agreed per project; there is no public price list, so contact him for a quote.`,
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
        answer: `He works on ${profile.timezone} from ${profile.location}, and client work has spanned the United States, the United Kingdom, Europe, China, Singapore, Australia, New Zealand, and India.`,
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
  {
    id: "mobile",
    path: "/mobile-app-developer",
    label: "Mobile App Developer (iOS & Android)",
    eyebrow: "Hire a mobile app developer",
    title: "React Native Mobile App Developer for Hire",
    answerHeading: "Who can build my iOS and Android app?",
    answer: `Rudresh Oza is a freelance mobile app developer in Jaipur, India with ${years} years of professional experience. He builds iOS and Android apps in React Native from one codebase, with Node.js, GraphQL, and Python backends on AWS, and has shipped apps to Google Play.`,
    intro:
      "Cross-platform mobile apps with their backends, from a single React Native codebase. Four mobile projects are summarised below, and contact details are at the bottom of this page.",
    occupation: "Mobile App Developer",
    places: [{ type: "Country", name: "India" }],
    projectIds: ["death-portal", "plant-health", "fundflick", "tareek"],
    areaIds: [],
    skillIds: [
      "react-native",
      "node",
      "graphql",
      "lambda",
      "fastapi",
      "mongodb",
    ],
    placeHeading: "Mobile apps, end to end",
    placeParagraphs: [
      "The mobile work covers the app and the services behind it: a React Native client, APIs in Node.js or Python, a database, cloud hosting on AWS, and monitoring.",
      `Rudresh works from ${profile.location} on ${profile.timezone}, is available on-site in Jaipur, and works remotely with clients in India and abroad.`,
    ],
    faqs: [
      {
        question: "Can Rudresh build one app for both iOS and Android?",
        answer:
          "Yes. Death Portal is an iOS and Android app built from a single React Native codebase, and the Tareek dating app was delivered for iOS, Android, and the web.",
      },
      {
        question: "Has Rudresh shipped apps to Google Play?",
        answer:
          "Yes. Genie AI, the Plant Health Advisor for Hydro Farm Technologies, and the Fund Flick field app are both listed on Google Play.",
      },
      {
        question: "Can a mobile app include AI features?",
        answer:
          "Yes. In Plant Health Advisor a TensorFlow Lite model runs on the device to detect plant deficiencies from photos. Fund Flick pairs its field app with LangGraph agents on the web platform.",
      },
      {
        question: "What backend does a mobile app need?",
        answer:
          "The mobile projects use Node.js GraphQL APIs on AWS Lambda with MongoDB, or Python APIs, with documents in Amazon S3 and monitoring in CloudWatch and Datadog.",
      },
      contactFaq,
    ],
    keywords: [
      "mobile developer",
      "mobile app developer",
      "React Native",
      "iOS",
      "Android",
      "app developer",
    ],
  },
  {
    id: "mobile-jaipur",
    path: "/mobile-app-developer-jaipur",
    label: "Mobile App Developer in Jaipur",
    eyebrow: "Mobile app developer in Jaipur",
    title: "Mobile App Developer in Jaipur (iOS & Android)",
    answerHeading: "Is there a mobile app developer in Jaipur I can hire?",
    answer: `Yes. Rudresh Oza is a freelance mobile app developer based in Jaipur, Rajasthan, building iOS and Android apps in React Native with ${years} years of experience. He is available on-site in Jaipur and remotely for businesses elsewhere in Rajasthan and India.`,
    intro:
      "A Jaipur-based React Native developer for startups and businesses that want an iOS and Android app with a working backend.",
    occupation: "Mobile App Developer",
    places: [
      { type: "AdministrativeArea", name: "Rajasthan" },
      { type: "City", name: "Jaipur" },
    ],
    projectIds: ["death-portal", "plant-health", "fundflick", "tareek"],
    areaIds: [],
    skillIds: [
      "react-native",
      "node",
      "graphql",
      "lambda",
      "fastapi",
      "mongodb",
    ],
    placeHeading: "Based in Jaipur",
    placeParagraphs: [
      `Rudresh works from ${profile.location} on ${profile.timezone}. One of the mobile projects, the Fund Flick field app, was built with Maitrii Infotech, a Jaipur-based software studio.`,
      "He is available on-site in Jaipur. For businesses elsewhere in Rajasthan, such as Jodhpur or Udaipur, the work runs remotely.",
    ],
    faqs: [
      {
        question: "Is there a freelance mobile app developer in Jaipur?",
        answer: `Yes. Rudresh Oza is a freelance developer in ${profile.location} who builds iOS and Android apps in React Native, with the backend and cloud setup included.`,
      },
      {
        question: "Can he work on-site in Jaipur?",
        answer:
          "Yes. He is available on-site in Jaipur and works remotely with teams elsewhere in Rajasthan, India, and abroad.",
      },
      {
        question: "Which mobile apps has he built?",
        answer:
          "Death Portal (iOS and Android, React Native), Genie AI plant health advisor (Android, on-device TensorFlow Lite), the Fund Flick field app for lending teams (Android), and the Tareek dating app (iOS, Android, and web).",
      },
      contactFaq,
    ],
    keywords: [
      "mobile app developer Jaipur",
      "React Native developer Jaipur",
      "app developer Rajasthan",
      "Android developer Jaipur",
    ],
  },
  regionPage({
    id: "gujarat",
    path: "/full-stack-developer-gujarat",
    state: "Gujarat",
    city: "Ahmedabad",
  }),
  regionPage({
    id: "karnataka",
    path: "/full-stack-developer-karnataka",
    state: "Karnataka",
    city: "Bangalore",
  }),
  regionPage({
    id: "indore",
    path: "/full-stack-developer-indore",
    state: "Madhya Pradesh",
    city: "Indore",
  }),
  ...markets.map(marketPage),
];

export const getLanding = (id: LandingId) =>
  landingPages.find((page) => page.id === id)!;
export const landingProjects = (page: LandingPage) =>
  page.projectIds.map((id) => projects.find((project) => project.id === id)!);
export const landingSkills = (page: LandingPage) =>
  (page.skillIds ?? []).map((id) => skills.find((skill) => skill.id === id)!);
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
