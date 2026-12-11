import type {
  FontId,
  FontScale,
  Paper,
  Spacing,
  SpacingMetrics,
  StyleOptions,
} from "./types";

// Every swatch keeps at least 4.5:1 contrast against white, since several
// templates set white text on the accent color.
export const ACCENT_SWATCHES = [
  { name: "Navy", value: "#1f3a5f" },
  { name: "Ink", value: "#1c1917" },
  { name: "Forest", value: "#2f5d46" },
  { name: "Teal", value: "#0f5e63" },
  { name: "Terracotta", value: "#a8401c" },
  { name: "Plum", value: "#6b3a5b" },
  { name: "Slate", value: "#3b4a5c" },
  { name: "Ochre", value: "#7a5200" },
] as const;

export const FONT_OPTIONS: {
  id: FontId;
  label: string;
  category: "Sans" | "Serif" | "Mono";
  cssVar: string;
}[] = [
  {
    id: "inter",
    label: "Inter",
    category: "Sans",
    cssVar: "var(--font-inter)",
  },
  {
    id: "geist",
    label: "Geist",
    category: "Sans",
    cssVar: "var(--font-geist-sans)",
  },
  {
    id: "plex",
    label: "IBM Plex Sans",
    category: "Sans",
    cssVar: "var(--font-plex)",
  },
  {
    id: "dm-sans",
    label: "DM Sans",
    category: "Sans",
    cssVar: "var(--font-dm-sans)",
  },
  { id: "lato", label: "Lato", category: "Sans", cssVar: "var(--font-lato)" },
  {
    id: "plus-jakarta",
    label: "Plus Jakarta",
    category: "Sans",
    cssVar: "var(--font-plus-jakarta)",
  },
  {
    id: "source-serif",
    label: "Source Serif",
    category: "Serif",
    cssVar: "var(--font-source-serif)",
  },
  { id: "lora", label: "Lora", category: "Serif", cssVar: "var(--font-lora)" },
  {
    id: "merriweather",
    label: "Merriweather",
    category: "Serif",
    cssVar: "var(--font-merriweather)",
  },
  {
    id: "eb-garamond",
    label: "EB Garamond",
    category: "Serif",
    cssVar: "var(--font-eb-garamond)",
  },
  {
    id: "dm-mono",
    label: "DM Mono",
    category: "Mono",
    cssVar: "var(--font-dm-mono)",
  },
  {
    id: "jetbrains-mono",
    label: "JetBrains Mono",
    category: "Mono",
    cssVar: "var(--font-jetbrains-mono)",
  },
];

export const FONT_SCALE_OPTIONS: {
  id: FontScale;
  label: string;
  size: string;
  pt: number;
}[] = [
  { id: "small", label: "Small", size: "9.25pt", pt: 9.25 },
  { id: "medium", label: "Medium", size: "10pt", pt: 10 },
  { id: "large", label: "Large", size: "11pt", pt: 11 },
];

export const SPACING_OPTIONS: {
  id: Spacing;
  label: string;
  gap: string;
  lineHeight: string;
  metrics: Partial<SpacingMetrics>;
}[] = [
  {
    id: "compact",
    label: "Compact",
    gap: "0.9em",
    lineHeight: "1.32",
    metrics: {
      lineHeight: 1.32,
      marginX: 12,
      marginY: 10,
      sectionGap: 0.9,
      entryGap: 0.55,
      inlineGap: 0.65,
    },
  },
  {
    id: "normal",
    label: "Normal",
    gap: "1.15em",
    lineHeight: "1.4",
    metrics: {
      lineHeight: 1.4,
      marginX: 15,
      marginY: 13,
      sectionGap: 1.15,
      entryGap: 0.8,
      inlineGap: 0.85,
    },
  },
  {
    id: "relaxed",
    label: "Relaxed",
    gap: "1.75em",
    lineHeight: "1.55",
    metrics: {
      lineHeight: 1.55,
      marginX: 18,
      marginY: 16,
      sectionGap: 1.6,
      entryGap: 1.1,
      inlineGap: 1.05,
    },
  },
];

export const PAPER_OPTIONS: {
  id: Paper;
  label: string;
  width: string;
  height: string;
  widthPx: number;
  heightPx: number;
}[] = [
  {
    id: "a4",
    label: "A4",
    width: "210mm",
    height: "297mm",
    widthPx: 793.7,
    heightPx: 1122.5,
  },
  {
    id: "letter",
    label: "US Letter",
    width: "8.5in",
    height: "11in",
    widthPx: 816,
    heightPx: 1056,
  },
];

export function getPaper(id: Paper) {
  return PAPER_OPTIONS.find((p) => p.id === id) ?? PAPER_OPTIONS[0];
}

export const DEFAULT_METRICS: SpacingMetrics = {
  fontSize: 10,
  lineHeight: 1.4,
  marginX: 15,
  marginY: 13,
  sectionGap: 1.15,
  entryGap: 0.8,
  inlineGap: 0.85,
};

export const NAME_SIZE_SCALE: Record<StyleOptions["nameSize"], string> = {
  small: "0.85",
  medium: "1",
  large: "1.15",
  xlarge: "1.3",
};

export const NAME_WEIGHT_VALUE: Record<StyleOptions["nameWeight"], string> = {
  normal: "400",
  semibold: "600",
  bold: "700",
};

export const HEADING_SIZE_SCALE: Record<StyleOptions["headingSize"], string> = {
  small: "0.9",
  medium: "1",
  large: "1.15",
};

export const DEFAULT_STYLE: StyleOptions = {
  headerAlign: "template",
  nameSize: "medium",
  nameWeight: "semibold",
  titlePosition: "below",
  titleOrder: "title-first",
  orgPlacement: "below",
  locationPlacement: "below",
  subtitleStyle: "normal",
  datePlacement: "template",
  contactLayout: "template",
  contactSeparator: "space",
  contactIcons: false,
  contactDisplay: "text",
  skillsLayout: "template",
  skillsSeparator: "comma",
  skillsShowGroups: true,
  languagesLayout: "block",
  headingStyle: "template",
  headingCase: "template",
  headingSize: "medium",
  bullet: "dot",
};
