// Practical guides written for the searches behind the site's hire pages ("what is a forward deployed engineer",
// "how to hire a freelance full-stack developer", "React Native for iOS and Android"). Browser-safe and
// asset-free so the SEO module, sitemap, llms.txt, and the build can read them. Statements about Rudresh's own
// work restate the project data on this site; the rest is general engineering and hiring advice. No prices,
// statistics, or client claims are introduced. Guides are English-only.
import type { Faq } from "./faq";
import { profile } from "./portfolio";

export type GuideSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
};
export type Guide = {
  slug: string;
  path: `/guides/${string}`;
  // Search title (≤60) and description (≤160 and ≥120).
  seoTitle: string;
  description: string;
  title: string;
  eyebrow: string;
  published: string;
  updated: string;
  // The direct answer shown first and marked speakable (40-70 words).
  answerHeading: string;
  answer: string;
  sections: GuideSection[];
  faqs: Faq[];
  // Internal links to the pages this guide supports. Each of those pages links back (guidesFor), so a guide
  // is reachable from the pages whose search it explains, not only from the guides index.
  related: { label: string; path: string }[];
};

const contactLine = `To discuss a project, email ${profile.email} or use the contact page.`;

export const guides: Guide[] = [
  {
    slug: "forward-deployed-engineer-guide",
    path: "/guides/forward-deployed-engineer-guide",
    seoTitle: "What Is a Forward Deployed Engineer? Guide | Rudresh Oza",
    description:
      "What a Forward Deployed Engineer (FDE) does, how it differs from a software or solutions engineer, how to hire one, and how to become one. By Rudresh Oza.",
    title: "What is a Forward Deployed Engineer (FDE)?",
    eyebrow: "Guide · Forward Deployed Engineering",
    published: "2026-12-05",
    updated: "2026-12-05",
    answerHeading: "What does a Forward Deployed Engineer do?",
    answer:
      "A Forward Deployed Engineer (FDE) is a software engineer who works directly inside a client's team to turn a product or AI platform into a working solution for that client. The work runs from discovery and prototyping through integration to production hand-off, with the engineer owning the outcome.",
    sections: [
      {
        heading: "How an FDE differs from other engineering roles",
        paragraphs: [
          "A product engineer builds one product for many customers. A forward deployed engineer builds on top of a product, or a platform such as an AI model stack, for one customer's real environment, data, and constraints. The title was popularised by Palantir and is now common at AI and data-platform companies.",
          "Compared with a solutions engineer, who typically demonstrates and scopes, an FDE writes and ships production code. Compared with a consultant, an FDE stays accountable for the system running in the customer's environment, not for a report about it.",
        ],
      },
      {
        heading: "What the work looks like",
        paragraphs: [
          "Most engagements follow the same arc, from the first conversation to a system the customer operates.",
        ],
        bullets: [
          "Discovery and scoping: turn a business workflow into requirements and agree how success is measured.",
          "Rapid prototyping: put a working version in front of the customer early and iterate on their feedback.",
          "Integration: connect to the customer's existing APIs, data stores, identity, and cloud accounts.",
          "Production hand-off: monitoring, documentation, and a clear owner after launch.",
        ],
      },
      {
        heading: "Skills an FDE needs",
        paragraphs: [
          "Strong full-stack engineering matters, because the job spans interface, API, data, and cloud. For AI work that adds LLM workflows, retrieval, agents, and tracing. Equally important is communication: explaining trade-offs to non-engineers and working inside someone else's team.",
        ],
      },
      {
        heading: "An example from Rudresh Oza's work",
        paragraphs: [
          "For Pollstar, a live-entertainment publication, Rudresh built tool-connected AI agents with LangChain and LangGraph on FastAPI, with memory, checkpointing, multi-step execution, and structured outputs. He traced them with LangSmith and monitored prompts and cost with Langfuse. Other case studies cover a supply-chain digital twin and a booking platform used by 200,000+ clients.",
        ],
      },
      {
        heading: "How to hire a Forward Deployed Engineer",
        paragraphs: [
          "Ask for a system the candidate shipped inside a customer's environment, and what they owned. Check that they can describe discovery and trade-offs, not only code. Look for observability and hand-off practices on past projects.",
          `Rudresh Oza works as a freelance FDE from Jaipur, India with teams in the United States, the United Kingdom, Europe, China, Singapore, Australia, New Zealand, and India. ${contactLine}`,
        ],
      },
      {
        heading: "How to become a Forward Deployed Engineer",
        paragraphs: [
          "Build full-stack depth first, then add one applied area such as GenAI. Ship projects for real users, practise explaining your decisions in writing, and work with customers early. Rudresh teaches a 60-hour Forward Deployed Engineering course built around this path.",
        ],
      },
    ],
    faqs: [
      {
        question:
          "Is a Forward Deployed Engineer the same as a solutions engineer?",
        answer:
          "No. A solutions engineer usually demonstrates and scopes a product. A Forward Deployed Engineer writes and ships production code inside the customer's environment and owns the outcome.",
      },
      {
        question: "What does an FDE need to know?",
        answer:
          "Full-stack engineering, cloud and data integration, and for AI work LLM workflows, retrieval, agents, and tracing, plus clear communication with customers.",
      },
      {
        question: "Can I hire a freelance Forward Deployed Engineer?",
        answer: `Yes. Rudresh Oza works as a freelance Forward Deployed Engineer from Jaipur, India. ${contactLine}`,
      },
    ],
    related: [
      {
        label: "Forward Deployed Engineer for hire",
        path: "/forward-deployed-engineer",
      },
      {
        label: "Freelance FDE, GenAI & full-stack developer in Jaipur",
        path: "/freelance-developer-jaipur",
      },
      {
        label: "Remote FDE, GenAI & full-stack developer",
        path: "/hire-remote-developer",
      },
      { label: "Forward Deployed Engineering course", path: "/training/fde" },
      { label: "Case studies", path: "/projects" },
    ],
  },
  {
    slug: "how-to-hire-a-freelance-full-stack-developer",
    path: "/guides/how-to-hire-a-freelance-full-stack-developer",
    seoTitle: "How to Hire a Freelance Full-Stack Developer | Rudresh Oza",
    description:
      "A practical checklist for hiring a freelance full-stack developer: scope, portfolio checks, interview questions, contracts and red flags. By Rudresh Oza.",
    title:
      "How to hire a freelance full-stack developer: a practical checklist",
    eyebrow: "Guide · Hiring",
    published: "2026-12-05",
    updated: "2026-12-05",
    answerHeading: "How do I hire a freelance full-stack developer?",
    answer:
      "Write down what you need built and the stack you use, shortlist developers with live work you can open, ask them to explain one project in detail, agree scope, milestones, and code ownership in writing, and start with a small paid milestone before committing to the whole project.",
    sections: [
      {
        heading: "1. Define what you need",
        paragraphs: [
          "A one-page brief saves more time than any interview. Describe the users, the main flows, any existing systems, the stack you already use, the deadline, and who on your side will answer questions.",
        ],
      },
      {
        heading: "2. Check the portfolio for evidence",
        paragraphs: [
          "Look for projects you can open or watch working, with specific contributions rather than only screenshots.",
        ],
        bullets: [
          "Live links or store listings that load.",
          "A written account of what the developer built, not the whole team's work.",
          "Range across the front end, back end, data, and deployment.",
          "Named clients or products that you can verify yourself.",
        ],
      },
      {
        heading: "3. Questions worth asking",
        paragraphs: ["Good answers are specific and mention trade-offs."],
        bullets: [
          "Walk me through a project you shipped: what did you decide, and what would you change?",
          "How do you handle changing requirements mid-project?",
          "How will I see progress each week?",
          "How do you test, deploy, and monitor what you build?",
          "What do you need from me to start?",
        ],
      },
      {
        heading: "4. Agree the basics in writing",
        paragraphs: [
          "Put the scope, milestones, payment schedule, communication rhythm, and who owns the code and accounts into a short contract. Make sure the repositories, cloud accounts, and domains are created under your ownership from day one.",
          "Prices vary widely with experience, location, and scope. Ask for a written estimate that lists its assumptions, and compare estimates for the same brief rather than headline rates.",
        ],
      },
      {
        heading: "5. Red flags",
        paragraphs: [
          "Be careful with anyone who cannot show a working project, refuses a small paid first milestone, will not explain their approach, or wants to keep control of your code or accounts.",
        ],
      },
      {
        heading: "Hiring Rudresh Oza",
        paragraphs: [
          `Rudresh Oza is a freelance full-stack developer in Jaipur, India with ${profile.experience} years of experience in React, Next.js, Node.js, FastAPI, and Azure and AWS cloud platforms. Case studies with named clients are on the Projects page. ${contactLine}`,
        ],
      },
    ],
    faqs: [
      {
        question:
          "What should a freelance full-stack developer's portfolio show?",
        answer:
          "Live projects you can open, a clear account of what the developer personally built, and range across the interface, back end, data, and deployment.",
      },
      {
        question: "Should I start with a small project?",
        answer:
          "Yes. A small paid first milestone shows how the developer communicates and delivers before you commit to the whole scope.",
      },
      {
        question: "Who should own the code and cloud accounts?",
        answer:
          "You should. Create the repositories, cloud accounts, and domains under your own ownership from the start and state code ownership in the contract.",
      },
    ],
    related: [
      {
        label: "Hire a freelance full-stack developer",
        path: "/hire-freelance-full-stack-developer",
      },
      { label: "Full-stack developer for hire", path: "/full-stack-developer" },
      {
        label: "Freelance full-stack developer in India",
        path: "/full-stack-developer-india",
      },
      {
        label: "Full-stack developer in Rajasthan",
        path: "/full-stack-developer-rajasthan",
      },
      { label: "Contact", path: "/contact" },
    ],
  },
  {
    slug: "react-native-ios-android-one-codebase",
    path: "/guides/react-native-ios-android-one-codebase",
    seoTitle: "React Native iOS and Android, One Codebase | Rudresh Oza",
    description:
      "When one React Native codebase fits an iOS and Android app, how backends and on-device ML fit in, and when to go native. With examples by Rudresh Oza.",
    title: "Building iOS and Android apps from one React Native codebase",
    eyebrow: "Guide · Mobile",
    published: "2026-12-05",
    updated: "2026-12-05",
    answerHeading: "Can one React Native codebase run on both iOS and Android?",
    answer:
      "Yes. React Native lets one TypeScript or JavaScript codebase produce both an iOS and an Android app, sharing most screens and logic while using native components underneath. It suits apps built on standard interface patterns, forms, lists, maps, and APIs, and it saves the cost of two separate teams.",
    sections: [
      {
        heading: "When one codebase fits",
        paragraphs: [
          "A shared codebase works well for products built around forms, lists, navigation, camera or photo input, notifications, and API data. You ship features to both platforms together, and a small team can maintain the app.",
        ],
      },
      {
        heading: "Example: Death Portal on iOS and Android",
        paragraphs: [
          "Death Portal is an app that guides families through the administration that follows a death. Rudresh Oza built the iOS and Android app from a single React Native codebase, backed by Node.js GraphQL APIs on AWS Lambda with MongoDB, documents in Amazon S3, infrastructure in AWS CloudFormation, and monitoring in Amazon CloudWatch and Datadog.",
        ],
      },
      {
        heading: "Example: on-device machine learning",
        paragraphs: [
          "Genie AI, the Plant Health Advisor for Hydro Farm Technologies, is on Google Play. Users photograph a plant and the app detects deficiencies across 10 plant species. A TensorFlow model was trained on plant images and runs on the device with TensorFlow Lite, while a Python API maps results to recommended products.",
        ],
      },
      {
        heading: "Planning the backend",
        paragraphs: [
          "A mobile app is usually the visible part of a larger system. Decide early how data is stored, how users sign in, where files live, and how you will see errors in production. Serverless backends on AWS Lambda scale with use and keep operations light for small teams.",
        ],
      },
      {
        heading: "When to choose native instead",
        paragraphs: [
          "Choose fully native development when the app depends on platform-specific hardware features, needs the platform's newest interface features on release day, or has extreme graphics or performance needs. For most business apps, one codebase is the faster route.",
        ],
      },
      {
        heading: "Hire a React Native developer",
        paragraphs: [
          `Rudresh Oza is a freelance mobile app developer in Jaipur, India building iOS and Android apps in React Native, including the backend. ${contactLine}`,
        ],
      },
    ],
    faqs: [
      {
        question: "Is React Native good for business apps?",
        answer:
          "Yes, for apps built on standard patterns such as forms, lists, camera input, notifications, and API data. It lets one team ship both iOS and Android.",
      },
      {
        question: "Can a React Native app run machine learning on the device?",
        answer:
          "Yes. In Plant Health Advisor a TensorFlow Lite model runs on the phone to detect plant deficiencies from photos.",
      },
      {
        question: "Does a mobile app need a backend?",
        answer:
          "Most do. It stores data, handles sign-in and files, and gives you monitoring. Rudresh's mobile projects use Node.js GraphQL or Python APIs on AWS.",
      },
    ],
    related: [
      { label: "Mobile app developer for hire", path: "/mobile-app-developer" },
      {
        label: "Mobile app developer in Jaipur",
        path: "/mobile-app-developer-jaipur",
      },
      { label: "Case studies", path: "/projects" },
    ],
  },
];

export const getGuide = (slug: string) =>
  guides.find((guide) => guide.slug === slug);
// The guides that name this page as one they support; the page links back to them.
export const guidesFor = (path: string) =>
  guides.filter((guide) => guide.related.some((link) => link.path === path));

// Plain text of a guide, used for llms-full.txt and the .md copy beside each guide.
export function guideMarkdown(guide: Guide) {
  return [
    `# ${guide.title}`,
    "",
    `By ${profile.name}. Published ${guide.published}; updated ${guide.updated}.`,
    "",
    `> ${guide.answer}`,
    "",
    ...guide.sections.flatMap((section) => [
      `## ${section.heading}`,
      "",
      ...section.paragraphs.flatMap((paragraph) => [paragraph, ""]),
      ...(section.bullets
        ? [...section.bullets.map((item) => `- ${item}`), ""]
        : []),
    ]),
    "## FAQ",
    "",
    ...guide.faqs.flatMap((faq) => [`**${faq.question}**`, faq.answer, ""]),
  ].join("\n");
}
