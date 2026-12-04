import {
  Accessibility,
  Award,
  Bookmark,
  Bot,
  BriefcaseBusiness,
  CodeXml,
  Globe,
  MapPin,
  UserRoundCheck,
  FolderKanban,
  GraduationCap,
  House,
  Mail,
  Rocket,
  Sparkles,
  UserRound,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import type { PagePath } from "./navigation";
import type { LandingPath } from "./landing-pages";
import type { Role } from "./roles";

// Decorative, monochrome symbols keyed by page path; page labels remain the accessible names.
export const navigationIcons: Record<
  PagePath | Role["path"] | LandingPath,
  LucideIcon
> = {
  "/": House,
  "/about": UserRound,
  "/expertise": Sparkles,
  "/experience": BriefcaseBusiness,
  "/projects": FolderKanban,
  "/snugbox": Bookmark,
  "/split-money": Wallet,
  "/certifications": Award,
  "/training": GraduationCap,
  "/contact": Mail,
  "/accessibility": Accessibility,
  "/forward-deployed-engineer": Rocket,
  "/genai-developer": Bot,
  "/full-stack-developer": CodeXml,
  "/full-stack-developer-rajasthan": MapPin,
  "/full-stack-developer-india": Globe,
  "/hire-freelance-full-stack-developer": UserRoundCheck,
};
