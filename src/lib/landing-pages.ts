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
  | "remote"
  | RegionId;
// Markets with a page of their own: each has at least one project delivered for a client there.
export type RegionId =
  "uk" | "europe" | "china" | "australia" | "new-zealand" | "canada";
export type LandingPath =
  | "/freelance-developer-jaipur"
  | "/full-stack-developer-rajasthan"
  | "/full-stack-developer-india"
  | "/hire-freelance-full-stack-developer"
  | "/mobile-app-developer"
  | "/mobile-app-developer-jaipur"
  | "/hire-remote-developer"
  | `/hire-remote-developer-${RegionId}`;
// A market on the remote-hiring page: where India Standard Time sits against its time zones ("5 hours 30 minutes
// ahead"), and whether client work has been delivered there.
export type TimeZoneRow = {
  id: string;
  market: string;
  zones: { name: string; standard: string; daylight?: string }[];
  clientWork: string;
  // The market's own page, when a project was delivered for a client there.
  path?: LandingPath;
};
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
  // The remote-hiring page's table of markets, shown under the place paragraphs.
  timeZones?: TimeZoneRow[];
  // A region page's own substance: the projects delivered for clients in that market, each with the line that
  // says who it was for. Only region pages have it, and no two region pages show the same set.
  clientWork?: { heading: string; items: { projectId: string; for: string }[] };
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

// International markets for the remote-hiring page: the places companies abroad search from ("hire remote GenAI
// developer UK", "forward deployed engineer Singapore"). Each row states the real time difference from India and
// claims client work only where the client-geography data holds it; elsewhere it says so plainly.
type Market = {
  // Anchor on the remote-hiring page (#usa), which a retired per-country URL redirects to, and the suffix
  // of the market's own page when it has one.
  id: string;
  // Name as it reads mid-sentence ("the United Kingdom").
  name: string;
  countries: string[];
  // Client-country codes from the client-geography data; empty when there has been no client work there yet.
  clientCodes: string[];
  // Case studies delivered for clients in this market, as Rudresh confirmed them. A market with work here
  // gets its own region page; a market without it stays a row on the remote-hiring page.
  work?: string[];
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
// "5 hours 30 minutes ahead": where India Standard Time sits against a UTC offset.
const gapFrom = (offset: number) =>
  `${duration(istOffset - offset)} ${istOffset > offset ? "ahead" : "behind"}`;
const clientNames = (codes: string[]) =>
  codes.map((code) => clientCountries.find((c) => c.code === code)!.name);
const withArticle = (name: string) =>
  name.startsWith("United") ? `the ${name}` : name;

const markets: Market[] = [
  {
    id: "usa",
    name: "the United States",
    countries: ["United States"],
    clientCodes: ["US"],
    zones: [
      { name: "US Eastern Time", standard: -300, daylight: -240 },
      { name: "US Pacific Time", standard: -480, daylight: -420 },
    ],
    keywords: ["USA", "United States", "US", "America", "remote developer USA"],
  },
  {
    // Not in the client-geography data: the claim rests on the Tareek case study, built for the Canadian market.
    id: "canada",
    name: "Canada",
    countries: ["Canada"],
    clientCodes: [],
    work: ["tareek"],
    zones: [
      { name: "Eastern Time (Toronto)", standard: -300, daylight: -240 },
      { name: "Pacific Time (Vancouver)", standard: -480, daylight: -420 },
    ],
    keywords: [
      "Canada",
      "Toronto",
      "Vancouver",
      "freelance developer Canada",
      "remote developer Canada",
    ],
  },
  {
    id: "uk",
    name: "the United Kingdom",
    countries: ["United Kingdom"],
    clientCodes: ["UK"],
    work: ["music-ai", "anchor"],
    zones: [{ name: "UK time", standard: 0, daylight: 60 }],
    keywords: [
      "UK",
      "United Kingdom",
      "London",
      "Britain",
      "freelance developer UK",
      "remote developer UK",
    ],
  },
  {
    id: "europe",
    name: "Europe",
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
    work: ["supply-chain", "mealboy"],
    zones: [{ name: "Central European Time", standard: 60, daylight: 120 }],
    languages: ["de", "fr", "es", "it", "nl", "sv"],
    keywords: [
      "Europe",
      "EU",
      "Germany",
      "Switzerland",
      "Sweden",
      "Netherlands",
      "freelance developer Germany",
      "freelance developer Europe",
      "remote developer Europe",
    ],
  },
  {
    id: "china",
    name: "China",
    countries: ["China"],
    clientCodes: ["CN"],
    work: ["supply-chain"],
    zones: [{ name: "China Standard Time", standard: 480 }],
    languages: ["zh"],
    keywords: ["China", "freelance developer China", "remote developer China"],
  },
  {
    id: "singapore",
    name: "Singapore",
    countries: ["Singapore"],
    clientCodes: ["SG"],
    zones: [{ name: "Singapore Time", standard: 480 }],
    languages: ["zh", "ms"],
    keywords: ["Singapore", "SG", "remote developer Singapore"],
  },
  {
    id: "malaysia",
    name: "Malaysia",
    countries: ["Malaysia"],
    clientCodes: [],
    zones: [{ name: "Malaysia Time", standard: 480 }],
    languages: ["ms", "zh"],
    keywords: ["Malaysia", "Kuala Lumpur", "MY", "remote developer Malaysia"],
  },
  {
    id: "japan",
    name: "Japan",
    countries: ["Japan"],
    clientCodes: [],
    zones: [{ name: "Japan Standard Time", standard: 540 }],
    languages: ["ja"],
    keywords: ["Japan", "Tokyo", "日本", "remote developer Japan"],
  },
  {
    id: "australia",
    name: "Australia",
    countries: ["Australia"],
    clientCodes: ["AU"],
    work: ["death-portal"],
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
      "freelance developer Australia",
      "remote developer Australia",
    ],
  },
  {
    id: "new-zealand",
    name: "New Zealand",
    countries: ["New Zealand"],
    clientCodes: ["NZ"],
    work: ["mealboy"],
    zones: [{ name: "New Zealand Time", standard: 720, daylight: 780 }],
    keywords: [
      "New Zealand",
      "NZ",
      "Auckland",
      "Wellington",
      "freelance developer New Zealand",
      "remote developer New Zealand",
    ],
  },
];

// Countries in a market where client work was delivered: from the client-geography data, or, for a market that
// data does not hold, the market itself when a case study was delivered there.
const marketClients = (market: Market) =>
  market.clientCodes.length
    ? clientNames(market.clientCodes)
    : market.work?.length
      ? market.countries
      : [];
const regionPath = (market: Market) =>
  `/hire-remote-developer-${market.id}` as LandingPath;
// One row for a market in the time-zone table; on the remote-hiring page a market with its own page links to it.
const timeZoneRow = (market: Market, linked: boolean): TimeZoneRow => {
  const clients = marketClients(market);
  return {
    id: market.id,
    market: market.name.replace(/^the /, ""),
    zones: market.zones.map((zone) => ({
      name: zone.name,
      standard: gapFrom(zone.standard),
      ...(zone.daylight === undefined
        ? {}
        : { daylight: gapFrom(zone.daylight) }),
    })),
    clientWork: clients.length ? `Yes: ${list(clients)}` : "Not yet",
    ...(linked && market.work?.length ? { path: regionPath(market) } : {}),
  };
};
const timeZoneRows = markets.map((market) => timeZoneRow(market, true));
const marketsWithClients = markets.filter((m) => marketClients(m).length);
const marketsWithoutClients = markets.filter((m) => !marketClients(m).length);
const clientCountryNames = marketsWithClients
  .flatMap(marketClients)
  .map(withArticle);
// "10 hours 30 minutes ahead of US Eastern Time": the standard-time gap for one zone.
const gapSentence = (zone: Market["zones"][number]) =>
  `${gapFrom(zone.standard)}${istOffset > zone.standard ? " of" : ""} ${zone.name}`;
const zoneGaps = (ids: string[]) =>
  list(
    markets
      .filter((market) => ids.includes(market.id))
      .flatMap((market) => market.zones.map(gapSentence)),
  );
// Client cities the retired state pages named; the India page now answers for them.
const stateCities = ["Ahmedabad", "Bangalore", "Indore"].filter((city) =>
  indianCities.includes(city),
);

// "14:30", or "03:30 the next day": a clock time given as minutes from midnight, which may run past it.
const clock = (minutes: number) => {
  const day = Math.floor(minutes / 1440);
  const inDay = ((minutes % 1440) + 1440) % 1440;
  const time = `${String(Math.floor(inDay / 60)).padStart(2, "0")}:${String(inDay % 60).padStart(2, "0")}`;
  return `${time}${day > 0 ? " the next day" : day < 0 ? " the previous day" : ""}`;
};
// A 09:00 to 17:00 day at a UTC offset, read on an Indian clock. Arithmetic only: it says nothing about hours kept.
const indianHours = (offset: number) =>
  `${clock(540 + istOffset - offset)} to ${clock(1020 + istOffset - offset)}`;
const workingDay = (zone: Market["zones"][number]) =>
  `A 09:00 to 17:00 day on ${zone.name} is ${indianHours(zone.standard)} in India${
    zone.daylight === undefined
      ? ""
      : `, or ${indianHours(zone.daylight)} during daylight saving time`
  }.`;

// Who each region project was for, as Rudresh confirmed it. The line sits beside the project on a region page.
const projectFor: Record<string, string> = {
  "music-ai": "For a client in the United Kingdom",
  anchor: "For a client in the United Kingdom",
  "supply-chain": "For clients in Europe and China",
  mealboy: "For a client based in Switzerland and New Zealand",
  "death-portal": "For a client in Australia",
  tareek: "For the Canadian market",
};

// The hand-written part of a region page. Each page is about the work delivered for that market, so its
// title, answer, and questions differ in substance, not only in the place name; the builder below adds the
// market's time difference, languages, and contact question.
type RegionCopy = {
  id: RegionId;
  // "UK teams": who the page is for, as it reads after "for" and "with".
  teams: string;
  label: string;
  eyebrow: string;
  title: string;
  answerHeading: string;
  // Sentences before the time difference, which the builder appends.
  answer: string;
  intro: string;
  occupation: string;
  workHeading: string;
  // Related case studies shown after the region's own.
  moreProjectIds: string[];
  areaIds: string[];
  skillIds?: string[];
  faqs: Faq[];
};
const regionPage = (copy: RegionCopy): LandingPage => {
  const market = markets.find((entry) => entry.id === copy.id)!;
  const work = market.work!;
  const gaps = market.zones.map(
    (zone) => `India Standard Time is ${gapSentence(zone)}`,
  );
  return {
    id: copy.id,
    path: regionPath(market),
    label: copy.label,
    eyebrow: copy.eyebrow,
    title: copy.title,
    answerHeading: copy.answerHeading,
    answer: `${copy.answer} ${gaps[0]}.`,
    intro: copy.intro,
    occupation: copy.occupation,
    places: market.countries.map((name) => ({ type: "Country", name })),
    projectIds: [...work, ...copy.moreProjectIds],
    areaIds: copy.areaIds,
    ...(copy.skillIds ? { skillIds: copy.skillIds } : {}),
    clientWork: {
      heading: copy.workHeading,
      items: work.map((projectId) => ({
        projectId,
        for: projectFor[projectId]!,
      })),
    },
    placeHeading: `Working with ${copy.teams} from India`,
    placeParagraphs: [
      `Rudresh works from ${profile.location} on ${profile.timezone}. ${gaps.join(". ")}.`,
      `${market.zones.map(workingDay).join(" ")} Meeting times and working-hour overlap are agreed per project.`,
      "The work runs remotely, from the first conversation to production.",
    ],
    timeZones: [timeZoneRow(market, false)],
    faqs: [
      ...copy.faqs,
      {
        question: `What is the time difference between India and ${market.name}?`,
        answer: `${gaps.join(". ")}. ${market.zones.map(workingDay).join(" ")}`,
      },
      contactFaq,
    ],
    keywords: market.keywords,
    ...(market.languages ? { languages: market.languages } : {}),
  };
};
const regionPages: LandingPage[] = (
  [
    {
      id: "uk",
      teams: "UK teams",
      label: "Freelance developer for UK teams",
      eyebrow: "Freelance developer for the United Kingdom",
      title: "Freelance GenAI & Full-Stack Developer for UK Teams",
      answerHeading: "Can a UK team hire Rudresh Oza as a freelance developer?",
      answer: `Yes. Rudresh Oza is a freelance GenAI and full-stack developer with ${years} years of experience who works remotely from ${profile.location} with UK teams. For UK clients he built the AI Agent Platform for a live-entertainment industry publication and worked on Anchor's booking and redemption platform.`,
      intro:
        "Two of the case studies on this site were delivered for clients in the United Kingdom: LangGraph agents for a live-entertainment industry publication, and booking and gift card redemption for a reservations platform. Both are summarised below, and contact details are at the bottom of this page.",
      occupation: "GenAI Developer",
      workHeading: "Delivered for clients in the United Kingdom",
      moreProjectIds: ["supply-chain", "fundflick"],
      areaIds: ["genai", "full-stack"],
      faqs: [
        {
          question: "Which projects has Rudresh delivered for UK clients?",
          answer:
            "Two. The AI Agent Platform for a live-entertainment industry publication, with tool-connected LangGraph agents on Azure. And Anchor's booking and redemption platform, where he built gift card and passes redemption, Manage My Booking, and transfer and split.",
        },
        {
          question:
            "Can a UK company hire a GenAI developer in India for agent work?",
          answer:
            "Yes. On the AI Agent Platform he developed backend APIs and agent workflows with LangChain and LangGraph, integrated Azure AI Foundry models and Azure Cosmos DB, and used LangSmith and Langfuse for tracing, evaluation, prompt monitoring, and cost tracking.",
        },
        {
          question: "Does he also build the product around the agent?",
          answer:
            "Yes. The AI Agent Platform's web interface is built with React, Tailwind CSS, and shadcn. On Anchor he worked on the customer booking journeys in React and the Node.js services behind them, including Algolia city search, AWS SQS messaging, and DynamoDB queries.",
        },
      ],
    },
    {
      id: "europe",
      teams: "European teams",
      label: "Freelance developer for Germany & Europe",
      eyebrow: "Freelance developer for Europe",
      title:
        "Freelance FDE & Full-Stack Developer for Teams in Germany and Europe",
      answerHeading:
        "Can a team in Germany or elsewhere in Europe hire Rudresh Oza as a freelance developer?",
      answer: `Yes. Rudresh Oza is a freelance Forward Deployed Engineer and full-stack developer with ${years} years of experience who works remotely from ${profile.location} with European teams. Client work has included Germany, Switzerland and Sweden: the Supply Chain Digital Twin and the MealBoy ordering platform were both delivered for clients in Europe.`,
      intro:
        "The European work on this site is a supply chain digital twin with an AI route-recommendation agent on AWS, and an online ordering platform for delivery, pickup, and catering. Both are summarised below, and the site's main pages are linked in German, French, Spanish, Italian, Dutch, and Swedish further down.",
      occupation: "Forward Deployed Engineer",
      workHeading: "Delivered for clients in Europe",
      moreProjectIds: ["music-ai", "anchor"],
      areaIds: ["full-stack", "cloud", "genai"],
      faqs: [
        {
          question:
            "Which projects has Rudresh delivered for European clients?",
          answer:
            "The Supply Chain Digital Twin: a Next.js front end, a FastAPI backend on Amazon ECS, an AI route-recommendation agent, and an asynchronous simulation engine on AWS Lambda. And the MealBoy ordering platform, for a client based in Switzerland: a Next.js web app with a Node.js and MongoDB backend.",
        },
        {
          question: "Can a company in Germany hire Rudresh Oza remotely?",
          answer: `Yes. Germany is one of the countries where he has delivered client work, along with Switzerland and Sweden. He works from ${profile.location} on ${profile.timezone}, and the home, about, contact, projects, and hire pages of this site are published in German, translated with AI assistance.`,
        },
        {
          question:
            "What does the Supply Chain Digital Twin run on in the cloud?",
          answer:
            "AWS. The FastAPI service and the Next.js frontend run on Amazon ECS, simulations run on AWS Lambda workers fed by Amazon SQS, data sits in Supabase PostgreSQL and Amazon S3, and access uses RBAC, JWT authentication, and Azure AD SSO.",
        },
      ],
    },
    {
      id: "china",
      teams: "teams in China",
      label: "Freelance developer for teams in China",
      eyebrow: "Freelance developer for China",
      title: "Freelance Full-Stack & Cloud Developer for Teams in China",
      answerHeading:
        "Can a team in China hire Rudresh Oza as a freelance developer?",
      answer: `Yes. Rudresh Oza is a freelance full-stack and cloud developer with ${years} years of experience who works remotely from ${profile.location} with teams in China. The Supply Chain Digital Twin, with AI-assisted route recommendations and what-if simulations on AWS, was delivered for clients in China and Europe.`,
      intro:
        "The work delivered for China on this site is a supply chain digital twin: route recommendations and asynchronous what-if simulations, built as a Next.js front end and a FastAPI backend on AWS. It is summarised below, and the site's main pages are also published in Chinese.",
      occupation: "Full-Stack Developer",
      workHeading: "Delivered for a client in China",
      moreProjectIds: ["fundflick", "izo-sdwan"],
      areaIds: ["cloud", "full-stack"],
      faqs: [
        {
          question: "What has Rudresh built for a client in China?",
          answer:
            "The Supply Chain Digital Twin, delivered for clients in China and Europe. It evaluates supply chain routes, network scenarios, and operational KPIs, with cost models for freight, expedite penalties, SLA violations, and capacity utilization.",
        },
        {
          question: "Which cloud does the supply chain platform run on?",
          answer:
            "AWS. The FastAPI backend and the Next.js frontend are deployed on Amazon ECS, simulations run on AWS Lambda workers fed by Amazon SQS, documents are stored in Amazon S3, and CloudWatch logs and metrics monitor the service.",
        },
        {
          question: "Is this site available in Chinese?",
          answer:
            "Yes. The home, about, contact, projects, and hire pages are published in Chinese, translated with AI assistance. Case studies stay in English.",
        },
      ],
    },
    {
      id: "australia",
      teams: "Australian teams",
      label: "Freelance developer for Australian teams",
      eyebrow: "Freelance developer for Australia",
      title: "Freelance React Native App Developer for Australian Teams",
      answerHeading:
        "Can an Australian team hire Rudresh Oza as a freelance developer?",
      answer: `Yes. Rudresh Oza is a freelance mobile app and full-stack developer with ${years} years of experience who works remotely from ${profile.location} with Australian teams. For a client in Australia he built Death Portal, an iOS and Android app in React Native on a serverless AWS backend.`,
      intro:
        "The Australian work on this site is Death Portal, a mobile app that helps families manage after-death administration, built from one React Native codebase with Node.js GraphQL APIs on AWS Lambda. It is summarised below, and contact details are at the bottom of this page.",
      occupation: "Mobile App Developer",
      workHeading: "Delivered for a client in Australia",
      moreProjectIds: ["plant-health", "tareek", "fundflick"],
      areaIds: [],
      skillIds: ["react-native", "node", "graphql", "lambda", "mongodb", "s3"],
      faqs: [
        {
          question: "What has Rudresh built for an Australian client?",
          answer:
            "Death Portal, a cross-platform mobile app that guides families through the administration that follows a death. He built the iOS and Android app from a single React Native codebase and the Node.js GraphQL APIs behind it.",
        },
        {
          question: "What does the Death Portal backend run on?",
          answer:
            "AWS. The GraphQL APIs run on AWS Lambda with MongoDB persistence, family documents are stored in Amazon S3, the infrastructure is defined with AWS CloudFormation, and the platform is monitored with Amazon CloudWatch and Datadog.",
        },
        {
          question: "Can he build one app for both iOS and Android?",
          answer:
            "Yes. Death Portal runs on iOS and Android from one React Native codebase, and so does the Tareek dating app.",
        },
      ],
    },
    {
      id: "new-zealand",
      teams: "New Zealand teams",
      label: "Freelance developer for New Zealand teams",
      eyebrow: "Freelance developer for New Zealand",
      title: "Freelance Full-Stack Web Developer for New Zealand Teams",
      answerHeading:
        "Can a New Zealand team hire Rudresh Oza as a freelance developer?",
      answer: `Yes. Rudresh Oza is a freelance full-stack developer with ${years} years of experience who works remotely from ${profile.location} with New Zealand teams. For a client based in New Zealand and Switzerland he built the MealBoy ordering platform with Next.js, Node.js, and MongoDB.`,
      intro:
        "The New Zealand work on this site is the MealBoy ordering platform: online ordering for delivery, pickup, and catering, with customer accounts and saved addresses. It is summarised below, and contact details are at the bottom of this page.",
      occupation: "Full-Stack Developer",
      workHeading: "Delivered for a client in New Zealand",
      moreProjectIds: ["anchor", "fundflick", "izo-sdwan"],
      areaIds: ["full-stack"],
      skillIds: ["nextjs", "tailwind", "node", "mongodb"],
      faqs: [
        {
          question: "What has Rudresh built for a New Zealand client?",
          answer:
            "The MealBoy ordering platform, for a client based in New Zealand and Switzerland. Customers order and pay online for delivery or pickup and request catering, with accounts and saved addresses.",
        },
        {
          question: "Which stack did the ordering platform use?",
          answer:
            "Next.js with Tailwind CSS and shadcn for the web app, and a Node.js backend with MongoDB. Authentication covers customer accounts and saved addresses.",
        },
        {
          question:
            "Can a New Zealand company hire him for more than a web platform?",
          answer:
            "Yes. He also builds GenAI agents with LangChain and LangGraph, iOS and Android apps in React Native, and Azure and AWS cloud platforms.",
        },
      ],
    },
    {
      id: "canada",
      teams: "Canadian teams",
      label: "Freelance developer for Canadian teams",
      eyebrow: "Freelance developer for Canada",
      title: "Freelance Mobile & Web App Developer for Canadian Teams",
      answerHeading:
        "Can a Canadian team hire Rudresh Oza as a freelance developer?",
      answer: `Yes. Rudresh Oza is a freelance mobile and web app developer with ${years} years of experience who works remotely from ${profile.location} with Canadian teams. For the Canadian market he built the Tareek dating app: an iOS and Android app in React Native, a React web app, and a Node.js and MongoDB backend.`,
      intro:
        "The Canadian work on this site is Tareek, a dating app with profiles, matching, chat, and push notifications, delivered on iOS, Android, and the web. It is summarised below, and contact details are at the bottom of this page.",
      occupation: "Mobile App Developer",
      workHeading: "Delivered for the Canadian market",
      moreProjectIds: ["death-portal", "plant-health", "fundflick"],
      areaIds: [],
      skillIds: ["react-native", "react", "node", "mongodb"],
      faqs: [
        {
          question: "What has Rudresh built for the Canadian market?",
          answer:
            "Tareek, a dating app. He built the iOS and Android app from one React Native codebase, the web app in React, and the Node.js API they share, with MongoDB as the database.",
        },
        {
          question: "Which features does the Tareek app include?",
          answer:
            "Member profiles with photos, likes and matching where a mutual like becomes a match, in-app chat between matched members, and push notifications for new matches and messages.",
        },
        {
          question:
            "Can one developer cover the mobile app, the web app, and the backend?",
          answer:
            "Yes. On Tareek he developed the whole product: the two clients and the backend they share.",
        },
      ],
    },
  ] satisfies RegionCopy[]
).map(regionPage);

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
          "Yes. Rudresh builds LangChain and LangGraph agents with memory, checkpointing, structured outputs, and RAG, traced in LangSmith and Langfuse. The AI Agent Platform is one case study.",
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
    title: "Freelance Full-Stack Developer in India",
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
        question:
          "Does Rudresh work with businesses in Gujarat, Karnataka, or Madhya Pradesh?",
        answer: `Yes. Client work has included ${list(stateCities)}. He works remotely on ${profile.timezone}, the same time zone as the rest of India, and is available on-site in Jaipur.`,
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
      "Gujarat",
      "Ahmedabad",
      "Karnataka",
      "Bangalore",
      "Indore",
      "Madhya Pradesh",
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
          "Yes. Death Portal is an iOS and Android app built from a single React Native codebase, and the Tareek dating app runs on iOS and Android from one React Native codebase, alongside a React web app.",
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
          "Death Portal (iOS and Android, React Native), Genie AI plant health advisor (Android, on-device TensorFlow Lite), the Fund Flick field app for lending teams (Android), and the Tareek dating app (iOS and Android in React Native, plus a React web app).",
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
  {
    // One page for companies hiring from outside India: every market is a row in its table, and a market
    // with a delivered project links on to its own region page.
    id: "remote",
    path: "/hire-remote-developer",
    label: "Hire a remote developer (worldwide)",
    eyebrow: "Hire a remote developer from India",
    title: "Remote FDE, GenAI & Full-Stack Developer for International Teams",
    answerHeading: "Can a team outside India hire Rudresh Oza remotely?",
    answer: `Yes. Rudresh Oza is a Forward Deployed Engineer (FDE), GenAI developer, and full-stack developer with ${years} years of experience, open to international remote work from ${profile.location}. He builds LangGraph agents, React and Next.js apps, Node.js and FastAPI services, and Azure and AWS platforms for teams in the United States, the United Kingdom, Europe, and Asia-Pacific.`,
    intro:
      "One remote engineer for the AI agent, the web or mobile app around it, and the cloud it runs on, working inside your team from Jaipur, India. Contact details are at the bottom of this page.",
    occupation: "Forward Deployed Engineer",
    places: markets.flatMap((market) =>
      market.countries.map((name) => ({ type: "Country" as const, name })),
    ),
    projectIds: ["music-ai", "supply-chain", "anchor", "death-portal"],
    areaIds: ["genai", "full-stack", "cloud"],
    placeHeading: "Time zones and client work by market",
    placeParagraphs: [
      `Rudresh works from ${profile.location} on ${profile.timezone}. The table shows where India Standard Time sits against each market's working day, and whether client work has been delivered there. Meeting times and working-hour overlap are agreed per project.`,
      `Client work has included ${list([...clientCountryNames, "India"])}. There has been no client work in ${list(marketsWithoutClients.map((m) => m.name))} yet.`,
      "The work runs remotely, from the first conversation to production: GenAI agents and LLM workflows, web front ends and back ends, React Native apps for iOS and Android, and Azure or AWS cloud platforms.",
    ],
    timeZones: timeZoneRows,
    faqs: [
      {
        question: "Can a company outside India hire Rudresh Oza remotely?",
        answer: `Yes. Rudresh is open to international remote opportunities and works from ${profile.location} on ${profile.timezone}. Client work has included ${list(clientCountryNames)}.`,
      },
      {
        question: "What is the time difference between India and my team?",
        answer: `India Standard Time is ${zoneGaps(["usa", "uk", "europe"])}. It is ${zoneGaps(["singapore", "japan", "australia"])}. Daylight saving time shifts the US, UK, European, Australian, and New Zealand figures by an hour; the table on this page lists both.`,
      },
      {
        question:
          "Has Rudresh delivered client work in Japan, Malaysia, or my country?",
        answer: `Client work has included ${list([...clientCountryNames, "India"])}. There has been no client work in ${list(marketsWithoutClients.map((m) => m.name))} yet; remote work is open to teams there and elsewhere.`,
      },
      {
        question:
          "Can Rudresh work as a Forward Deployed Engineer or GenAI developer for a team abroad?",
        answer:
          "Yes. As a Forward Deployed Engineer he joins the client's team and builds GenAI agents with LangChain and LangGraph, the full-stack app around them, and the cloud platform they run on. He also builds iOS and Android apps in React Native.",
      },
      {
        question: "Is this site available in a local language?",
        answer:
          "Yes. The home, about, contact, projects, and hire pages are also published in the languages linked on this page, translated with AI assistance. Case studies stay in English.",
      },
      contactFaq,
    ],
    keywords: [
      "remote developer",
      "hire remote developer",
      "international",
      "worldwide",
      "time zone",
      ...new Set(markets.flatMap((market) => market.keywords)),
    ],
    languages: [
      ...new Set(markets.flatMap((market) => market.languages ?? [])),
    ],
  },
  // One page per market with its own delivered project; every other market is a row on the page above.
  ...regionPages,
];

// Retired landing URLs and where each one moved. GitHub Pages cannot send a 301, so the build writes a
// redirect page at each old URL (see redirectPageHtml in the SEO module).
export const landingRedirects: {
  from: string;
  to: LandingPath;
  hash?: string;
}[] = [
  // Markets without a delivered project of their own; the rest have their page back.
  ...["usa", "japan", "singapore", "malaysia"].map((id) => ({
    from: `/hire-remote-developer-${id}`,
    to: "/hire-remote-developer" as const,
    hash: id,
  })),
  ...["gujarat", "karnataka", "indore"].map((id) => ({
    from: `/full-stack-developer-${id}`,
    to: "/full-stack-developer-india" as const,
  })),
];

export const getLanding = (id: LandingId) =>
  landingPages.find((page) => page.id === id)!;
export const landingProjects = (page: LandingPage) =>
  page.projectIds.map((id) => projects.find((project) => project.id === id)!);
// A region page's delivered projects, each with the line that says who it was for.
export const landingClientWork = (page: LandingPage) =>
  (page.clientWork?.items ?? []).map((item) => ({
    project: projects.find((project) => project.id === item.projectId)!,
    for: item.for,
  }));
export const isRegionPage = (page: LandingPage) => Boolean(page.clientWork);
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
