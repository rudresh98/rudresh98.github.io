import type { CustomSectionKey, SectionKey } from "./types";

const CUSTOM_PREFIX = "custom:";

/** Section key used in `sectionOrder` / `sectionMeta` for a user-created section. */
export function customKey(id: string): CustomSectionKey {
  return `${CUSTOM_PREFIX}${id}` as CustomSectionKey;
}

export function isCustomKey(key: SectionKey): key is CustomSectionKey {
  return key.startsWith(CUSTOM_PREFIX);
}

export function customIdOf(key: CustomSectionKey): string {
  return key.slice(CUSTOM_PREFIX.length);
}

/** Presets offered when adding a section that the built-in list doesn't cover. */
export const CUSTOM_SECTION_PRESETS = [
  "Awards",
  "Volunteering",
  "Publications",
  "Presentations",
  "Patents",
  "Interests",
  "Hobbies",
  "Memberships",
  "Courses",
  "Scholarships",
  "References",
] as const;
