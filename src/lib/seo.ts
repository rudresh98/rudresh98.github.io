// Browser-safe and asset-free so vite.config.ts can import it to generate sitemap.xml.
import {
  achievements,
  profile,
  projects,
  experience,
  type Project,
} from "./portfolio";
import { siteUrl } from "./site-url";
import { featuredAreas, skills } from "./skills";
import { certifications, sortCertifications } from "./certifications";
import { courses, coursePath, trainingFormats, type Course } from "./training";
import { apps, type AppShowcase } from "./apps";
import { aboutFaqs, contactFaqs, trainingFaqs, type Faq } from "./faq";
import { deliveryRegions, roleFaqs, roles, type Role } from "./roles";
import {
  landingPages,
  landingRedirects,
  type LandingPage,
} from "./landing-pages";
import { guideMarkdown, guides, type Guide } from "./guides";
import type { BlogMeta } from "./blog";
import {
  getSnugboxLegalPage,
  snugboxLegalPages,
  snugboxLegalText,
  snugboxLegalUpdated,
  type SnugboxLegalPage,
} from "./snugbox-legal";
import {
  alternatesFor,
  defaultLocale,
  fmt,
  isTranslatedPath,
  isUntranslatedCopy,
  localeCodes,
  localePath,
  locales,
  stripLocale,
  translatedPaths,
  type Locale,
} from "./i18n";
import { messagesFor } from "./messages";
import {
  FOLIO_CAPABILITIES,
  FOLIO_FAQ,
  FOLIO_STEPS,
  FOLIO_SUMMARY,
  FOLIO_TEMPLATE_COUNT,
  FOLIO_TEMPLATE_COUNT_WORDS,
} from "../folio/lib/seo-data";

// A link-preview image served from public/; previews crop to 1.91:1, so cards are 1200×630.
export type SocialImage = {
  path: string;
  width: number;
  height: number;
  alt: string;
};

export const site = {
  url: siteUrl,
  name: "Rudresh Oza",
  titleSuffix: "Rudresh Oza — Forward Deployed Engineer (FDE)",
  description:
    "Rudresh Oza is a Forward Deployed Engineer (FDE) in Jaipur, India building full-stack apps, Azure and AWS cloud platforms, and Generative AI agent systems.",
  locale: "en_US",
  // Google Search Console HTML-tag tokens for the https://rudresh98.github.io/ URL-prefix property;
  // each verified owner keeps its own token, so remove one only when that owner is dropped.
  googleSiteVerifications: [
    "z7GuwcmWSdVMNpiep72s-ULyfDYwrv4nQ3cQdHLqnBQ",
    "q-iQTVic2hMCEw7MJubIRgmtgNvWUBi4WEI3A8Yv38o",
  ],
  // Google Analytics 4 measurement ID; its default enhanced measurement counts client-side route changes.
  googleAnalyticsId: "G-RJWNK3Z3SL",
  image: {
    path: "/og-image.png",
    width: 1200,
    height: 630,
    alt: "Rudresh Oza — Forward Deployed Engineer (FDE), Cloud & GenAI",
  } satisfies SocialImage,
};

// The standard gtag.js snippet, injected from one inline script so dock previews (?preview=1)
// never load it and never count as page views.
export const googleAnalyticsScript = `if(!/[?&]preview=1(&|$)/.test(location.search)){window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag("js",new Date());gtag("config",${JSON.stringify(site.googleAnalyticsId)});var s=document.createElement("script");s.async=true;s.src=${JSON.stringify(`https://www.googletagmanager.com/gtag/js?id=${site.googleAnalyticsId}`)};document.head.appendChild(s)}`;

// GitHub Pages serves prerendered routes as folder/index.html and 301-redirects /about to /about/,
// so the trailing-slash form is the URL that actually returns 200.
export function canonicalPath(path: string) {
  return path === "/" ? "/" : `${path.replace(/\/+$/, "")}/`;
}
export function absoluteUrl(path: string) {
  return /^https?:\/\//.test(path)
    ? path
    : `${site.url}${path.startsWith("/") ? "" : "/"}${path}`;
}
export function canonicalUrl(path: string) {
  return absoluteUrl(canonicalPath(path));
}

const legalSeo = (id: SnugboxLegalPage["id"]) => ({
  title: getSnugboxLegalPage(id).seoTitle,
  description: getSnugboxLegalPage(id).description,
});

// Search titles (≤60 chars) and descriptions (≤160 chars) per static page, written for training
// clients, project clients, and recruiters in remote/global and India searches.
export const pageSeo = {
  "/": {
    title: "Rudresh Oza — Forward Deployed Engineer & GenAI Developer",
    description:
      "Hire Rudresh Oza, a freelance Forward Deployed Engineer in Jaipur, India: GenAI agents, full-stack apps and AWS and Azure cloud platforms for remote teams.",
  },
  "/about": {
    title: "About Rudresh Oza — Full-Stack, Cloud & GenAI Engineer",
    description: `Meet Rudresh Oza, a product-minded Forward Deployed Engineer in Jaipur, India with ${profile.experience} years building web apps, cloud platforms, and AI-powered products.`,
  },
  "/expertise": {
    title: "Expertise: React, Node, Python, Cloud & GenAI | Rudresh Oza",
    description:
      "Rudresh Oza’s skills in React, Next.js, Node.js, Python and FastAPI, AWS and Azure, LangChain and LangGraph agents, RAG, and Databricks data engineering.",
  },
  "/experience": {
    title: "Experience — Forward Deployed Engineer | Rudresh Oza",
    description: `Rudresh Oza’s ${profile.experience} year career: freelance Forward Deployed Engineer, software engineer at HornBlower and RevDau, and a technical trainer.`,
  },
  "/projects": {
    title: "Projects & Case Studies — GenAI, Cloud, Web | Rudresh Oza",
    description:
      "Case studies by Rudresh Oza: music-industry AI agents, a supply chain digital twin, booking platforms, mobile apps with on-device ML, and Next.js websites.",
  },
  "/snugbox": {
    title: "Snugbox — Android Link Saving App | Rudresh Oza",
    description:
      "Snugbox is an Android app by Rudresh Oza for saving links from any app into collections, with automatic previews, a Focus mode, and five color themes.",
  },
  "/snugbox/privacy": legalSeo("privacy"),
  "/snugbox/terms": legalSeo("terms"),
  "/snugbox/support": legalSeo("support"),
  "/split-money": {
    title: "Split Money — Trip Expense Splitting App | Rudresh Oza",
    description:
      "Split Money is an Android app by Rudresh Oza for sharing trip expenses with friends, with four ways to split and one net balance per friend across trips.",
  },
  // Folio, the resume builder, keeps the titles it shipped with as a standalone app.
  "/resume-builder": {
    title: "Folio — Precision Resume Builder",
    description: `Build a clear, ATS-readable resume with ${FOLIO_TEMPLATE_COUNT} templates, exact margin and spacing controls, and instant PDF export. Saved in your browser, with optional sync.`,
  },
  "/resume-builder/templates": {
    title: "Templates · Folio",
    description: `${FOLIO_TEMPLATE_COUNT_WORDS} resume templates across Simple, Modern, Executive, Creative, and Compact styles with live preview and ATS-readable PDF export.`,
  },
  "/resume-builder/editor": {
    title: "Editor · Folio",
    description:
      "Write and fine-tune your resume in Folio: live A4 or US Letter preview, margins in millimeters, type in points, and PDF export. Saved in your browser.",
  },
  "/certifications": {
    title: "Certifications — Claude, Databricks, Azure | Rudresh Oza",
    description:
      "Verified credentials held by Rudresh Oza: Claude Certified Developer, Databricks Data Engineer Professional and Associate, and Microsoft Azure Fundamentals.",
  },
  "/training": {
    title: "Full-Stack & GenAI Training in Jaipur | Rudresh Oza",
    description:
      "Full-stack developer course and corporate training by Rudresh Oza in Jaipur, India, online or on-site: full stack, backend, cloud, GenAI, Databricks and FDE.",
  },
  "/contact": {
    title: "Contact & Hire Rudresh Oza — Remote Developer, India",
    description:
      "Contact Rudresh Oza, a freelance full-stack and GenAI developer in Jaipur, India: hire for remote or on-site work, book training, or discuss FDE roles.",
  },
  // Role pages target the searches hiring managers and clients actually type, for the US, UK, Europe, and China.
  "/forward-deployed-engineer": {
    title: "Forward Deployed Engineer (FDE) for Hire | Rudresh Oza",
    description:
      "Hire Rudresh Oza, a freelance Forward Deployed Engineer in Jaipur, India building GenAI agents and cloud platforms for teams in the US, UK, Europe and China.",
  },
  "/genai-developer": {
    title: "Freelance GenAI Developer in India: LangGraph | Rudresh Oza",
    description:
      "Hire Rudresh Oza, a freelance GenAI developer in India building LangChain and LangGraph agents with RAG and tracing for teams in the US, UK, Europe and China.",
  },
  "/full-stack-developer": {
    title: "Full-Stack Developer for Hire: React & Node | Rudresh Oza",
    description:
      "Hire Rudresh Oza, a freelance full-stack developer in Jaipur, India: React, Next.js, Node.js, FastAPI, AWS and Azure for teams in the US, UK, Europe and China.",
  },
  // Place and engagement landing pages: the searches people type with a location or "freelance" in them.
  "/freelance-developer-jaipur": {
    // The page's own heading keeps all four terms. The search title drops "Full-Stack" to make room for
    // the name: the Rajasthan page's title already answers "full-stack developer in Jaipur".
    title: "Freelance Developer in Jaipur: FDE & GenAI | Rudresh Oza",
    description:
      "Hire Rudresh Oza, freelance Forward Deployed Engineer (FDE), GenAI and full-stack developer in Jaipur: LangGraph agents, React, Node.js, AWS, on-site or remote.",
  },
  "/full-stack-developer-rajasthan": {
    title: "Full-Stack Developer in Rajasthan (Jaipur) | Rudresh Oza",
    description:
      "Hire Rudresh Oza, a freelance full-stack developer in Jaipur, Rajasthan: React, Next.js, Node.js, FastAPI and cloud apps, on-site in Jaipur or remote.",
  },
  "/full-stack-developer-india": {
    title: "Freelance Full-Stack Developer in India | Rudresh Oza",
    description:
      "Hire Rudresh Oza, a freelance full-stack developer in Jaipur, India with 6+ years in React, Node.js, FastAPI, AWS and Azure for Indian and global teams.",
  },
  "/hire-freelance-full-stack-developer": {
    title: "Hire a Freelance Full-Stack Developer | Rudresh Oza",
    description:
      "Hire freelance full-stack developer Rudresh Oza in Jaipur, India: React, Node.js, FastAPI and cloud delivery. Email and contact form details on the page.",
  },
  // One page for companies hiring from outside India, with the time difference per market.
  "/hire-remote-developer": {
    title: "Remote FDE, GenAI & Full-Stack Developer | Rudresh Oza",
    description:
      "Hire Rudresh Oza remotely from India: Forward Deployed Engineer, GenAI and full-stack developer for US, UK, European and Asia-Pacific teams, with time zones.",
  },
  // Region pages: one per market where a project was delivered, each about that project.
  "/hire-remote-developer-uk": {
    title: "Freelance GenAI Developer for UK Teams | Rudresh Oza",
    description:
      "Freelance GenAI and full-stack developer for UK teams: Rudresh Oza built an AI agent platform and worked on Anchor's booking platform, remotely from India.",
  },
  "/hire-remote-developer-europe": {
    title: "Freelance Developer for Germany & Europe | Rudresh Oza",
    description:
      "Freelance FDE and full-stack developer for Germany, Switzerland and Sweden: Rudresh Oza built a supply chain digital twin on AWS, working remotely from India.",
  },
  "/hire-remote-developer-china": {
    title: "Freelance Developer for Teams in China | Rudresh Oza",
    description:
      "Freelance full-stack and cloud developer for teams in China: Rudresh Oza built a supply chain digital twin with Next.js, FastAPI and AWS, remotely from India.",
  },
  "/hire-remote-developer-australia": {
    title: "Freelance Mobile App Developer for Australia | Rudresh Oza",
    description:
      "Freelance React Native developer for Australian teams: Rudresh Oza built Death Portal, an iOS and Android app on a serverless AWS backend, remotely from India.",
  },
  "/hire-remote-developer-new-zealand": {
    title: "Freelance Web Developer for New Zealand | Rudresh Oza",
    description:
      "Freelance full-stack developer for New Zealand teams: Rudresh Oza built the MealBoy ordering platform with Next.js, Node.js and MongoDB, remotely from India.",
  },
  "/hire-remote-developer-canada": {
    title: "Freelance Mobile App Developer for Canada | Rudresh Oza",
    description:
      "Freelance mobile and web app developer for Canadian teams: Rudresh Oza built the Tareek dating app in React Native, React and Node.js, remotely from India.",
  },
  "/guides": {
    title: "Guides: FDE, Hiring and React Native | Rudresh Oza",
    description:
      "Practical guides by Rudresh Oza: what a Forward Deployed Engineer does, how to hire a freelance full-stack developer, and React Native for iOS and Android.",
  },
  "/blog": {
    title: "Blog: AI Agents & Full-Stack Engineering | Rudresh Oza",
    description:
      "Tested engineering articles by Rudresh Oza on AI agents, backend reliability and full-stack systems, with working code, diagrams and honest trade-offs.",
  },
  "/mobile-app-developer": {
    title: "React Native Mobile App Developer for Hire | Rudresh Oza",
    description:
      "Hire Rudresh Oza, a freelance mobile app developer in Jaipur, India: iOS and Android apps in React Native with Node.js and AWS backends, shipped to Google Play.",
  },
  "/mobile-app-developer-jaipur": {
    title: "Mobile App Developer in Jaipur (iOS & Android) | Rudresh Oza",
    description:
      "Mobile app developer in Jaipur, Rajasthan: Rudresh Oza builds iOS and Android apps in React Native, on-site in Jaipur or remote, with backend and cloud.",
  },
  "/accessibility": {
    title: "Accessibility Settings & Statement | Rudresh Oza",
    description:
      "Adjust text size, contrast, motion, font, and link underlines on Rudresh Oza’s portfolio, and see how the site supports keyboard and screen reader visitors.",
  },
  "/account": {
    title: "Account & Saved Resumes | Rudresh Oza",
    description:
      "Sign in with Google to view your account details and manage the Folio resume saved to your account: reopen it in the editor, export it, or delete it.",
  },
} as const;
export type SeoPath = keyof typeof pageSeo;

// Search title and description for a page in a language. Translated pages use that language's own text;
// every other page keeps the English text, because its content is English.
export function seoText(path: SeoPath, locale: Locale = defaultLocale) {
  const own =
    locale === defaultLocale || !isTranslatedPath(path)
      ? undefined
      : (
          messagesFor(locale).seo.pages as Record<
            string,
            { title: string; description: string } | undefined
          >
        )[path];
  if (!own) return pageSeo[path];
  return {
    title: own.title,
    description: fmt(own.description, { years: profile.experience }),
  };
}
// The URL a page is indexed under: translated pages in their language, all others in English.
export function localizedCanonicalPath(path: string, locale: Locale) {
  return isTranslatedPath(path)
    ? localePath(path, locale)
    : localePath(path, defaultLocale);
}

// Trim generated descriptions to the 160 characters search results show. Prefer ending on a whole
// clause (before a dash or at a sentence end) so it reads finished; else cut at a word with an ellipsis.
export function metaDescription(text: string, max = 160) {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const head = clean.slice(0, max);
  const dash = head.lastIndexOf("—");
  const stop = head.lastIndexOf(". ");
  const clauseEnd = Math.max(dash, stop === -1 ? -1 : stop + 1);
  if (clauseEnd >= max * 0.5) {
    return `${head.slice(0, clauseEnd).replace(/[\s,.;:—-]+$/, "")}.`;
  }
  const cut = clean.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[\s,.;:—-]+$/, "")}…`;
}
const fitTitle = (...candidates: string[]) =>
  candidates.find((title) => title.length <= 60) ??
  candidates[candidates.length - 1]!;
// The first candidate that fits 160 characters whole, else the last one trimmed at a word.
const fitDescription = (...candidates: string[]) =>
  metaDescription(
    candidates
      .map((text) => text.replace(/\s+/g, " ").trim())
      .find((text) => text.length <= 160) ?? candidates[candidates.length - 1]!,
  );
// A description that fits, or was trimmed back to a whole clause, can end up well under the 120 characters a
// search result has room for. The first closing sentence that still fits 160 is added; each restates the
// page's own data, never new claims.
const fillDescription = (text: string, ...closers: string[]) => {
  if (text.length >= 120) return text;
  const closer = closers.find((extra) => `${text} ${extra}`.length <= 160);
  return closer ? `${text} ${closer}` : text;
};
export function projectSeo(project: Project) {
  const stack = project.tags.slice(0, 2);
  // Tags that already contain "&" (e.g. "iOS & Android") would read awkwardly when joined.
  const keywords = stack.some((tag) => tag.includes("&"))
    ? ""
    : stack.join(" & ");
  const about = project.seoDescription ?? project.description;
  return {
    // The first two stack tags give each case study a searchable keyword beyond its name.
    title: fitTitle(
      ...(keywords
        ? [
            `${project.title}: ${keywords} Case Study | Rudresh Oza`,
            `${project.title}: ${keywords} | Rudresh Oza`,
          ]
        : []),
      `${project.title} Case Study | Rudresh Oza`,
      `${project.title} | Rudresh Oza`,
    ),
    // The name leads so it survives trimming; a long client name is shortened before the
    // description itself is cut.
    description: fillDescription(
      fitDescription(
        `Rudresh Oza case study${project.client ? ` for ${project.client}` : ""}: ${about}`,
        `Rudresh Oza case study${project.client ? ` for ${project.client.split(" · ")[0]}` : ""}: ${about}`,
        `Rudresh Oza case study: ${about}`,
      ),
      // The stack, longest list first.
      ...project.tags
        .map((_, index) => project.tags.slice(0, project.tags.length - index))
        .map((tags) => `Built with ${tags.join(", ")}.`),
    ),
  };
}
export function courseSeo(course: Course) {
  return {
    title: fitTitle(
      `${course.title} Course & Training | Rudresh Oza`,
      `${course.title} Course | Rudresh Oza`,
      `${course.title} | Rudresh Oza`,
    ),
    // The name leads so it survives trimming; the module and delivery detail is dropped before the
    // summary itself is cut.
    description: fillDescription(
      fitDescription(
        `${course.hours}-hour, ${course.modules.length}-module course by Rudresh Oza, online or on-site: ${course.summary}`,
        `${course.hours}-hour course by Rudresh Oza: ${course.summary}`,
        `Rudresh Oza: ${course.summary}`,
      ),
      `A ${course.hours}-hour, ${course.modules.length}-module course, online or on-site.`,
      `A ${course.hours}-hour course, online or on-site.`,
    ),
  };
}

// The date the landing pages were last revised; they carry their own date so the sitemap stays truthful.
export const landingUpdated = "2026-12-28";
// The same date as visible copy; fixed locale and UTC so prerender and hydration always match.
export const landingUpdatedLabel = new Date(
  `${landingUpdated}T00:00:00Z`,
).toLocaleDateString("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});
// Briefs (company websites) say what was built in a few lines, so their pages stay reachable from the gallery
// but are kept out of search results and the sitemap; every other case study is indexed.
export function isIndexedProject(project: Project) {
  return project.tier !== "brief";
}
export const guideSeo = (guide: Guide) => ({
  title: guide.seoTitle,
  description: guide.description,
});
export const guideMarkdownPath = (guide: Guide) => `${guide.path}.md`;

export const sitePages: {
  path: string;
  priority: number;
  changefreq: "monthly" | "yearly";
  // Overrides contentUpdated for a page that changed on its own date.
  updated?: string;
}[] = [
  { path: "/", priority: 1, changefreq: "monthly" },
  { path: "/about", priority: 0.8, changefreq: "yearly" },
  { path: "/expertise", priority: 0.8, changefreq: "monthly" },
  { path: "/experience", priority: 0.8, changefreq: "monthly" },
  { path: "/projects", priority: 0.9, changefreq: "monthly" },
  ...projects.filter(isIndexedProject).map((project) => ({
    path: `/projects/${project.id}`,
    priority: 0.7,
    changefreq: "yearly" as const,
  })),
  { path: "/snugbox", priority: 0.7, changefreq: "monthly" },
  ...snugboxLegalPages.map((page) => ({
    path: page.path,
    priority: 0.3,
    changefreq: "yearly" as const,
    updated: snugboxLegalUpdated,
  })),
  { path: "/split-money", priority: 0.7, changefreq: "monthly" },
  { path: "/resume-builder", priority: 0.7, changefreq: "monthly" },
  { path: "/resume-builder/templates", priority: 0.6, changefreq: "monthly" },
  // The editor is the app's working screen: it has no content of its own to rank, so it is noindex and not listed.
  { path: "/certifications", priority: 0.7, changefreq: "monthly" },
  // Training is the primary selling page.
  { path: "/training", priority: 0.9, changefreq: "monthly" },
  ...courses.map((course) => ({
    path: coursePath(course.id),
    priority: 0.6,
    changefreq: "yearly" as const,
  })),
  // Role landing pages are the pages built to rank for hiring searches.
  ...roles.map((role) => ({
    path: role.path,
    priority: 0.9,
    changefreq: "monthly" as const,
  })),
  // Place and engagement landing pages for "full stack developer in Rajasthan / India" and "hire freelance".
  ...landingPages.map((page) => ({
    path: page.path,
    priority: 0.9,
    changefreq: "monthly" as const,
    updated: landingUpdated,
  })),
  {
    path: "/guides",
    priority: 0.8,
    changefreq: "monthly",
    updated: landingUpdated,
  },
  ...guides.map((guide) => ({
    path: guide.path,
    priority: 0.8,
    changefreq: "monthly" as const,
    updated: guide.updated,
  })),
  // Individual posts come from src/content/blog; the build adds them to the sitemap.
  { path: "/blog", priority: 0.8, changefreq: "monthly" },
  { path: "/contact", priority: 0.6, changefreq: "yearly" },
  { path: "/accessibility", priority: 0.3, changefreq: "yearly" },
];

// The date site content last changed. Bump it whenever pages, projects, courses, or credentials
// change, so sitemap lastmod stays truthful instead of moving with every deploy.
export const contentUpdated = "2027-01-02";
// The same date as visible copy; fixed locale and UTC so prerender and hydration always match.
export const contentUpdatedLabel = new Date(
  `${contentUpdated}T00:00:00Z`,
).toLocaleDateString("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

// Every translated page is listed once per language, and each entry names all of its language alternates
// (including itself), as Google requires for hreflang in sitemaps. Other pages are listed in English only.
export function sitemapXml(extraPages: typeof sitePages = []) {
  const entry = (
    path: string,
    page: (typeof sitePages)[number],
    withAlternates: boolean,
  ) => {
    const links = withAlternates
      ? alternatesFor(path)
          .map(
            (alt) =>
              `\n    <xhtml:link rel="alternate" hreflang="${alt.hreflang}" href="${canonicalUrl(alt.path)}"/>`,
          )
          .join("")
      : "";
    return `  <url>\n    <loc>${canonicalUrl(path)}</loc>\n    <lastmod>${page.updated ?? contentUpdated}</lastmod>\n    <changefreq>${page.changefreq}</changefreq>\n    <priority>${page.priority.toFixed(1)}</priority>${links}\n  </url>`;
  };
  const urls = [...sitePages, ...extraPages].flatMap((page) =>
    isTranslatedPath(page.path)
      ? localeCodes.map((code) =>
          entry(localePath(page.path, code), page, true),
        )
      : [entry(page.path, page, false)],
  );
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join("\n")}\n</urlset>\n`;
}

// GitHub Pages cannot send a 301, so each retired URL keeps a small static page that forwards to its
// replacement: an instant meta refresh, which search engines treat as a redirect, plus the canonical link.
export function redirectPageHtml(target: string, canonical: string) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Redirecting…</title>
<link rel="canonical" href="${canonical}">
<meta name="robots" content="noindex, follow">
<meta http-equiv="refresh" content="0; url=${target}">
<meta name="viewport" content="width=device-width, initial-scale=1">
</head>
<body>
<p>This page has moved to <a href="${target}">${canonical}</a>.</p>
</body>
</html>
`;
}
// One redirect page per retired URL and language prefix, as files for the build to write.
export function redirectPages() {
  return landingRedirects.flatMap((redirect) =>
    localeCodes.map((code) => ({
      fileName: `${localePath(redirect.from, code).slice(1)}index.html`,
      source: redirectPageHtml(
        `${canonicalPath(localePath(redirect.to, code))}${redirect.hash ? `#${redirect.hash}` : ""}`,
        canonicalUrl(redirect.to),
      ),
    })),
  );
}

type Meta = Record<string, unknown>;
type HeadOptions = {
  type?: "website" | "profile" | "article";
  fullTitle?: boolean;
  noindex?: boolean;
  jsonLd?: object[];
  // Replaces the site-wide preview image on this page only.
  image?: SocialImage;
  // Other formats of the same page, e.g. the plain-text Markdown copy of a guide.
  alternateFormats?: { href: string; type: string }[];
  // The visitor's language. Translated pages swap in that language's title and description and canonicalize to
  // their own URL with hreflang alternates; other pages stay English and canonicalize to the English URL.
  locale?: Locale;
};

// Every image tag is emitted together, so a page override never mixes its URL with the default's size or alt.
function imageMeta(image: SocialImage): Meta[] {
  const url = absoluteUrl(image.path);
  return [
    { property: "og:image", content: url },
    { property: "og:image:width", content: String(image.width) },
    { property: "og:image:height", content: String(image.height) },
    { property: "og:image:alt", content: image.alt },
    { name: "twitter:image", content: url },
    { name: "twitter:image:alt", content: image.alt },
  ];
}

export function pageHead(
  title: string,
  description: string,
  path: string,
  options: HeadOptions = {},
) {
  const locale = options.locale ?? defaultLocale;
  const translated = isTranslatedPath(path);
  const base = stripLocale(path);
  if (translated && locale !== defaultLocale && base in pageSeo) {
    ({ title, description } = seoText(base as SeoPath, locale));
  }
  const full = options.fullTitle
    ? title
    : `${title} | ${messagesFor(translated ? locale : defaultLocale).seo.titleSuffix}`;
  const url = canonicalUrl(localizedCanonicalPath(base, locale));
  const pageLocale = translated ? locale : defaultLocale;
  // A language-prefixed copy of an English-only page (/de/experience/) is the English page inside translated
  // chrome. It stays reachable so a visitor keeps their language, but it is not a second page to index.
  const noindex =
    options.noindex || isUntranslatedCopy(localePath(base, locale));
  const meta: Meta[] = [
    { title: full },
    { name: "description", content: description },
    { property: "og:title", content: full },
    { property: "og:description", content: description },
    { property: "og:url", content: url },
    { property: "og:type", content: options.type ?? "website" },
    { property: "og:locale", content: locales[pageLocale].og },
    { name: "twitter:title", content: full },
    { name: "twitter:description", content: description },
  ];
  if (options.type === "profile")
    meta.push(
      { property: "profile:first_name", content: "Rudresh" },
      { property: "profile:last_name", content: "Oza" },
    );
  if (noindex) meta.push({ name: "robots", content: "noindex, follow" });
  if (options.image) meta.push(...imageMeta(options.image));
  for (const data of options.jsonLd ?? [])
    meta.push({ "script:ld+json": data });
  const alternates = noindex
    ? []
    : alternatesFor(base).map((alt) => ({
        rel: "alternate",
        hreflang: alt.hreflang,
        href: canonicalUrl(alt.path),
      }));
  return {
    meta,
    links: noindex
      ? []
      : [
          { rel: "canonical", href: url },
          ...alternates,
          ...(options.alternateFormats ?? []).map((format) => ({
            rel: "alternate",
            type: format.type,
            href: absoluteUrl(format.href),
          })),
        ],
  };
}

// Shared defaults for every page; route-level pageHead entries override these by name/property.
export function defaultMeta(locale: Locale = defaultLocale): Meta[] {
  const text = messagesFor(locale).seo;
  return [
    { title: seoText("/", locale).title },
    { name: "description", content: text.siteDescription },
    { name: "author", content: profile.name },
    {
      name: "robots",
      content: "index, follow, max-image-preview:large, max-snippet:-1",
    },
    // Head meta is de-duplicated by name, so only one theme-color can be emitted.
    { name: "theme-color", content: "#fafaf8" },
    { property: "og:site_name", content: site.name },
    { property: "og:locale", content: locales[locale].og },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
    ...imageMeta({ ...site.image, alt: text.imageAlt }),
  ];
}

const personId = `${site.url}/#person`;
const websiteId = `${site.url}/#website`;

export function siteJsonLd(
  portraitUrl?: string,
  locale: Locale = defaultLocale,
) {
  const current = experience[0];
  const text = messagesFor(locale).seo;
  return {
    "@context": "https://schema.org",
    "@graph": [
      // Google's site-name system reads name and alternateName from the homepage WebSite node.
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: canonicalUrl("/"),
        name: site.name,
        alternateName: ["Rudresh Oza Portfolio", "rudresh98.github.io"],
        description: text.siteDescription,
        // The site is published in English plus the translated pages' languages.
        inLanguage: localeCodes.map((code) => locales[code].hreflang),
        publisher: { "@id": personId },
      },
      {
        "@type": "Person",
        "@id": personId,
        name: profile.name,
        url: canonicalUrl("/"),
        jobTitle: profile.role,
        description: text.siteDescription,
        ...(portraitUrl ? { image: absoluteUrl(portraitUrl) } : {}),
        email: `mailto:${profile.email}`,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Jaipur",
          addressRegion: "Rajasthan",
          addressCountry: "IN",
        },
        // Profiles of the person only. A credential's public page is the credential's own `url` under
        // hasCredential; it is not another profile of the person.
        sameAs: [profile.linkedin, profile.github],
        hasOccupation: {
          "@type": "Occupation",
          name: profile.role,
          occupationLocation: { "@type": "City", name: "Jaipur, India" },
          skills: featuredAreas.map((area) => area.title).join(", "),
        },
        ...(current && !current.selfEmployed
          ? { worksFor: { "@type": "Organization", name: current.company } }
          : {}),
        knowsAbout: [
          ...featuredAreas.map((area) => area.title),
          ...skills.map((skill) => skill.name),
        ],
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: "Poornima Institute of Engineering & Technology",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Jaipur",
            addressCountry: "IN",
          },
        },
        hasCredential: sortCertifications(certifications).map(credentialJsonLd),
        seeks: {
          "@type": "Demand",
          description:
            "Remote Forward Deployed Engineer, GenAI, and full-stack engineering roles with international teams.",
          // `areaServed` is a property of a Demand, not of a Person, so it sits here. Client work was
          // delivered in the countries listed on the site, and the remote-hiring page offers remote work
          // to a few more (Japan, Malaysia); remote work is open worldwide.
          areaServed: [
            ...[
              ...new Set([
                ...deliveryRegions.flatMap((entry) => entry.places),
                ...landingPages.flatMap((page) =>
                  page.places
                    .filter((place) => place.type === "Country")
                    .map((place) => place.name),
                ),
              ]),
            ].map((name) => ({ "@type": "Country", name })),
            { "@type": "AdministrativeArea", name: "Rajasthan" },
            { "@type": "City", name: "Jaipur" },
            { "@type": "Place", name: "Worldwide (remote)" },
          ],
        },
      },
    ],
  };
}

export function profilePageJsonLd(
  path: string,
  name: string,
  portraitUrl: string,
  locale: Locale = defaultLocale,
) {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: canonicalUrl(localizedCanonicalPath(path, locale)),
    inLanguage:
      locales[isTranslatedPath(path) ? locale : defaultLocale].hreflang,
    name,
    // Names the portrait as the page's picture, so results do not pick another image from the page.
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: absoluteUrl(portraitUrl),
      caption: profile.name,
    },
    thumbnailUrl: absoluteUrl(portraitUrl),
    isPartOf: { "@id": websiteId },
    mainEntity: { "@id": personId },
  };
}

export function blogPostJsonLd(post: BlogMeta) {
  const url = canonicalUrl(post.path);
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    image: absoluteUrl(post.cover),
    url,
    mainEntityOfPage: url,
    datePublished: post.published,
    dateModified: post.updated,
    inLanguage: "en",
    articleSection: post.category,
    keywords: [post.primaryKeyword, ...post.secondaryKeywords].join(", "),
    author: {
      "@type": "Person",
      "@id": personId,
      name: post.author,
      url: canonicalUrl("/about"),
    },
    citation: post.references.map((reference) => reference.url),
    isPartOf: { "@id": websiteId },
  };
}

export function blogListJsonLd(posts: BlogMeta[]) {
  return {
    "@context": "https://schema.org",
    "@type": "Blog",
    url: canonicalUrl("/blog"),
    inLanguage: "en",
    blogPost: posts.map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      url: canonicalUrl(post.path),
    })),
  };
}

export function breadcrumbJsonLd(
  trail: { name: string; path: string }[],
  locale: Locale = defaultLocale,
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: canonicalUrl(localizedCanonicalPath(item.path, locale)),
    })),
  };
}

export function projectListJsonLd(locale: Locale = defaultLocale) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    url: canonicalUrl(localizedCanonicalPath("/projects", locale)),
    inLanguage: locales[locale].hreflang,
    name: messagesFor(locale).work.galleryHeading,
    isPartOf: { "@id": websiteId },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: projects.map((project, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: project.title,
        url: canonicalUrl(`/projects/${project.id}`),
      })),
    },
  };
}

export function projectJsonLd(project: Project) {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "@id": `${canonicalUrl(`/projects/${project.id}`)}#case-study`,
    name: project.title,
    headline: project.title,
    description: project.description,
    url: canonicalUrl(`/projects/${project.id}`),
    genre: project.category,
    keywords: project.tags.join(", "),
    ...(project.client
      ? {
          sourceOrganization: {
            "@type": "Organization",
            name: project.client.split(" · ")[0],
          },
        }
      : {}),
    dateModified: contentUpdated,
    inLanguage: "en",
    image: absoluteUrl(site.image.path),
    author: { "@id": personId },
    creator: { "@id": personId },
    isPartOf: { "@id": websiteId },
    ...(project.links?.length
      ? { sameAs: project.links.map((link) => link.url) }
      : {}),
  };
}

// No offers or ratings are stated; the install URL is the app's Google Play listing, and the download
// URL appears only once the APK is published.
// Screenshot URLs come from the route, which imports the image assets this module cannot.
export function softwareApplicationJsonLd(
  app: AppShowcase,
  screenshotUrls: string[] = [],
) {
  const url = canonicalUrl(app.path);
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": `${url}#app`,
    name: app.name,
    description: app.description,
    url,
    operatingSystem: app.platform,
    applicationCategory: app.applicationCategory,
    ...(app.shareImage ? { image: absoluteUrl(app.shareImage.path) } : {}),
    ...(screenshotUrls.length
      ? { screenshot: screenshotUrls.map(absoluteUrl) }
      : {}),
    inLanguage: "en",
    author: { "@id": personId },
    creator: { "@id": personId },
    isPartOf: { "@id": websiteId },
    ...(app.playStoreUrl ? { installUrl: app.playStoreUrl } : {}),
    ...(app.apkUrl ? { downloadUrl: absoluteUrl(app.apkUrl) } : {}),
    ...(app.apkSize ? { fileSize: app.apkSize } : {}),
  };
}

export function folioWebAppJsonLd() {
  const url = canonicalUrl("/resume-builder");
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "@id": `${url}#app`,
    name: "Folio — Precision Resume Builder",
    description: pageSeo["/resume-builder"].description,
    url,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Any (Web Browser)",
    browserRequirements: "Requires JavaScript and HTML5 localStorage",
    inLanguage: "en",
    isAccessibleForFree: true,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    featureList: FOLIO_CAPABILITIES.map((c) => `${c.label}: ${c.detail}`),
    author: { "@id": personId },
    creator: { "@id": personId },
    isPartOf: { "@id": websiteId },
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["[data-speakable]"],
    },
  };
}

export function folioHowToJsonLd() {
  const url = canonicalUrl("/resume-builder");
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    "@id": `${url}#howto`,
    name: "How to build an ATS-readable resume with Folio",
    description: FOLIO_SUMMARY,
    inLanguage: "en",
    isPartOf: { "@id": websiteId },
    step: FOLIO_STEPS.map((step, index) => ({
      "@type": "HowToStep",
      position: index + 1,
      name: step.title,
      text: step.body,
      url: `${url}#how-it-works`,
    })),
  };
}

export function folioTemplatesJsonLd(
  templates: ReadonlyArray<{
    id: string;
    name: string;
    category: string;
    layout: string;
  }>,
) {
  const url = canonicalUrl("/resume-builder/templates");
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${url}#collection`,
    url,
    name: pageSeo["/resume-builder/templates"].title,
    description: pageSeo["/resume-builder/templates"].description,
    inLanguage: "en",
    isPartOf: { "@id": websiteId },
    author: { "@id": personId },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: templates.length,
      itemListElement: templates.map((template, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: `${template.name} (${template.category}) — ${template.layout}`,
        url: `${canonicalUrl("/resume-builder/editor")}?template=${encodeURIComponent(template.id)}`,
      })),
    },
  };
}

export function folioEditorJsonLd() {
  const url = canonicalUrl("/resume-builder/editor");
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "@id": `${url}#editor`,
    name: "Folio Resume Editor",
    description: pageSeo["/resume-builder/editor"].description,
    url,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Any (Web Browser)",
    inLanguage: "en",
    isAccessibleForFree: true,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    author: { "@id": personId },
    creator: { "@id": personId },
    isPartOf: { "@id": websiteId },
  };
}

function credentialJsonLd(cert: (typeof certifications)[number]) {
  return {
    "@type": "EducationalOccupationalCredential",
    name: cert.name,
    credentialCategory: "certification",
    recognizedBy: { "@type": "Organization", name: cert.issuer },
    dateCreated: cert.issued,
    ...(cert.expires ? { expires: cert.expires } : {}),
    ...(cert.verifyUrl ? { url: cert.verifyUrl } : {}),
  };
}

export function certificationListJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    url: canonicalUrl("/certifications"),
    name: "Certifications",
    isPartOf: { "@id": websiteId },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: sortCertifications(certifications).map(
        (cert, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: credentialJsonLd(cert),
        }),
      ),
    },
  };
}

export function courseListJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    url: canonicalUrl("/training"),
    name: "Training & Courses",
    isPartOf: { "@id": websiteId },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: courses.map((course, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: courseJsonLd(course),
      })),
    },
  };
}

export function courseJsonLd(course: Course) {
  const url = canonicalUrl(coursePath(course.id));
  return {
    "@context": "https://schema.org",
    "@type": "Course",
    "@id": `${url}#course`,
    name: course.title,
    description: course.summary,
    url,
    teaches: course.tools,
    inLanguage: "en",
    provider: { "@id": personId },
    isPartOf: { "@id": websiteId },
    // Delivery modes come from the confirmed training formats and workload from the confirmed course hours;
    // no price or dates are stated.
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: ["Online", "Onsite"],
      courseWorkload: `PT${course.hours}H`,
      instructor: { "@id": personId },
    },
    offers: { "@type": "Offer", category: "Paid", url },
  };
}

// A role page is a WebPage about the occupation, with the countries where client work was delivered as its
// occupationLocation, so search and AI engines can tie the role to the US, UK, European, and Chinese markets.
export function roleJsonLd(role: Role, locale: Locale = defaultLocale) {
  const url = canonicalUrl(localePath(role.path, locale));
  const text = seoText(role.path, locale);
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: text.title,
    description: text.description,
    inLanguage: locales[locale].hreflang,
    isPartOf: { "@id": websiteId },
    mainEntity: { "@id": personId },
    about: {
      "@type": "Occupation",
      name: role.occupation,
      occupationLocation: deliveryRegions
        .filter((entry) => entry.region !== "India")
        .flatMap((entry) => entry.places)
        .map((name) => ({ "@type": "Country", name })),
    },
  };
}

// A landing page is a WebPage about the occupation in a place. The answer block is marked speakable so voice
// assistants and AI answer engines can read the summary aloud or quote it.
export function landingJsonLd(page: LandingPage) {
  const url = canonicalUrl(page.path);
  const text = pageSeo[page.path as SeoPath];
  const place = page.places.map((entry) => ({
    "@type": entry.type,
    name: entry.name,
  }));
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: text.title,
    description: text.description,
    inLanguage: "en",
    isPartOf: { "@id": websiteId },
    mainEntity: { "@id": personId },
    dateModified: landingUpdated,
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["[data-speakable]"],
    },
    about: {
      "@type": "Occupation",
      name: page.occupation,
      occupationLocation: place,
    },
  };
}

// A guide is a TechArticle written by the site's Person, with the answer block marked speakable.
export function guideJsonLd(guide: Guide) {
  const url = canonicalUrl(guide.path);
  return {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    "@id": `${url}#article`,
    url,
    mainEntityOfPage: url,
    headline: guide.title,
    description: guide.description,
    inLanguage: "en",
    // Guides have no artwork of their own, so the article shows the site's preview card.
    image: absoluteUrl(site.image.path),
    datePublished: guide.published,
    dateModified: guide.updated,
    author: { "@id": personId },
    publisher: { "@id": personId },
    isPartOf: { "@id": websiteId },
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["[data-speakable]"],
    },
  };
}

export function guideListJsonLd() {
  const url = canonicalUrl("/guides");
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${url}#collection`,
    url,
    name: "Guides by Rudresh Oza",
    isPartOf: { "@id": websiteId },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: guides.map((guide, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: canonicalUrl(guide.path),
        name: guide.title,
      })),
    },
  };
}

// FAQPage markup for the visible FAQ sections; questions and answers match the page text exactly.
export function faqJsonLd(
  path: string,
  faqs: Faq[],
  locale: Locale = defaultLocale,
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    url: canonicalUrl(localizedCanonicalPath(path, locale)),
    inLanguage: locales[locale].hreflang,
    isPartOf: { "@id": websiteId },
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}

// llms.txt: a plain-text site summary for AI answer engines, generated from the same data as the pages.
export function llmsTxt() {
  const line = (label: string, path: string, note: string) =>
    `- [${label}](${canonicalUrl(path)}): ${note}`;
  return [
    `# ${profile.name}`,
    "",
    `> ${site.description} Available for remote work worldwide and on-site in Jaipur, Rajasthan, India.`,
    "",
    "## Languages",
    "The home, about, projects, training, contact, and hire-by-role pages are also published in these languages (the English pages are the original; other languages are translations, and case studies and course syllabi stay in English):",
    ...localeCodes
      .filter((code) => code !== defaultLocale)
      .map((code) =>
        line(
          `${locales[code].english} (${locales[code].native})`,
          localePath("/", code),
          `Home page in ${locales[code].english}; also ${translatedPaths
            .filter((path) => path !== "/")
            .map((path) => canonicalUrl(localePath(path, code)))
            .join(", ")}`,
        ),
      ),
    "",
    "## About",
    ...aboutFaqs.map((faq) => `- ${faq.question} ${faq.answer}`),
    "",
    "## Training courses",
    ...courses.map((course) =>
      line(
        course.title,
        coursePath(course.id),
        `${course.hours} hours. ${course.summary}`,
      ),
    ),
    `Formats: ${trainingFormats.map((format) => format.title).join("; ")}. ${achievements.studentsTrained.toLocaleString("en-US")}+ students trained.`,
    "",
    "## Hire in your region or as a freelancer",
    ...landingPages.map((page) =>
      line(page.title, page.path, pageSeo[page.path as SeoPath].description),
    ),
    ...landingPages.flatMap((page) =>
      page.faqs.map((faq) => `- ${faq.question} ${faq.answer}`),
    ),
    "",
    "## Guides",
    ...guides.map((guide) =>
      line(
        guide.title,
        guide.path,
        `${guide.description} Plain-text copy: ${canonicalUrl(guideMarkdownPath(guide))}`,
      ),
    ),
    "",
    "## Hire by role",
    ...roles.map((role) =>
      line(role.title, role.path, pageSeo[role.path].description),
    ),
    ...roles.flatMap((role) =>
      roleFaqs(role).map((faq) => `- ${faq.question} ${faq.answer}`),
    ),
    "",
    "## Case studies",
    ...projects.map((project) =>
      line(project.title, `/projects/${project.id}`, project.description),
    ),
    "",
    "## Apps",
    ...apps.map((app) => line(app.name, app.path, app.description)),
    line(
      "Folio resume builder",
      "/resume-builder",
      pageSeo["/resume-builder"].description,
    ),
    ...snugboxLegalPages.map((page) =>
      line(page.label, page.path, pageSeo[page.path].description),
    ),
    "",
    "## Certifications",
    ...sortCertifications(certifications).map(
      (cert) =>
        `- ${cert.name} — ${cert.issuer}${cert.verifyUrl ? ` (${cert.verifyUrl})` : ""}`,
    ),
    "",
    "## Contact",
    `- Email: ${profile.email}`,
    `- LinkedIn: ${profile.linkedin}`,
    `- GitHub: ${profile.github}`,
    line("Contact page", "/contact", "Hire, training, and role enquiries"),
    "",
    "## FAQ",
    ...[...contactFaqs, ...trainingFaqs].map(
      (faq) => `- ${faq.question} ${faq.answer}`,
    ),
    "",
  ].join("\n");
}

// llms-full.txt: llms.txt plus the full text AI answer engines would otherwise have to crawl page by page
// (landing pages, role pages, case studies, and course outlines), generated from the same data.
export function llmsFullTxt() {
  const section = (title: string, ...body: string[]) => [
    `### ${title}`,
    ...body,
    "",
  ];
  return [
    llmsTxt().trimEnd(),
    "",
    "## Full text: hire pages",
    ...landingPages.flatMap((page) =>
      section(
        `${page.title} (${canonicalUrl(page.path)})`,
        page.answer,
        page.intro,
        ...page.placeParagraphs,
        ...page.faqs.map((faq) => `Q: ${faq.question}\nA: ${faq.answer}`),
      ),
    ),
    ...roles.flatMap((role) =>
      section(
        `${role.title} (${canonicalUrl(role.path)})`,
        role.intro,
        ...roleFaqs(role).map((faq) => `Q: ${faq.question}\nA: ${faq.answer}`),
      ),
    ),
    "## Full text: Folio resume builder",
    ...section(
      `Folio — Precision Resume Builder (${canonicalUrl("/resume-builder")})`,
      FOLIO_SUMMARY,
      `Templates gallery: ${canonicalUrl("/resume-builder/templates")}`,
      `Live editor: ${canonicalUrl("/resume-builder/editor")}`,
      "Workflow:",
      ...FOLIO_STEPS.map(
        (step) => `- ${step.code}. ${step.title}: ${step.body}`,
      ),
      "Capabilities:",
      ...FOLIO_CAPABILITIES.map((cap) => `- ${cap.label}: ${cap.detail}`),
      ...FOLIO_FAQ.map((faq) => `Q: ${faq.question}\nA: ${faq.answer}`),
    ),
    "## Full text: Snugbox privacy, terms, and support",
    ...snugboxLegalPages.flatMap((page) =>
      section(
        `${page.title} (${canonicalUrl(page.path)}), updated ${snugboxLegalUpdated}`,
        snugboxLegalText(page),
      ),
    ),
    "## Full text: guides",
    ...guides.flatMap((guide) => [
      `### ${guide.title} (${canonicalUrl(guide.path)})`,
      guideMarkdown(guide).split("\n").slice(2).join("\n"),
    ]),
    "## Full text: case studies",
    ...projects.flatMap((project) =>
      section(
        `${project.title}${project.client ? ` for ${project.client}` : ""} (${canonicalUrl(`/projects/${project.id}`)})`,
        project.context,
        ...project.contributions.map((item) => `- ${item}`),
        `Outcome: ${project.outcome}`,
        `Stack: ${project.tags.join(", ")}`,
      ),
    ),
    "## Full text: course outlines",
    ...courses.flatMap((course) =>
      section(
        `${course.title}, ${course.hours} hours (${canonicalUrl(coursePath(course.id))})`,
        course.summary,
        `Audience: ${course.audience}`,
        ...course.modules.map(
          (module) => `- ${module.title}: ${module.topics.join("; ")}`,
        ),
      ),
    ),
  ].join("\n");
}
