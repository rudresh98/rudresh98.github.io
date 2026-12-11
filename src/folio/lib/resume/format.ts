import { customIdOf, isCustomKey } from "./sections";
import type {
  Basics,
  ListSectionKey,
  ProfilePlatform,
  Resume,
  SectionKey,
} from "./types";

export function formatRange(start: string, end: string): string {
  const s = start.trim();
  const e = end.trim();
  if (s && e) return `${s} – ${e}`;
  return s || e;
}

export type Block =
  { kind: "paragraph"; text: string } | { kind: "list"; items: string[] };

const BULLET = /^\s*[-•*]\s+/;

// Lines that start with "-", "•" or "*" become bullets; consecutive bullets
// are grouped into one list and every other line is its own paragraph.
export function parseDescription(text: string): Block[] {
  const blocks: Block[] = [];
  for (const line of text.split("\n")) {
    if (!line.trim()) continue;
    if (BULLET.test(line)) {
      const item = line.replace(BULLET, "").trim();
      const last = blocks.at(-1);
      if (last?.kind === "list") last.items.push(item);
      else blocks.push({ kind: "list", items: [item] });
    } else {
      blocks.push({ kind: "paragraph", text: line.trim() });
    }
  }
  return blocks;
}

export function splitKeywords(keywords: string): string[] {
  return keywords
    .split(",")
    .map((k) => k.trim())
    .filter(Boolean);
}

export type ContactKind =
  | "email"
  | "phone"
  | "location"
  | "website"
  | "linkedin"
  | "github"
  | ProfilePlatform;

export function contactItems(
  basics: Basics,
): { key: string; kind: ContactKind; value: string }[] {
  const rawFixed: { key: string; kind: ContactKind; value: string }[] = [
    { key: "email", kind: "email", value: basics.email.trim() },
    { key: "phone", kind: "phone", value: basics.phone.trim() },
    { key: "location", kind: "location", value: basics.location.trim() },
    { key: "website", kind: "website", value: basics.website.trim() },
    { key: "linkedin", kind: "linkedin", value: basics.linkedin.trim() },
    { key: "github", kind: "github", value: (basics.github ?? "").trim() },
  ];
  const fixed = rawFixed.filter((item) => item.value);

  const extra = (basics.links ?? [])
    .map((link) => ({
      key: `link-${link.id}`,
      kind: link.platform as ContactKind,
      value: link.url.trim(),
    }))
    .filter((item) => item.value);

  return [...fixed, ...extra];
}

export function contactHref(
  kind: ContactKind,
  value: string,
): string | undefined {
  if (kind === "email") return `mailto:${value}`;
  if (kind === "phone") return `tel:${value.replace(/[^\d+]/g, "")}`;
  if (kind === "location") return undefined;
  return /^https?:\/\//.test(value) ? value : `https://${value}`;
}

/** A list entry flattened into the fields every template knows how to lay out. */
export interface DisplayEntry {
  id: string;
  title: string;
  subtitle: string;
  location: string;
  date: string;
  link: string;
  description: string;
}

export function displayEntries(
  resume: Resume,
  key: Exclude<ListSectionKey, "skills" | "languages">,
): DisplayEntry[] {
  switch (key) {
    case "experience":
      return resume.sections.experience.map((e) => ({
        id: e.id,
        title: e.role,
        subtitle: e.company,
        location: e.location,
        date: formatRange(e.start, e.end),
        link: "",
        description: e.description,
      }));
    case "education":
      return resume.sections.education.map((e) => ({
        id: e.id,
        title: e.degree,
        subtitle: e.school,
        location: e.location,
        date: formatRange(e.start, e.end),
        link: "",
        description: e.description,
      }));
    case "projects":
      return resume.sections.projects.map((e) => ({
        id: e.id,
        title: e.name,
        subtitle: e.subtitle,
        location: "",
        date: formatRange(e.start, e.end),
        link: e.link,
        description: e.description,
      }));
    case "certifications":
      return resume.sections.certifications.map((e) => ({
        id: e.id,
        title: e.name,
        subtitle: e.issuer,
        location: "",
        date: e.date,
        link: "",
        description: "",
      }));
  }
}

/** Entries of a user-created section, flattened for the shared entry layouts. */
export function customDisplayEntries(
  resume: Resume,
  id: string,
): DisplayEntry[] {
  return (resume.customSections[id] ?? []).map((e) => ({
    id: e.id,
    title: e.title,
    subtitle: e.subtitle,
    location: "",
    date: e.date,
    link: "",
    description: e.description,
  }));
}

export function hasContent(resume: Resume, key: SectionKey): boolean {
  if (isCustomKey(key))
    return (resume.customSections[customIdOf(key)] ?? []).length > 0;
  if (key === "summary") return resume.basics.summary.trim().length > 0;
  return resume.sections[key].length > 0;
}

/** Visible, non-empty sections in the user's chosen order. */
export function visibleSections(resume: Resume): SectionKey[] {
  return resume.sectionOrder.filter(
    (key) => resume.sectionMeta[key].visible && hasContent(resume, key),
  );
}
