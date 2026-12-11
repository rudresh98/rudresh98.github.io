import { useSyncExternalStore } from "react";
import {
  DEFAULT_METRICS,
  DEFAULT_STYLE,
  FONT_SCALE_OPTIONS,
  SPACING_OPTIONS,
} from "./design-options";
import {
  createBlankResume,
  DEFAULT_SECTION_META,
  SAMPLE_RESUME,
} from "./sample";
import { customIdOf, customKey, isCustomKey } from "./sections";
import type { ParsedResumeContent } from "./parse-resume";
import type {
  CustomEntry,
  CustomSectionKey,
  Design,
  Resume,
  SectionKey,
  SectionMeta,
  Spacing,
  SpacingMetrics,
  StyleOptions,
  TemplateId,
} from "./types";

const STORAGE_KEY = "folio:resume:v1";

const listeners = new Set<() => void>();
let current: Resume | null = null;

function isResume(value: unknown): value is Resume {
  if (!value || typeof value !== "object") return false;
  const r = value as Partial<Resume>;
  return (
    r.version === 1 &&
    typeof r.basics === "object" &&
    typeof r.sections === "object" &&
    Array.isArray(r.sectionOrder) &&
    typeof r.design === "object"
  );
}

// Fill in anything an older or hand-edited save might be missing, so the
// templates can rely on every section and meta entry existing.
function normalize(r: Resume): Resume {
  const customSections: Record<string, CustomEntry[]> =
    r.customSections && typeof r.customSections === "object"
      ? r.customSections
      : {};
  const sectionMeta: Record<SectionKey, SectionMeta> = {
    ...DEFAULT_SECTION_META,
    ...r.sectionMeta,
  };
  const order: SectionKey[] = [];
  const addKey = (key: SectionKey) => {
    if (order.includes(key)) return;
    if (isCustomKey(key) && !sectionMeta[key]) {
      sectionMeta[key] = { title: "Custom section", visible: true };
    }
    order.push(key);
  };
  for (const key of r.sectionOrder) {
    if (key in DEFAULT_SECTION_META) addKey(key);
    else if (isCustomKey(key) && customIdOf(key) in customSections) addKey(key);
  }
  for (const key of Object.keys(DEFAULT_SECTION_META) as SectionKey[])
    addKey(key);
  for (const id of Object.keys(customSections)) addKey(customKey(id));
  // Migrate older saves that only stored fontScale/spacing into metrics.
  const legacyScale = FONT_SCALE_OPTIONS.find(
    (s) => s.id === r.design.fontScale,
  );
  const legacySpacing = SPACING_OPTIONS.find((s) => s.id === r.design.spacing);
  const fallbackMetrics: SpacingMetrics = {
    ...DEFAULT_METRICS,
    ...(legacyScale ? { fontSize: legacyScale.pt } : null),
    ...(legacySpacing ? legacySpacing.metrics : null),
  };

  return {
    ...SAMPLE_RESUME,
    ...r,
    basics: {
      ...SAMPLE_RESUME.basics,
      ...r.basics,
      github: r.basics?.github ?? "",
      links: Array.isArray(r.basics?.links) ? r.basics.links : [],
    },
    sections: { ...createBlankResume(r.design).sections, ...r.sections },
    customSections,
    sectionOrder: order,
    sectionMeta,
    design: {
      ...SAMPLE_RESUME.design,
      ...r.design,
      metrics: { ...fallbackMetrics, ...r.design.metrics },
      style: { ...DEFAULT_STYLE, ...r.design.style },
    },
  };
}

function read(): Resume {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed: unknown = JSON.parse(raw);
      if (isResume(parsed)) return normalize(parsed);
    }
  } catch {
    // Corrupt or inaccessible storage falls through to the sample resume.
  }
  return SAMPLE_RESUME;
}

function getSnapshot(): Resume {
  if (current === null) current = read();
  return current;
}

function getServerSnapshot(): Resume {
  return SAMPLE_RESUME;
}

function emit() {
  for (const listener of listeners) listener();
}

function onStorage(event: StorageEvent) {
  if (event.key !== STORAGE_KEY) return;
  current = read();
  emit();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  if (listeners.size === 1) window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) window.removeEventListener("storage", onStorage);
  };
}

export function useResume(): Resume {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export function setResume(next: Resume | ((prev: Resume) => Resume)) {
  const prev = getSnapshot();
  current = typeof next === "function" ? next(prev) : next;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(current));
  } catch {
    // Storage full or blocked: keep the in-memory edit anyway.
  }
  emit();
}

export function updateDesign(patch: Partial<Design>) {
  setResume((r) => ({ ...r, design: { ...r.design, ...patch } }));
}

export function resetToSample() {
  setResume((r) => ({ ...SAMPLE_RESUME, design: r.design }));
}

export function clearResume() {
  setResume((r) => createBlankResume(r.design));
}

export function updateStyle(patch: Partial<StyleOptions>) {
  setResume((r) => ({
    ...r,
    design: { ...r.design, style: { ...r.design.style, ...patch } },
  }));
}

export function resetStyle() {
  updateDesign({ style: DEFAULT_STYLE });
}

export function updateMetrics(patch: Partial<SpacingMetrics>) {
  setResume((r) => ({
    ...r,
    design: { ...r.design, metrics: { ...r.design.metrics, ...patch } },
  }));
}

export function applySpacingPreset(spacing: Spacing) {
  const preset =
    SPACING_OPTIONS.find((s) => s.id === spacing) ?? SPACING_OPTIONS[1];
  setResume((r) => ({
    ...r,
    design: {
      ...r.design,
      spacing,
      metrics: { ...r.design.metrics, ...preset.metrics },
    },
  }));
}

export function resetMetrics() {
  updateDesign({
    fontScale: "medium",
    spacing: "normal",
    metrics: DEFAULT_METRICS,
  });
}

/** Adds a user-created section at the end of the resume and returns its key. */
export function addCustomSection(title: string): CustomSectionKey {
  const id = crypto.randomUUID();
  const key = customKey(id);
  setResume((r) => ({
    ...r,
    customSections: { ...r.customSections, [id]: [] },
    sectionMeta: {
      ...r.sectionMeta,
      [key]: { title: title.trim() || "Custom section", visible: true },
    },
    sectionOrder: [...r.sectionOrder, key],
  }));
  return key;
}

export function removeCustomSection(key: CustomSectionKey) {
  setResume((r) => {
    const customSections = { ...r.customSections };
    delete customSections[customIdOf(key)];
    const sectionMeta = { ...r.sectionMeta };
    delete sectionMeta[key];
    return {
      ...r,
      customSections,
      sectionMeta,
      sectionOrder: r.sectionOrder.filter((k) => k !== key),
    };
  });
}

export function updateCustomEntries(
  id: string,
  fn: (items: CustomEntry[]) => CustomEntry[],
) {
  setResume((r) => ({
    ...r,
    customSections: {
      ...r.customSections,
      [id]: fn(r.customSections[id] ?? []),
    },
  }));
}

export function importResumeContent(
  parsed: ParsedResumeContent,
  templateId?: TemplateId,
) {
  setResume((prev) => {
    const nextMeta = { ...prev.sectionMeta };
    for (const key of parsed.populatedSections) {
      if (nextMeta[key]) {
        nextMeta[key] = { ...nextMeta[key], visible: true };
      }
    }

    return {
      ...prev,
      basics: parsed.basics,
      sections: parsed.sections,
      sectionMeta: nextMeta,
      design: templateId
        ? { ...prev.design, template: templateId }
        : prev.design,
    };
  });
}
