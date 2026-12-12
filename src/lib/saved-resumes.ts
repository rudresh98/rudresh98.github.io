import type { Resume } from "@/folio/lib/resume/types";

export const ACTIVE_RESUME_STORAGE_KEY = "folio:resume:v1";
export const SAVED_RESUMES_STORAGE_KEY = "folio:saved-resumes:v1";
const MAX_SAVED_RESUMES = 20;

export type SavedResumeRecord = {
  id: string;
  ownerUid: string;
  label: string;
  savedAt: string;
  resume: Resume;
};

export type ResumeSummary = {
  name: string;
  title: string;
  email: string;
  template: string;
  paper: string;
  experienceCount: number;
  educationCount: number;
  projectCount: number;
  skillCount: number;
};

function isResumeObject(value: unknown): value is Resume {
  if (!value || typeof value !== "object") return false;
  const r = value as Partial<Resume>;
  return (
    r.version === 1 &&
    typeof r.basics === "object" &&
    r.basics !== null &&
    typeof r.sections === "object" &&
    r.sections !== null &&
    Array.isArray(r.sectionOrder) &&
    typeof r.design === "object" &&
    r.design !== null
  );
}

export function readActiveResume(): Resume | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(ACTIVE_RESUME_STORAGE_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    return isResumeObject(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

function readAllSnapshots(): SavedResumeRecord[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(SAVED_RESUMES_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is SavedResumeRecord =>
        Boolean(item) &&
        typeof item === "object" &&
        typeof (item as SavedResumeRecord).id === "string" &&
        typeof (item as SavedResumeRecord).ownerUid === "string" &&
        typeof (item as SavedResumeRecord).label === "string" &&
        typeof (item as SavedResumeRecord).savedAt === "string" &&
        isResumeObject((item as SavedResumeRecord).resume),
    );
  } catch {
    return [];
  }
}

function writeAllSnapshots(records: SavedResumeRecord[]) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(
      SAVED_RESUMES_STORAGE_KEY,
      JSON.stringify(records.slice(0, MAX_SAVED_RESUMES)),
    );
  } catch {
    /* Storage full or blocked: keep the UI working without throwing. */
  }
}

export function listSavedResumes(
  ownerUid?: string | null,
): SavedResumeRecord[] {
  const all = readAllSnapshots();
  const visible = ownerUid
    ? all.filter((r) => r.ownerUid === ownerUid || r.ownerUid === "local")
    : all.filter((r) => r.ownerUid === "local");
  return [...visible].sort(
    (a, b) => Date.parse(b.savedAt) - Date.parse(a.savedAt),
  );
}

export function saveResumeSnapshot(
  resume: Resume,
  options: {
    id?: string;
    ownerUid?: string | null;
    label?: string;
  } = {},
): SavedResumeRecord {
  const ownerUid = options.ownerUid || "local";
  const defaultLabel =
    resume.basics.name.trim() ||
    resume.basics.title.trim() ||
    "Untitled Resume";
  const label = options.label?.trim() || defaultLabel;
  const id =
    options.id ??
    (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
      ? crypto.randomUUID()
      : `resume-${Date.now().toString(36)}`);
  const record: SavedResumeRecord = {
    id,
    ownerUid,
    label,
    savedAt: new Date().toISOString(),
    resume,
  };
  const existing = readAllSnapshots().filter((item) => item.id !== id);
  writeAllSnapshots([record, ...existing]);
  return record;
}

export function saveActiveResumeSnapshotForUser(
  resume: Resume,
  ownerUid?: string | null,
): SavedResumeRecord {
  const uid = ownerUid || "local";
  return saveResumeSnapshot(resume, {
    id: `latest:${uid}`,
    ownerUid: uid,
    label:
      resume.basics.name.trim() ||
      resume.basics.title.trim() ||
      "My Folio Resume",
  });
}

export function deleteSavedResume(id: string) {
  const next = readAllSnapshots().filter((item) => item.id !== id);
  writeAllSnapshots(next);
}

export function activateSavedResume(id: string): Resume | null {
  const match = readAllSnapshots().find((item) => item.id === id);
  if (!match || typeof window === "undefined") return null;
  try {
    window.localStorage.setItem(
      ACTIVE_RESUME_STORAGE_KEY,
      JSON.stringify(match.resume),
    );
  } catch {
    return null;
  }
  return match.resume;
}

export function resumeSummary(resume: Resume): ResumeSummary {
  return {
    name: resume.basics.name.trim() || "Untitled Resume",
    title: resume.basics.title.trim(),
    email: resume.basics.email.trim(),
    template: resume.design.template,
    paper: resume.design.paper === "letter" ? "US Letter" : "A4",
    experienceCount: resume.sections.experience.length,
    educationCount: resume.sections.education.length,
    projectCount: resume.sections.projects.length,
    skillCount: resume.sections.skills.length,
  };
}
