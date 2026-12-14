export type TemplateId =
  | "meridian"
  | "ledger"
  | "atlas"
  | "harbor"
  | "summit"
  | "quill"
  | "monogram"
  | "chronicle"
  | "trail"
  | "keystone"
  | "facet"
  | "duet"
  | "executive"
  | "atlantic"
  | "mercury"
  | "cobalt"
  | "frame"
  | "gridline"
  | "horizon"
  | "baseline"
  | "panel"
  | "editorial"
  | "compact"
  | "vivid"
  | "saffron"
  | "mckinsey"
  | "steady"
  | "clay"
  | "midnight"
  | "blush"
  | "milestone";

export type TemplateCategory =
  "simple" | "modern" | "executive" | "creative" | "compact";

export type FontId =
  | "geist"
  | "inter"
  | "plex"
  | "dm-sans"
  | "lato"
  | "plus-jakarta"
  | "source-serif"
  | "lora"
  | "merriweather"
  | "eb-garamond"
  | "dm-mono"
  | "jetbrains-mono";
export type FontScale = "small" | "medium" | "large";
export type Spacing = "compact" | "normal" | "relaxed";
export type Paper = "a4" | "letter";

export type ProfilePlatform =
  | "portfolio"
  | "github"
  | "linkedin"
  | "x"
  | "dribbble"
  | "behance"
  | "medium"
  | "youtube"
  | "stackoverflow"
  | "kaggle"
  | "other";

export interface ProfileLink {
  id: string;
  platform: ProfilePlatform;
  url: string;
}

export interface Basics {
  name: string;
  title: string;
  email: string;
  phone: string;
  location: string;
  website: string;
  linkedin: string;
  github?: string;
  links?: ProfileLink[];
  summary: string;
}

export interface ExperienceEntry {
  id: string;
  role: string;
  company: string;
  location: string;
  start: string;
  end: string;
  description: string;
}

export interface EducationEntry {
  id: string;
  degree: string;
  school: string;
  location: string;
  start: string;
  end: string;
  description: string;
}

export interface ProjectEntry {
  id: string;
  name: string;
  subtitle: string;
  link: string;
  start: string;
  end: string;
  description: string;
}

export interface SkillEntry {
  id: string;
  name: string;
  keywords: string;
}

export interface LanguageEntry {
  id: string;
  name: string;
  level: string;
}

export interface CertificationEntry {
  id: string;
  name: string;
  issuer: string;
  date: string;
}

export interface ListSections {
  experience: ExperienceEntry[];
  education: EducationEntry[];
  projects: ProjectEntry[];
  skills: SkillEntry[];
  languages: LanguageEntry[];
  certifications: CertificationEntry[];
}

/** One entry in a user-created section (awards, volunteering, publications...). */
export interface CustomEntry {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  description: string;
}

export type ListSectionKey = keyof ListSections;
/** Keys for user-created sections are `custom:<id>`. */
export type CustomSectionKey = `custom:${string}`;
export type SectionKey = "summary" | ListSectionKey | CustomSectionKey;

export interface SectionMeta {
  title: string;
  visible: boolean;
}

/**
 * Fine-grained spacing and sizing controls, matching FlowCV-style sliders.
 */
export interface SpacingMetrics {
  /** Base font size in pt (8 – 12.5). */
  fontSize: number;
  /** Unitless line height (1.1 – 1.9). */
  lineHeight: number;
  /** Left & right page padding in mm (8 – 26). */
  marginX: number;
  /** Top & bottom page padding in mm (8 – 26). */
  marginY: number;
  /** Vertical gap between sections in em (0.5 – 2.4). */
  sectionGap: number;
  /** Vertical gap between entries within a section in em (0.3 – 1.8). */
  entryGap: number;
  /** Horizontal gap between inline items (contacts, tags, inline lists) in em (0.3 – 1.6). */
  inlineGap: number;
}

/**
 * Fine-grained layout choices layered on top of a template. "template" means
 * keep whatever that template does by default.
 */
export interface StyleOptions {
  /** Header alignment override. */
  headerAlign: "template" | "left" | "center" | "right";
  /** Relative scale for the candidate's name. */
  nameSize: "small" | "medium" | "large" | "xlarge";
  /** Font weight for the candidate's name. */
  nameWeight: "normal" | "semibold" | "bold";
  /** Whether the professional title sits below the name or inline beside it. */
  titlePosition: "below" | "inline";
  /** Which line leads an entry: the role/degree, or the employer/school. */
  titleOrder: "title-first" | "org-first";
  /** Employer/school on its own line, or on the same line as the title. */
  orgPlacement: "below" | "beside";
  /** City/location on its own line below, or on the same line as the title. */
  locationPlacement: "below" | "inline";
  /** Visual emphasis for the employer/school subtitle. */
  subtitleStyle: "normal" | "italic" | "bold";
  datePlacement: "template" | "right" | "below";
  contactLayout: "template" | "inline" | "stacked";
  contactSeparator: "space" | "dot" | "bar" | "bullet" | "slash";
  /** Show small icons next to email, phone, location, website, and LinkedIn. */
  contactIcons: boolean;
  /** How contact details are displayed: text only, icon + text, links as icons, or icons only. */
  contactDisplay?: "text" | "icons-text" | "links-icons" | "icons-only";
  skillsLayout:
    | "template"
    | "single-line"
    | "bullets"
    | "bullet-line"
    | "inline"
    | "block"
    | "tags"
    | "grid";
  skillsSeparator: "comma" | "dot" | "bar";
  /** Show category/group labels (e.g. "Design", "Tools") or flatten into a single skills list. */
  skillsShowGroups: boolean;
  languagesLayout: "block" | "inline" | "bullets" | "tags";
  headingStyle: "template" | "plain" | "underline" | "line" | "bar" | "pill";
  headingCase: "template" | "upper" | "as-typed";
  headingSize: "small" | "medium" | "large";
  bullet: "dot" | "square" | "dash" | "arrow" | "none";
}

export interface Design {
  template: TemplateId;
  accent: string;
  font: FontId;
  fontScale: FontScale;
  spacing: Spacing;
  paper: Paper;
  metrics: SpacingMetrics;
  style: StyleOptions;
}

export interface Resume {
  version: 1;
  basics: Basics;
  sections: ListSections;
  /** Entries for user-created sections, keyed by the section id (see `customKey`). */
  customSections: Record<string, CustomEntry[]>;
  sectionOrder: SectionKey[];
  sectionMeta: Record<SectionKey, SectionMeta>;
  design: Design;
}
