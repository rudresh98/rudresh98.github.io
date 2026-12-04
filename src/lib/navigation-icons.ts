import {
  Accessibility,
  Award,
  BookOpen,
  Bookmark,
  Bot,
  BriefcaseBusiness,
  CodeXml,
  FileText,
  Globe,
  MapPin,
  UserRoundCheck,
  FolderKanban,
  GraduationCap,
  House,
  LifeBuoy,
  Mail,
  Rocket,
  ShieldCheck,
  Smartphone,
  Sparkles,
  UserRound,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import type { PagePath } from "./navigation";
import type { LandingPath } from "./landing-pages";
import type { Role } from "./roles";
import type { SnugboxLegalPath } from "./snugbox-legal";

// Decorative, monochrome symbols keyed by page path; page labels remain the accessible names.
export const navigationIcons: Record<
  PagePath | Role["path"] | LandingPath | "/guides" | SnugboxLegalPath,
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
  "/mobile-app-developer": Smartphone,
  "/mobile-app-developer-jaipur": MapPin,
  "/full-stack-developer-gujarat": MapPin,
  "/full-stack-developer-karnataka": MapPin,
  "/full-stack-developer-indore": MapPin,
  "/guides": BookOpen,
  "/snugbox/privacy": ShieldCheck,
  "/snugbox/terms": FileText,
  "/snugbox/support": LifeBuoy,
};
