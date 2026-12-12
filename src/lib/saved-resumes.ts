import type { Resume } from "@/folio/lib/resume/types";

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
