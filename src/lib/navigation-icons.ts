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
  Newspaper,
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
  | PagePath
  | Role["path"]
  | LandingPath
  | "/guides"
  | "/blog"
  | SnugboxLegalPath,
  LucideIcon
> = {
  "/": House,
  "/about": UserRound,
  "/expertise": Sparkles,
  "/experience": BriefcaseBusiness,
  "/projects": FolderKanban,
  "/snugbox": Bookmark,
  "/split-money": Wallet,
  "/resume-builder": FileText,
  "/certifications": Award,
  "/training": GraduationCap,
  "/contact": Mail,
  "/accessibility": Accessibility,
  "/account": UserRoundCheck,
  "/forward-deployed-engineer": Rocket,
  "/genai-developer": Bot,
  "/full-stack-developer": CodeXml,
  "/freelance-developer-jaipur": MapPin,
  "/full-stack-developer-rajasthan": MapPin,
  "/full-stack-developer-india": Globe,
  "/hire-freelance-full-stack-developer": UserRoundCheck,
  "/mobile-app-developer": Smartphone,
  "/mobile-app-developer-jaipur": MapPin,
  "/hire-remote-developer": Globe,
  "/hire-remote-developer-uk": Globe,
  "/hire-remote-developer-europe": Globe,
  "/hire-remote-developer-china": Globe,
  "/hire-remote-developer-australia": Globe,
  "/hire-remote-developer-new-zealand": Globe,
  "/hire-remote-developer-canada": Globe,
  "/guides": BookOpen,
  "/blog": Newspaper,
  "/snugbox/privacy": ShieldCheck,
  "/snugbox/terms": FileText,
  "/snugbox/support": LifeBuoy,
};
