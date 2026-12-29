// Browser-safe and asset-free: the dock, mobile sheet, and command palette all read from here.
import { profile, projects } from "./portfolio";
import { courses, coursePath } from "./training";
import { certifications, sortCertifications } from "./certifications";
import { canonicalPath } from "./seo";
import { roleText, roles } from "./roles";
import { landingPages } from "./landing-pages";
import { snugboxLegalPages } from "./snugbox-legal";
import { defaultLocale, fmt, localePath, type Locale } from "./i18n";
import { messagesFor } from "./messages";

export const navigation = [
  {
    label: "Home",
    to: "/",
    primary: true,
    summary: "Forward Deployed Engineer · Cloud & GenAI",
  },
  {
    label: "About",
    to: "/about",
    primary: false,
    summary: "The engineer behind the work",
  },
  {
    label: "Expertise",
    to: "/expertise",
    primary: false,
    summary: "Skills across the stack",
  },
  {
    label: "Experience",
    to: "/experience",
    primary: true,
    summary: `${profile.experience} years of engineering roles`,
  },
  {
    label: "Projects",
    to: "/projects",
    primary: true,
    summary: "Case studies & live client work",
  },
  {
    label: "Snugbox",
    to: "/snugbox",
    primary: false,
    summary: "My Android link-saving app",
  },
  {
    label: "Split Money",
    to: "/split-money",
    primary: false,
    summary: "My Android trip-splitting app",
  },
  {
    label: "Folio",
    to: "/resume-builder",
    primary: false,
    summary: "Resume builder & templates",
  },
  {
    label: "Certifications",
    to: "/certifications",
    primary: false,
    summary: "Verified credentials",
  },
  {
    label: "Training",
    to: "/training",
    primary: false,
    summary: "Courses I teach",
  },
  {
    label: "Contact",
    to: "/contact",
    primary: true,
    summary: "Start a conversation",
  },
] as const;
export type NavItem = (typeof navigation)[number];
export type NavPath = NavItem["to"];
// Pages kept out of the dock and mobile menu, reached from the footer and the ⌘K palette instead.
export const utilityPages = [
  {
    label: "Accessibility",
    to: "/accessibility",
    keywords: [
      "a11y",
      "text size",
      "font size",
      "contrast",
      "reduce motion",
      "readable font",
      "dyslexia",
      "underline links",
    ],
  },
  {
    label: "Account",
    to: "/account",
    keywords: [
      "account",
      "login",
      "sign in",
      "profile",
      "saved resume",
      "saved resumes",
      "my resumes",
      "google",
    ],
  },
] as const;
export type PagePath = NavPath | (typeof utilityPages)[number]["to"];
// Live counts shown on dock previews, read from the same data the pages render.
export function navCount(path: string) {
  if (path === "/projects") return projects.length;
  if (path === "/training") return courses.length;
  if (path === "/certifications") return certifications.length;
  return undefined;
}
// Dock hover previews frame the real page with ?preview=1, which hides the dock and palette inside it.
// The trailing-slash path loads the prerendered page directly instead of through a GitHub Pages redirect.
export function previewHref(path: string, locale: Locale = defaultLocale) {
  return `${localePath(canonicalPath(path), locale)}?preview=1`;
}
// A page's label and summary in a language, filled with the live figures the summary mentions.
export function navText(path: PagePath, locale: Locale = defaultLocale) {
  const entry = messagesFor(locale).nav[path];
  return {
    label: entry.label,
    summary: fmt(entry.summary, { years: profile.experience }),
  };
}
// Folio, the resume builder, is a standalone app with its own stylesheet, icons, and chrome, so the
// portfolio's stay out of its pages (and its stay out of the portfolio's).
export const isFolioPath = (path: string) =>
  /^\/resume-builder(\/|$)/.test(path);
export function isPreviewSearch(search: unknown) {
  const value =
    typeof search === "object" && search !== null
      ? (search as Record<string, unknown>)["preview"]
      : undefined;
  return value === 1 || value === "1" || value === true;
}
// Home matches exactly; every other link stays active on nested routes such as /projects/$projectId.
export const activeOptions = (to: string) => ({ exact: to === "/" });

export type CommandGroup =
  "MostLoving" | "Pages" | "Projects" | "Courses" | "Certifications";
export type CommandEntry = {
  id: string;
  group: CommandGroup;
  label: string;
  meta?: string;
  keywords: string[];
  href: string;
  external?: boolean;
};

// Everything the ⌘K palette can jump to, built from the same data modules every page renders. Labels are in the
// visitor's language; the English label stays a keyword so English searches still match.
export function commandIndex(locale: Locale = defaultLocale): CommandEntry[] {
  const t = messagesFor(locale);
  // English keeps the plain paths the router already knows; other languages get their URL prefix.
  const go = (path: string) =>
    locale === defaultLocale ? path : localePath(path, locale);
  return [
    {
      id: "product:/resume-builder",
      group: "MostLoving" as const,
      label: "Folio Resume Builder",
      meta: t.palette.mostLovingProduct,
      keywords: [
        "Folio",
        "Folio Resume Builder",
        "Resume Builder",
        "Most Loving Product",
        "Most Loved Product",
        "most loving product",
        "most loved product",
        "resume",
        "cv",
        "pdf",
        "templates",
      ],
      href: "/resume-builder",
    },
    ...navigation.map((item) => ({
      id: `page:${item.to}`,
      group: "Pages" as const,
      label: t.nav[item.to].label,
      keywords: [item.label, t.nav[item.to].label],
      href: go(item.to),
    })),
    ...utilityPages.map((page) => ({
      id: `page:${page.to}`,
      group: "Pages" as const,
      label: t.nav[page.to].label,
      keywords: [page.label, t.nav[page.to].label, ...page.keywords],
      href: go(page.to),
    })),
    ...roles.map((role) => ({
      id: `page:${role.path}`,
      group: "Pages" as const,
      label: fmt(t.palette.hireRole, { role: roleText(role, locale).title }),
      keywords: [role.title, roleText(role, locale).title, ...role.keywords],
      href: go(role.path),
    })),
    ...landingPages.map((page) => ({
      id: `page:${page.path}`,
      group: "Pages" as const,
      label: page.label,
      keywords: [page.title, ...page.keywords],
      href: go(page.path),
    })),
    {
      id: "page:/guides",
      group: "Pages" as const,
      label: "Guides",
      keywords: ["guides", "FDE guide", "how to hire"],
      href: go("/guides"),
    },
    {
      id: "page:/blog",
      group: "Pages" as const,
      label: "Blog",
      keywords: ["blog", "articles", "AI agents", "LangGraph"],
      href: go("/blog"),
    },
    ...snugboxLegalPages.map((page) => ({
      id: `page:${page.path}`,
      group: "Pages" as const,
      label: page.label,
      keywords: page.keywords,
      href: go(page.path),
    })),
    ...projects.map((project) => ({
      id: `project:${project.id}`,
      group: "Projects" as const,
      label: project.title,
      meta: project.client ?? project.category,
      keywords: [
        project.title,
        project.category,
        ...(project.client ? [project.client] : []),
        ...project.tags,
      ],
      href: go(`/projects/${project.id}`),
    })),
    ...courses.map((course) => ({
      id: `course:${course.id}`,
      group: "Courses" as const,
      label: course.title,
      meta: course.category,
      keywords: [course.title, course.category, ...course.tools],
      href: go(coursePath(course.id)),
    })),
    ...sortCertifications(certifications)
      .filter((cert) => cert.verifyUrl)
      .map((cert) => ({
        id: `cert:${cert.id}`,
        group: "Certifications" as const,
        label: cert.name,
        meta: cert.issuer,
        keywords: [cert.name, cert.issuer, ...cert.skills],
        href: cert.verifyUrl!,
        external: true,
      })),
  ];
}
export const commandGroups: CommandGroup[] = [
  "MostLoving",
  "Pages",
  "Projects",
  "Courses",
  "Certifications",
];
export const socialLinks = {
  linkedin: profile.linkedin,
  github: profile.github,
  email: profile.email,
};
