import { DEFAULT_METRICS, DEFAULT_STYLE } from "./design-options";
import type { Resume, SectionKey, SectionMeta } from "./types";

export const DEFAULT_SECTION_ORDER: SectionKey[] = [
  "summary",
  "experience",
  "projects",
  "education",
  "skills",
  "certifications",
  "languages",
];

export const DEFAULT_SECTION_META: Record<SectionKey, SectionMeta> = {
  summary: { title: "Profile", visible: true },
  experience: { title: "Experience", visible: true },
  education: { title: "Education", visible: true },
  projects: { title: "Projects", visible: true },
  skills: { title: "Skills", visible: true },
  languages: { title: "Languages", visible: true },
  certifications: { title: "Certifications", visible: true },
};

export const SAMPLE_RESUME: Resume = {
  version: 1,
  basics: {
    name: "Maya Okafor",
    title: "Senior Product Designer",
    email: "maya.okafor@example.com",
    phone: "+1 (415) 555-0142",
    location: "San Francisco, CA",
    website: "mayaokafor.design",
    linkedin: "linkedin.com/in/mayaokafor",
    github: "",
    links: [],
    summary:
      "Product designer with eight years of experience shaping B2B tools used by millions. I turn messy workflows into calm, legible interfaces, and I work closely with engineering to ship them. Currently leading design for collaboration features at a developer-tools company.",
  },
  sections: {
    experience: [
      {
        id: "exp-1",
        role: "Senior Product Designer",
        company: "Northwind Labs",
        location: "San Francisco, CA",
        start: "Mar 2021",
        end: "Present",
        description:
          "- Led the redesign of the review workflow, cutting median time-to-merge by 23%\n- Built and maintain the design system used by 40+ engineers across four product teams\n- Mentor three designers and run the weekly design critique",
      },
      {
        id: "exp-2",
        role: "Product Designer",
        company: "Brightline Health",
        location: "Oakland, CA",
        start: "Jun 2018",
        end: "Feb 2021",
        description:
          "- Designed the clinician scheduling app, adopted by 1,200 clinics in its first year\n- Ran 60+ moderated usability sessions with nurses and front-desk staff\n- Partnered with compliance to ship accessible, HIPAA-ready patient forms",
      },
      {
        id: "exp-3",
        role: "UX Designer",
        company: "Parcel & Co.",
        location: "Chicago, IL",
        start: "Aug 2016",
        end: "May 2018",
        description:
          "- Owned checkout and returns flows for a mid-size e-commerce platform\n- Increased mobile checkout conversion by 11% through form simplification",
      },
    ],
    education: [
      {
        id: "edu-1",
        degree: "B.F.A. Interaction Design",
        school: "School of the Art Institute of Chicago",
        location: "Chicago, IL",
        start: "2012",
        end: "2016",
        description: "",
      },
    ],
    projects: [
      {
        id: "proj-1",
        name: "Open Forms Kit",
        subtitle: "Open-source accessible form components",
        link: "github.com/mayaokafor/open-forms",
        start: "2022",
        end: "Present",
        description:
          "A small library of form patterns tested with screen-reader users; 2,400 stars on GitHub.",
      },
    ],
    skills: [
      {
        id: "skill-1",
        name: "Design",
        keywords:
          "Interaction design, Design systems, Prototyping, Usability testing",
      },
      { id: "skill-2", name: "Tools", keywords: "Figma, Framer, Maze, Linear" },
      {
        id: "skill-3",
        name: "Technical",
        keywords: "HTML & CSS, React basics, Accessibility (WCAG 2.2)",
      },
    ],
    languages: [
      { id: "lang-1", name: "English", level: "Native" },
      { id: "lang-2", name: "Yoruba", level: "Fluent" },
      { id: "lang-3", name: "Spanish", level: "Conversational" },
    ],
    certifications: [
      {
        id: "cert-1",
        name: "Certified Professional in Accessibility Core Competencies",
        issuer: "IAAP",
        date: "2023",
      },
    ],
  },
  customSections: {},
  sectionOrder: DEFAULT_SECTION_ORDER,
  sectionMeta: DEFAULT_SECTION_META,
  design: {
    template: "meridian",
    accent: "#1f3a5f",
    font: "inter",
    fontScale: "medium",
    spacing: "normal",
    paper: "a4",
    metrics: DEFAULT_METRICS,
    style: DEFAULT_STYLE,
  },
};

export function createBlankResume(design: Resume["design"]): Resume {
  return {
    version: 1,
    basics: {
      name: "",
      title: "",
      email: "",
      phone: "",
      location: "",
      website: "",
      linkedin: "",
      github: "",
      links: [],
      summary: "",
    },
    sections: {
      experience: [],
      education: [],
      projects: [],
      skills: [],
      languages: [],
      certifications: [],
    },
    customSections: {},
    sectionOrder: DEFAULT_SECTION_ORDER,
    sectionMeta: DEFAULT_SECTION_META,
    design,
  };
}

export function sampleWithDesign(patch: Partial<Resume["design"]>): Resume {
  return { ...SAMPLE_RESUME, design: { ...SAMPLE_RESUME.design, ...patch } };
}
