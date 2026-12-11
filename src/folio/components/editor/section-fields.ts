import type {
  CustomEntry,
  ListSectionKey,
  ListSections,
} from "@/folio/lib/resume/types";

type Entry<K extends ListSectionKey> = ListSections[K][number];

/** A text field on an entry editor, as the editor renders it. */
export interface EditableField {
  key: string;
  label: string;
  placeholder?: string;
  multiline?: boolean;
  /** Takes half the row on wider panels. */
  half?: boolean;
}

export interface FieldDef<K extends ListSectionKey> extends EditableField {
  key: Exclude<keyof Entry<K>, "id"> & string;
}

const DESCRIPTION_PLACEHOLDER =
  "- Shipped a thing that moved a number by 20%\n- Led a team of four";
const BULLET_PLACEHOLDER = "- Optional details, one point per line";

export const SECTION_FIELDS: { [K in ListSectionKey]: FieldDef<K>[] } = {
  experience: [
    { key: "role", label: "Job title", placeholder: "Product Designer" },
    { key: "company", label: "Employer", placeholder: "Acme Inc.", half: true },
    {
      key: "location",
      label: "Location",
      placeholder: "Berlin, Germany",
      half: true,
    },
    { key: "start", label: "Start", placeholder: "Mar 2021", half: true },
    { key: "end", label: "End", placeholder: "Present", half: true },
    {
      key: "description",
      label: "Description",
      multiline: true,
      placeholder: DESCRIPTION_PLACEHOLDER,
    },
  ],
  education: [
    { key: "degree", label: "Degree", placeholder: "B.Sc. Computer Science" },
    {
      key: "school",
      label: "School",
      placeholder: "University of Toronto",
      half: true,
    },
    {
      key: "location",
      label: "Location",
      placeholder: "Toronto, ON",
      half: true,
    },
    { key: "start", label: "Start", placeholder: "2016", half: true },
    { key: "end", label: "End", placeholder: "2020", half: true },
    {
      key: "description",
      label: "Details",
      multiline: true,
      placeholder: "Thesis, honors, relevant coursework",
    },
  ],
  projects: [
    { key: "name", label: "Project name", placeholder: "Open Forms Kit" },
    {
      key: "subtitle",
      label: "One-line summary",
      placeholder: "Accessible form components",
    },
    { key: "link", label: "Link", placeholder: "github.com/you/project" },
    { key: "start", label: "Start", placeholder: "2022", half: true },
    { key: "end", label: "End", placeholder: "Present", half: true },
    {
      key: "description",
      label: "Description",
      multiline: true,
      placeholder: DESCRIPTION_PLACEHOLDER,
    },
  ],
  skills: [
    { key: "name", label: "Group", placeholder: "Languages" },
    {
      key: "keywords",
      label: "Skills, separated by commas",
      placeholder: "TypeScript, Go, SQL",
    },
  ],
  languages: [
    { key: "name", label: "Language", placeholder: "French", half: true },
    { key: "level", label: "Level", placeholder: "Fluent", half: true },
  ],
  certifications: [
    {
      key: "name",
      label: "Certification",
      placeholder: "AWS Certified Solutions Architect",
    },
    {
      key: "issuer",
      label: "Issuer",
      placeholder: "Amazon Web Services",
      half: true,
    },
    { key: "date", label: "Date", placeholder: "2024", half: true },
  ],
};

/** Fields shared by every user-created section. */
export const CUSTOM_ENTRY_FIELDS: EditableField[] = [
  { key: "title", label: "Heading", placeholder: "Best Design Award" },
  {
    key: "subtitle",
    label: "Subtitle",
    placeholder: "Issued by, organisation or role",
    half: true,
  },
  { key: "date", label: "Date", placeholder: "2024", half: true },
  {
    key: "description",
    label: "Details",
    multiline: true,
    placeholder: BULLET_PLACEHOLDER,
  },
];

export function emptyCustomEntry(): CustomEntry {
  return {
    id: crypto.randomUUID(),
    title: "",
    subtitle: "",
    date: "",
    description: "",
  };
}

export function emptyEntry<K extends ListSectionKey>(key: K): Entry<K> {
  const entry: Record<string, string> = { id: crypto.randomUUID() };
  for (const field of SECTION_FIELDS[key]) entry[field.key] = "";
  return entry as unknown as Entry<K>;
}

const LABEL_FIELDS: { [K in ListSectionKey]: (e: Entry<K>) => string } = {
  experience: (e) => [e.role, e.company].filter(Boolean).join(" at "),
  education: (e) => [e.degree, e.school].filter(Boolean).join(", "),
  projects: (e) => e.name,
  skills: (e) => e.name || e.keywords,
  languages: (e) => e.name,
  certifications: (e) => e.name,
};

export function entryLabel<K extends ListSectionKey>(
  key: K,
  entry: Entry<K>,
): string {
  return LABEL_FIELDS[key](entry) || "Untitled";
}

const span = (start: string, end: string) =>
  [start, end].filter(Boolean).join(" – ");
const joined = (...parts: string[]) => parts.filter(Boolean).join(" · ");

/** The two lines of an entry's row: what it is, then where and when. */
const ROW_FIELDS: {
  [K in ListSectionKey]: (e: Entry<K>) => [title: string, meta: string];
} = {
  experience: (e) => [
    e.role || e.company,
    joined(e.role ? e.company : "", span(e.start, e.end)),
  ],
  education: (e) => [
    e.degree || e.school,
    joined(e.degree ? e.school : "", span(e.start, e.end)),
  ],
  projects: (e) => [e.name, e.subtitle || span(e.start, e.end)],
  skills: (e) => [e.name || e.keywords, e.name ? e.keywords : ""],
  languages: (e) => [e.name, e.level],
  certifications: (e) => [e.name, joined(e.issuer, e.date)],
};

export function entryRow<K extends ListSectionKey>(
  key: K,
  entry: Entry<K>,
): { title: string; meta: string } {
  const [title, meta] = ROW_FIELDS[key](entry);
  return { title: title || "Untitled", meta };
}

export function customEntryRow(entry: CustomEntry): {
  title: string;
  meta: string;
} {
  return {
    title: entry.title || entry.subtitle || "Untitled",
    meta: joined(entry.title ? entry.subtitle : "", entry.date),
  };
}

/** The word a collapsed section uses for each entry: the employer, not the job title. */
const GIST_FIELDS: { [K in ListSectionKey]: (e: Entry<K>) => string } = {
  experience: (e) => e.company || e.role,
  education: (e) => e.school || e.degree,
  projects: (e) => e.name,
  skills: (e) => e.name || e.keywords,
  languages: (e) => e.name,
  certifications: (e) => e.name,
};

export function sectionGist<K extends ListSectionKey>(
  key: K,
  items: Entry<K>[],
): string {
  return items
    .map((e) => GIST_FIELDS[key](e))
    .filter(Boolean)
    .join(", ");
}

export const ADD_LABELS: Record<ListSectionKey, string> = {
  experience: "Add position",
  education: "Add education",
  projects: "Add project",
  skills: "Add skill group",
  languages: "Add language",
  certifications: "Add certification",
};
