import type { ComponentType } from "react";
import type {
  Design,
  TemplateCategory,
  TemplateId,
} from "@/folio/lib/resume/types";
import { Atlantic } from "./atlantic";
import { Atlas } from "./atlas";
import { Baseline } from "./baseline";
import { Blush } from "./blush";
import { Chronicle } from "./chronicle";
import { Clay } from "./clay";
import { Cobalt } from "./cobalt";
import { Compact } from "./compact";
import { Duet } from "./duet";
import { Editorial } from "./editorial";
import { Executive } from "./executive";
import { Facet } from "./facet";
import { Frame } from "./frame";
import { Gridline } from "./gridline";
import { Harbor } from "./harbor";
import { Horizon } from "./horizon";
import { Keystone } from "./keystone";
import { Ledger } from "./ledger";
import { McKinsey } from "./mckinsey";
import { Mercury } from "./mercury";
import { Meridian } from "./meridian";
import { Midnight } from "./midnight";
import { Milestone } from "./milestone";
import { Monogram } from "./monogram";
import { Panel } from "./panel";
import { Quill } from "./quill";
import { Saffron } from "./saffron";
import type { TemplateProps } from "./shared";
import { Steady } from "./steady";
import { Summit } from "./summit";
import { Trail } from "./trail";
import { Vivid } from "./vivid";

export interface TemplateInfo {
  id: TemplateId;
  name: string;
  category: TemplateCategory;
  layout: string;
  description: string;
  /** Accent and font used when showing this template off in the gallery. */
  showcase: Partial<Design>;
  Component: ComponentType<TemplateProps>;
}

export const TEMPLATE_CATEGORIES: {
  id: "all" | TemplateCategory;
  label: string;
}[] = [
  { id: "all", label: "All" },
  { id: "simple", label: "Simple" },
  { id: "modern", label: "Modern" },
  { id: "executive", label: "Executive" },
  { id: "creative", label: "Creative" },
  { id: "compact", label: "Compact" },
];

export const TEMPLATES: TemplateInfo[] = [
  {
    id: "meridian",
    name: "Meridian",
    category: "simple",
    layout: "One column",
    description:
      "A dependable single column with accent rules. Works for almost any role.",
    showcase: { accent: "#1f3a5f", font: "inter" },
    Component: Meridian,
  },
  {
    id: "atlantic",
    name: "Atlantic",
    category: "modern",
    layout: "Dark sidebar left",
    description:
      "Deep accent sidebar with structured dividers and high-contrast main column.",
    showcase: { accent: "#1f3a5f", font: "inter" },
    Component: Atlantic,
  },
  {
    id: "executive",
    name: "Executive",
    category: "executive",
    layout: "Classic corporate",
    description:
      "McKinsey-style centered header, crisp dark rules and single-line skills.",
    showcase: { accent: "#1c1917", font: "source-serif" },
    Component: Executive,
  },
  {
    id: "mercury",
    name: "Mercury",
    category: "modern",
    layout: "Tinted header, 2-col",
    description: "Soft tinted top header wash over a balanced two-column body.",
    showcase: { accent: "#0f5e63", font: "geist" },
    Component: Mercury,
  },
  {
    id: "ledger",
    name: "Ledger",
    category: "simple",
    layout: "One column, centered",
    description:
      "Centered header and ruled headings. Pair it with a serif for a traditional feel.",
    showcase: { accent: "#1c1917", font: "source-serif" },
    Component: Ledger,
  },
  {
    id: "baseline",
    name: "Baseline",
    category: "simple",
    layout: "Minimal single column",
    description:
      "Calm, ultra-clean single column with short accent underlines.",
    showcase: { accent: "#3b4a5c", font: "inter" },
    Component: Baseline,
  },
  {
    id: "cobalt",
    name: "Cobalt",
    category: "modern",
    layout: "Top bar, split header",
    description:
      "Bold top accent strip, split header and modern vertical heading bars.",
    showcase: { accent: "#1f3a5f", font: "plex" },
    Component: Cobalt,
  },
  {
    id: "atlas",
    name: "Atlas",
    category: "modern",
    layout: "Sidebar left",
    description:
      "A full-height color sidebar for contact details, skills and languages.",
    showcase: { accent: "#2f5d46", font: "plex" },
    Component: Atlas,
  },
  {
    id: "harbor",
    name: "Harbor",
    category: "modern",
    layout: "Sidebar right",
    description:
      "Experience first, with education and skills in a soft tinted column.",
    showcase: { accent: "#0f5e63", font: "inter" },
    Component: Harbor,
  },
  {
    id: "horizon",
    name: "Horizon",
    category: "modern",
    layout: "Banner + tinted left",
    description:
      "Solid color banner on top with a soft tinted sidebar down the left.",
    showcase: { accent: "#2f5d46", font: "inter" },
    Component: Horizon,
  },
  {
    id: "panel",
    name: "Panel",
    category: "executive",
    layout: "Summary callout, 2-col",
    description:
      "Highlights your summary in a tinted panel above a two-column layout.",
    showcase: { accent: "#3b4a5c", font: "plex" },
    Component: Panel,
  },
  {
    id: "gridline",
    name: "Gridline",
    category: "compact",
    layout: "Swiss hairline grid",
    description:
      "Crisp hairline grid with left metadata column and generous right main flow.",
    showcase: { accent: "#1c1917", font: "geist" },
    Component: Gridline,
  },
  {
    id: "compact",
    name: "Precision",
    category: "compact",
    layout: "Dense 1-page",
    description:
      "High-density single-page layout with inline title and 2-column skills grid.",
    showcase: { accent: "#0f5e63", font: "inter" },
    Component: Compact,
  },
  {
    id: "summit",
    name: "Summit",
    category: "modern",
    layout: "Header banner",
    description:
      "A solid color banner up top and plenty of room for detail below.",
    showcase: { accent: "#a8401c", font: "geist" },
    Component: Summit,
  },
  {
    id: "editorial",
    name: "Editorial",
    category: "executive",
    layout: "Double-rule serif",
    description:
      "Magazine-inspired oversized name with a classic double-rule divider.",
    showcase: { accent: "#6b3a5b", font: "lora" },
    Component: Editorial,
  },
  {
    id: "frame",
    name: "Frame",
    category: "creative",
    layout: "Framed border",
    description:
      "Distinctive editorial border framing the entire page with centered rules.",
    showcase: { accent: "#2f5d46", font: "source-serif" },
    Component: Frame,
  },
  {
    id: "vivid",
    name: "Accent",
    category: "creative",
    layout: "Inset card, pill badges",
    description:
      "Rounded accent header card, pill section headings and tag skills.",
    showcase: { accent: "#6b3a5b", font: "geist" },
    Component: Vivid,
  },
  {
    id: "quill",
    name: "Quill",
    category: "simple",
    layout: "Title column",
    description:
      "Section titles in their own column and a thin accent edge. Quiet and precise.",
    showcase: { accent: "#6b3a5b", font: "lora" },
    Component: Quill,
  },
  {
    id: "monogram",
    name: "Monogram",
    category: "creative",
    layout: "One column, initials",
    description:
      "Your initials in a solid tile beside your name. Personal without being loud.",
    showcase: { accent: "#0f5e63", font: "inter" },
    Component: Monogram,
  },
  {
    id: "chronicle",
    name: "Chronicle",
    category: "compact",
    layout: "Date column",
    description:
      "Dates in their own column, so a long career reads cleanly from top to bottom.",
    showcase: { accent: "#3b4a5c", font: "source-serif" },
    Component: Chronicle,
  },
  {
    id: "trail",
    name: "Trail",
    category: "creative",
    layout: "Timeline",
    description:
      "Roles hang off a vertical timeline. Good for showing steady progression.",
    showcase: { accent: "#2f5d46", font: "geist" },
    Component: Trail,
  },
  {
    id: "keystone",
    name: "Keystone",
    category: "executive",
    layout: "Split header",
    description:
      "A strong name block with contact details on the right and a heavy accent rule.",
    showcase: { accent: "#1f3a5f", font: "plex" },
    Component: Keystone,
  },
  {
    id: "facet",
    name: "Facet",
    category: "creative",
    layout: "One column, tags",
    description:
      "Tinted heading bars and skills set as tags. Friendly, and still one column.",
    showcase: { accent: "#6b3a5b", font: "inter" },
    Component: Facet,
  },
  {
    id: "duet",
    name: "Duet",
    category: "simple",
    layout: "Two columns",
    description:
      "A letter-spaced header over two columns: experience on the left, the rest on the right.",
    showcase: { accent: "#a8401c", font: "lora" },
    Component: Duet,
  },
  {
    id: "saffron",
    name: "Saffron Line",
    category: "modern",
    layout: "Left bar, inline rules",
    description:
      "Bold left accent bar beside the header with inline-ruled uppercase headings.",
    showcase: { accent: "#b45309", font: "plus-jakarta" },
    Component: Saffron,
  },
  {
    id: "mckinsey",
    name: "McKinsey",
    category: "executive",
    layout: "Consulting 1-column",
    description:
      "Classic consulting layout with uppercase centered header, crisp dark rules and inline skills.",
    showcase: { accent: "#1c1917", font: "eb-garamond" },
    Component: McKinsey,
  },
  {
    id: "steady",
    name: "Steady Form",
    category: "simple",
    layout: "Hairline 2-column",
    description:
      "Full-width header over a clean hairline-divided two-column body.",
    showcase: { accent: "#1f3a5f", font: "dm-sans" },
    Component: Steady,
  },
  {
    id: "clay",
    name: "Clay Right",
    category: "modern",
    layout: "Tinted sidebar right",
    description:
      "Experience-first main column paired with a warm tinted right sidebar and skill tags.",
    showcase: { accent: "#a8401c", font: "lato" },
    Component: Clay,
  },
  {
    id: "midnight",
    name: "Midnight Column",
    category: "modern",
    layout: "Charcoal sidebar left",
    description:
      "Deep charcoal left sidebar with crisp white type and left-accented main headings.",
    showcase: { accent: "#0f5e63", font: "inter" },
    Component: Midnight,
  },
  {
    id: "blush",
    name: "Simple Blush",
    category: "creative",
    layout: "Soft card, dot headings",
    description:
      "Soft tinted rounded header card over a calm single-column body with dot accents.",
    showcase: { accent: "#9d4e6b", font: "lora" },
    Component: Blush,
  },
  {
    id: "milestone",
    name: "Milestone",
    category: "modern",
    layout: "Experience timeline",
    description:
      "Vertical timeline dedicated to the Experience section, with clean split rows for other sections.",
    showcase: { accent: "#1f3a5f", font: "plus-jakarta" },
    Component: Milestone,
  },
];

export function getTemplate(id: TemplateId): TemplateInfo {
  return TEMPLATES.find((t) => t.id === id) ?? TEMPLATES[0];
}
