import type {
  Basics,
  CertificationEntry,
  EducationEntry,
  ExperienceEntry,
  LanguageEntry,
  ListSections,
  ProjectEntry,
  SectionKey,
  SkillEntry,
} from "./types";

export interface ParsedResumeContent {
  basics: Basics;
  sections: ListSections;
  populatedSections: SectionKey[];
}

const EMAIL_RE = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i;
const PHONE_RE =
  /(?:\+?\d{1,3}[\s.-]?)?(?:\(?\d{2,4}\)?[\s.-]?)?\d{3,4}[\s.-]?\d{3,4}/;
const LINKEDIN_RE =
  /(?:https?:\/\/)?(?:www\.)?linkedin\.com\/in\/[A-Za-z0-9_-]+/i;
const URL_RE =
  /(?:https?:\/\/)?(?:www\.)?[a-z0-9-]+(?:\.[a-z]{2,})+(?:\/[^\s|,;]*)?/i;

const DATE_RANGE_RE =
  /\b((?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Sept|Oct|Nov|Dec)[a-z]*\.?\s+\d{4}|\d{1,2}\/\d{4}|\d{4})\s*(?:[-–—]|to)\s*((?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Sept|Oct|Nov|Dec)[a-z]*\.?\s+\d{4}|\d{1,2}\/\d{4}|\d{4}|Present|Current|Now)\b/i;

const SINGLE_YEAR_RE = /\b(19|20)\d{2}\b/;

const BULLET_PREFIX_RE = /^(?:[-–—•●▪◦*]|\d+\.)\s+/;

const SECTION_PATTERNS: { key: SectionKey; pattern: RegExp }[] = [
  {
    key: "summary",
    pattern:
      /^(?:summary|professional\s+summary|profile|about(?:\s+me)?|objective)$/i,
  },
  {
    key: "experience",
    pattern:
      /^(?:experience|work\s+experience|employment(?:\s+history)?|work\s+history|professional\s+experience)$/i,
  },
  {
    key: "education",
    pattern: /^(?:education|academic\s+background|qualifications)$/i,
  },
  {
    key: "projects",
    pattern:
      /^(?:projects|selected\s+projects|personal\s+projects|key\s+projects)$/i,
  },
  {
    key: "skills",
    pattern:
      /^(?:skills|technical\s+skills|core\s+competencies|technologies|skills\s*&\s*tools|expertise)$/i,
  },
  { key: "languages", pattern: /^(?:languages|spoken\s+languages)$/i },
  {
    key: "certifications",
    pattern:
      /^(?:certifications|certificates|licenses(?:\s*&\s*certifications)?|awards(?:\s*&\s*certifications)?)$/i,
  },
];

let idCounter = 0;
function makeId(prefix: string): string {
  idCounter += 1;
  return `${prefix}-${Date.now().toString(36)}-${idCounter}`;
}

function detectSectionHeading(line: string): SectionKey | null {
  const cleaned = line
    .replace(/^[^A-Za-z]+/, "")
    .replace(/[:\-–—_]+$/, "")
    .trim();
  if (!cleaned || cleaned.length > 42) return null;

  for (const { key, pattern } of SECTION_PATTERNS) {
    if (pattern.test(cleaned)) return key;
  }
  return null;
}

function normalizeUrl(raw: string): string {
  return raw.replace(/^https?:\/\//i, "").replace(/\/$/, "");
}

function parseHeaderBasics(headerLines: string[]): Basics {
  const joined = headerLines.join(" | ");
  const emailMatch = joined.match(EMAIL_RE);
  const linkedinMatch = joined.match(LINKEDIN_RE);

  // Find a website URL that is not the email domain or LinkedIn.
  let website = "";
  for (const token of joined.split(/[\s|,;•·]+/)) {
    if (!token || token.includes("@") || /linkedin\.com/i.test(token)) continue;
    const urlMatch = token.match(URL_RE);
    if (urlMatch) {
      website = normalizeUrl(urlMatch[0]);
      break;
    }
  }

  // Phone: require at least 7 digits so years aren't matched.
  let phone = "";
  const phoneCandidate = joined.match(PHONE_RE);
  if (phoneCandidate) {
    const digits = phoneCandidate[0].replace(/\D/g, "");
    if (digits.length >= 7 && digits.length <= 15) {
      phone = phoneCandidate[0].trim();
    }
  }

  const nonContactLines: string[] = [];
  let location = "";

  for (const line of headerLines) {
    const hasContact =
      EMAIL_RE.test(line) ||
      LINKEDIN_RE.test(line) ||
      (phone !== "" && line.includes(phone));

    if (hasContact) {
      // Check if one of the pipe/bullet-separated segments looks like a city/location.
      const parts = line.split(/[|•·]/).map((p) => p.trim());
      for (const part of parts) {
        if (
          part &&
          !EMAIL_RE.test(part) &&
          !LINKEDIN_RE.test(part) &&
          !URL_RE.test(part) &&
          (!phone || !part.includes(phone)) &&
          part.length <= 45
        ) {
          location = location || part;
        }
      }
      continue;
    }

    nonContactLines.push(line);
  }

  const name = nonContactLines[0] ?? "";
  const title = nonContactLines[1] ?? "";
  if (!location && nonContactLines[2] && nonContactLines[2].length <= 45) {
    location = nonContactLines[2];
  }

  return {
    name,
    title,
    email: emailMatch ? emailMatch[0] : "",
    phone,
    location,
    website,
    linkedin: linkedinMatch ? normalizeUrl(linkedinMatch[0]) : "",
    summary: "",
  };
}

function splitRoleAndOrg(headerLine: string): {
  primary: string;
  secondary: string;
  location: string;
} {
  // Split on common delimiters: " | ", " — ", " - ", " at ", ", "
  const atSplit = headerLine.split(/\s+at\s+/i);
  if (atSplit.length === 2) {
    return {
      primary: atSplit[0].trim(),
      secondary: atSplit[1].trim(),
      location: "",
    };
  }

  const parts = headerLine
    .split(/\s*(?:\||—|–|•|·)\s*|\s+-\s+/)
    .map((p) => p.trim())
    .filter(Boolean);

  if (parts.length >= 3) {
    return {
      primary: parts[0],
      secondary: parts[1],
      location: parts.slice(2).join(", "),
    };
  }
  if (parts.length === 2) {
    return { primary: parts[0], secondary: parts[1], location: "" };
  }

  const commaParts = headerLine
    .split(",")
    .map((p) => p.trim())
    .filter(Boolean);
  if (commaParts.length >= 2) {
    return {
      primary: commaParts[0],
      secondary: commaParts[1],
      location: commaParts.slice(2).join(", "),
    };
  }

  return { primary: headerLine.trim(), secondary: "", location: "" };
}

function formatBullet(line: string): string {
  const stripped = line.replace(BULLET_PREFIX_RE, "").trim();
  return stripped ? `- ${stripped}` : "";
}

function parseExperience(lines: string[]): ExperienceEntry[] {
  const entries: ExperienceEntry[] = [];
  let current: ExperienceEntry | null = null;
  const descLines: string[] = [];

  const flush = () => {
    if (!current) return;
    current.description = descLines.filter(Boolean).join("\n");
    entries.push(current);
    descLines.length = 0;
  };

  for (const line of lines) {
    const dateMatch = line.match(DATE_RANGE_RE);
    const isBullet = BULLET_PREFIX_RE.test(line);

    if (dateMatch && !isBullet) {
      flush();
      const withoutDate = line
        .replace(dateMatch[0], "")
        .replace(/[|,\-–—\s]+$/, "")
        .trim();
      const { primary, secondary, location } = splitRoleAndOrg(withoutDate);
      current = {
        id: makeId("exp"),
        role: primary,
        company: secondary,
        location,
        start: dateMatch[1].trim(),
        end: dateMatch[2].trim(),
        description: "",
      };
      continue;
    }

    if (!current) {
      // First line before any date range — treat as the start of an entry.
      const { primary, secondary, location } = splitRoleAndOrg(line);
      current = {
        id: makeId("exp"),
        role: primary,
        company: secondary,
        location,
        start: "",
        end: "",
        description: "",
      };
      continue;
    }

    if (
      !isBullet &&
      !current.company &&
      descLines.length === 0 &&
      line.length < 80
    ) {
      const { primary, secondary } = splitRoleAndOrg(line);
      current.company = primary;
      if (secondary && !current.location) current.location = secondary;
      continue;
    }

    descLines.push(isBullet ? formatBullet(line) : line);
  }

  flush();
  return entries;
}

function parseEducation(lines: string[]): EducationEntry[] {
  const entries: EducationEntry[] = [];
  let current: EducationEntry | null = null;
  const descLines: string[] = [];

  const flush = () => {
    if (!current) return;
    current.description = descLines.filter(Boolean).join("\n");
    entries.push(current);
    descLines.length = 0;
  };

  for (const line of lines) {
    const dateMatch = line.match(DATE_RANGE_RE);
    const yearMatch = !dateMatch ? line.match(SINGLE_YEAR_RE) : null;
    const isBullet = BULLET_PREFIX_RE.test(line);

    if ((dateMatch || yearMatch) && !isBullet) {
      flush();
      const dateToken = dateMatch ? dateMatch[0] : yearMatch![0];
      const withoutDate = line
        .replace(dateToken, "")
        .replace(/[|,\-–—\s]+$/, "")
        .trim();
      const { primary, secondary, location } = splitRoleAndOrg(withoutDate);
      current = {
        id: makeId("edu"),
        degree: primary,
        school: secondary,
        location,
        start: dateMatch ? dateMatch[1].trim() : "",
        end: dateMatch ? dateMatch[2].trim() : yearMatch![0],
        description: "",
      };
      continue;
    }

    if (!current) {
      const { primary, secondary, location } = splitRoleAndOrg(line);
      current = {
        id: makeId("edu"),
        degree: primary,
        school: secondary,
        location,
        start: "",
        end: "",
        description: "",
      };
      continue;
    }

    if (
      !isBullet &&
      !current.school &&
      descLines.length === 0 &&
      line.length < 80
    ) {
      current.school = line;
      continue;
    }

    descLines.push(isBullet ? formatBullet(line) : line);
  }

  flush();
  return entries;
}

function parseProjects(lines: string[]): ProjectEntry[] {
  const entries: ProjectEntry[] = [];
  let current: ProjectEntry | null = null;
  const descLines: string[] = [];

  const flush = () => {
    if (!current) return;
    current.description = descLines.filter(Boolean).join("\n");
    entries.push(current);
    descLines.length = 0;
  };

  for (const line of lines) {
    const isBullet = BULLET_PREFIX_RE.test(line);
    const dateMatch = line.match(DATE_RANGE_RE);
    const urlMatch = line.match(URL_RE);

    if (
      !isBullet &&
      (dateMatch || !current || (descLines.length > 0 && line.length < 70))
    ) {
      flush();
      let cleaned = line;
      if (dateMatch) cleaned = cleaned.replace(dateMatch[0], "");
      if (urlMatch) cleaned = cleaned.replace(urlMatch[0], "");
      cleaned = cleaned.replace(/[|,\-–—\s]+$/, "").trim();
      const { primary, secondary } = splitRoleAndOrg(cleaned);
      current = {
        id: makeId("proj"),
        name: primary,
        subtitle: secondary,
        link: urlMatch ? normalizeUrl(urlMatch[0]) : "",
        start: dateMatch ? dateMatch[1].trim() : "",
        end: dateMatch ? dateMatch[2].trim() : "",
        description: "",
      };
      continue;
    }

    descLines.push(isBullet ? formatBullet(line) : line);
  }

  flush();
  return entries;
}

function parseSkills(lines: string[]): SkillEntry[] {
  const entries: SkillEntry[] = [];
  const uncategorized: string[] = [];

  for (const line of lines) {
    const cleaned = line.replace(BULLET_PREFIX_RE, "").trim();
    if (!cleaned) continue;

    const colonIdx = cleaned.indexOf(":");
    if (colonIdx > 0 && colonIdx < 35) {
      const name = cleaned.slice(0, colonIdx).trim();
      const keywords = cleaned.slice(colonIdx + 1).trim();
      if (name && keywords) {
        entries.push({ id: makeId("skill"), name, keywords });
        continue;
      }
    }

    uncategorized.push(cleaned);
  }

  if (uncategorized.length > 0) {
    entries.push({
      id: makeId("skill"),
      name: entries.length > 0 ? "Other" : "Skills",
      keywords: uncategorized.join(", "),
    });
  }

  return entries;
}

function parseLanguages(lines: string[]): LanguageEntry[] {
  const entries: LanguageEntry[] = [];
  for (const line of lines) {
    const cleaned = line.replace(BULLET_PREFIX_RE, "").trim();
    if (!cleaned) continue;

    for (const part of cleaned.split(/[,|•·]/)) {
      const item = part.trim();
      if (!item) continue;
      const parenMatch = item.match(/^([^(]+)\(([^)]+)\)$/);
      if (parenMatch) {
        entries.push({
          id: makeId("lang"),
          name: parenMatch[1].trim(),
          level: parenMatch[2].trim(),
        });
      } else {
        const dashParts = item.split(/\s*[-–—:]\s*/);
        entries.push({
          id: makeId("lang"),
          name: dashParts[0]?.trim() ?? item,
          level: dashParts[1]?.trim() ?? "",
        });
      }
    }
  }
  return entries;
}

function parseCertifications(lines: string[]): CertificationEntry[] {
  const entries: CertificationEntry[] = [];
  for (const line of lines) {
    const cleaned = line.replace(BULLET_PREFIX_RE, "").trim();
    if (!cleaned) continue;

    const yearMatch = cleaned.match(SINGLE_YEAR_RE);
    const withoutDate = yearMatch
      ? cleaned
          .replace(yearMatch[0], "")
          .replace(/[(),\-–—|\s]+$/, "")
          .trim()
      : cleaned;
    const { primary, secondary } = splitRoleAndOrg(withoutDate);

    entries.push({
      id: makeId("cert"),
      name: primary,
      issuer: secondary,
      date: yearMatch ? yearMatch[0] : "",
    });
  }
  return entries;
}

export function parseResumeText(rawText: string): ParsedResumeContent {
  const lines = rawText
    .replace(/\r\n/g, "\n")
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);

  const headerLines: string[] = [];
  const buckets: Record<SectionKey, string[]> = {
    summary: [],
    experience: [],
    education: [],
    projects: [],
    skills: [],
    languages: [],
    certifications: [],
  };

  let activeSection: SectionKey | null = null;

  for (const line of lines) {
    const heading = detectSectionHeading(line);
    if (heading) {
      activeSection = heading;
      continue;
    }

    if (activeSection === null) {
      headerLines.push(line);
    } else {
      buckets[activeSection].push(line);
    }
  }

  const basics = parseHeaderBasics(headerLines);
  if (buckets.summary.length > 0) {
    basics.summary = buckets.summary.join(" ");
  }

  const sections: ListSections = {
    experience: parseExperience(buckets.experience),
    education: parseEducation(buckets.education),
    projects: parseProjects(buckets.projects),
    skills: parseSkills(buckets.skills),
    languages: parseLanguages(buckets.languages),
    certifications: parseCertifications(buckets.certifications),
  };

  const populatedSections: SectionKey[] = [];
  if (basics.summary) populatedSections.push("summary");
  (Object.keys(sections) as (keyof ListSections)[]).forEach((key) => {
    if (sections[key].length > 0) populatedSections.push(key);
  });

  return { basics, sections, populatedSections };
}
