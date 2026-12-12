import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { useRouter } from "@tanstack/react-router";
import * as Dialog from "@radix-ui/react-dialog";
import {
  ArrowUpRight,
  Award,
  Copy,
  Download,
  FolderKanban,
  Github,
  GraduationCap,
  Heart,
  Linkedin,
  LogIn,
  LogOut,
  SunMoon,
  type LucideIcon,
} from "lucide-react";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import resume from "@/assets/rudresh-oza-resume.pdf";
import { fmt } from "@/lib/i18n";
import {
  commandGroups,
  commandIndex,
  socialLinks,
  type CommandEntry,
  type PagePath,
} from "@/lib/navigation";
import { navigationIcons } from "@/lib/navigation-icons";
import { toggleThemeWithReveal } from "./theme-reveal";
import { useAuth } from "./auth";
import { useI18n } from "./i18n";

type PaletteState = { open: boolean; setOpen: (open: boolean) => void };
const PaletteContext = createContext<PaletteState>({
  open: false,
  setOpen: () => {},
});
export const useCommandPalette = () => useContext(PaletteContext);

const RESUME_FILENAME = "Rudresh-Oza-Resume.pdf";
const groupIcons: Record<
  Exclude<CommandEntry["group"], "Pages">,
  LucideIcon
> = {
  MostLoving: Heart,
  Projects: FolderKanban,
  Courses: GraduationCap,
  Certifications: Award,
};

// Text fields keep ⌘K for themselves unless the field is the palette's own search input.
function typingElsewhere(target: EventTarget | null) {
  if (!(target instanceof HTMLElement)) return false;
  if (target.closest("[cmdk-root]")) return false;
  return (
    target.isContentEditable ||
    ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName)
  );
}

export function CommandPaletteProvider({
  children,
  disabled = false,
}: {
  children: ReactNode;
  disabled?: boolean;
}) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (disabled) return;
    const onKey = (event: KeyboardEvent) => {
      if (
        (event.metaKey || event.ctrlKey) &&
        event.key.toLowerCase() === "k" &&
        !typingElsewhere(event.target)
      ) {
        event.preventDefault();
        setOpen((current) => !current);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [disabled]);
  const value = useMemo(() => ({ open, setOpen }), [open]);
  return (
    <PaletteContext.Provider value={value}>
      {children}
      {!disabled && <CommandPalette />}
    </PaletteContext.Provider>
  );
}

export function CommandPalette() {
  const { open, setOpen } = useCommandPalette();
  const router = useRouter();
  const { t, locale } = useI18n();
  const entries = useMemo(() => commandIndex(locale), [locale]);
  const auth = useAuth();
  const signedIn = auth.status === "signed-in";
  const [status, setStatus] = useState("");
  useEffect(() => {
    if (!open) setStatus("");
  }, [open]);

  const choose = useCallback(
    (entry: CommandEntry) => {
      setOpen(false);
      if (entry.external)
        window.open(entry.href, "_blank", "noopener,noreferrer");
      else router.history.push(entry.href);
    },
    [router, setOpen],
  );
  const runAndClose = (action: () => void) => () => {
    setOpen(false);
    action();
  };
  const downloadResume = () => {
    const link = document.createElement("a");
    link.href = resume;
    link.download = RESUME_FILENAME;
    document.body.append(link);
    link.click();
    link.remove();
  };
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(socialLinks.email);
      setStatus(fmt(t.palette.copied, { email: socialLinks.email }));
    } catch {
      setStatus(fmt(t.palette.emailIs, { email: socialLinks.email }));
    }
  };

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Portal>
        <Dialog.Overlay className="palette-overlay" />
        <Dialog.Content className="palette" aria-describedby={undefined}>
          <Dialog.Title className="sr-only">{t.chrome.searchSite}</Dialog.Title>
          <Command className="palette-command" loop>
            <CommandInput
              placeholder={t.palette.placeholder}
              className="palette-input"
            />
            <CommandList className="palette-list">
              <CommandEmpty className="palette-empty">
                {t.palette.empty}
              </CommandEmpty>
              {commandGroups.map((group) => (
                <CommandGroup
                  key={group}
                  heading={t.palette.groups[group]}
                  className="palette-group"
                >
                  {entries
                    .filter((entry) => entry.group === group)
                    .map((entry) => {
                      const Icon =
                        entry.group === "Pages"
                          ? navigationIcons[
                              entry.id.slice(
                                "page:".length,
                              ) as keyof typeof navigationIcons
                            ]
                          : groupIcons[entry.group];
                      return (
                        <CommandItem
                          key={entry.id}
                          value={entry.id}
                          keywords={entry.keywords}
                          onSelect={() => choose(entry)}
                          className="palette-item"
                        >
                          <span
                            className="palette-item-icon"
                            aria-hidden="true"
                          >
                            <Icon />
                          </span>
                          <span className="palette-item-label">
                            {entry.label}
                          </span>
                          {entry.meta && (
                            <span className="palette-item-meta">
                              {entry.meta}
                            </span>
                          )}
                          {entry.external && (
                            <ArrowUpRight
                              className="palette-item-external"
                              aria-label={t.palette.opensInNewTab}
                            />
                          )}
                        </CommandItem>
                      );
                    })}
                </CommandGroup>
              ))}
              <CommandGroup
                heading={t.palette.groups.Actions}
                className="palette-group"
              >
                <CommandItem
                  value="action:resume"
                  keywords={["download", "resume", "cv", "pdf"]}
                  onSelect={runAndClose(downloadResume)}
                  className="palette-item"
                >
                  <span className="palette-item-icon" aria-hidden="true">
                    <Download />
                  </span>
                  <span className="palette-item-label">
                    {t.chrome.downloadResume}
                  </span>
                  <span className="palette-item-meta">PDF</span>
                </CommandItem>
                <CommandItem
                  value="action:theme"
                  keywords={[
                    "toggle",
                    "theme",
                    "dark",
                    "light",
                    "mode",
                    "appearance",
                  ]}
                  onSelect={runAndClose(toggleThemeWithReveal)}
                  className="palette-item"
                >
                  <span className="palette-item-icon" aria-hidden="true">
                    <SunMoon />
                  </span>
                  <span className="palette-item-label">
                    {t.palette.toggleTheme}
                  </span>
                </CommandItem>
                {auth.status !== "disabled" && (
                  <CommandItem
                    value="action:auth"
                    keywords={
                      signedIn
                        ? ["sign out", "log out", "logout", "account", "google"]
                        : ["sign in", "log in", "login", "account", "google"]
                    }
                    disabled={auth.pending}
                    onSelect={runAndClose(
                      signedIn ? auth.signOut : auth.signIn,
                    )}
                    onPointerEnter={auth.warm}
                    className="palette-item"
                  >
                    <span className="palette-item-icon" aria-hidden="true">
                      {signedIn ? <LogOut /> : <LogIn />}
                    </span>
                    <span className="palette-item-label">
                      {signedIn ? t.palette.signOut : t.palette.signIn}
                    </span>
                    {signedIn && auth.user?.email && (
                      <span className="palette-item-meta">
                        {auth.user.email}
                      </span>
                    )}
                  </CommandItem>
                )}
                <CommandItem
                  value="action:email"
                  keywords={["copy", "email", "mail", "contact"]}
                  onSelect={copyEmail}
                  className="palette-item"
                >
                  <span className="palette-item-icon" aria-hidden="true">
                    <Copy />
                  </span>
                  <span className="palette-item-label">
                    {t.palette.copyEmail}
                  </span>
                  <span className="palette-item-meta">{socialLinks.email}</span>
                </CommandItem>
                <CommandItem
                  value="action:linkedin"
                  keywords={["linkedin", "social", "profile"]}
                  onSelect={runAndClose(() =>
                    window.open(
                      socialLinks.linkedin,
                      "_blank",
                      "noopener,noreferrer",
                    ),
                  )}
                  className="palette-item"
                >
                  <span className="palette-item-icon" aria-hidden="true">
                    <Linkedin />
                  </span>
                  <span className="palette-item-label">LinkedIn</span>
                  <ArrowUpRight
                    className="palette-item-external"
                    aria-label={t.palette.opensInNewTab}
                  />
                </CommandItem>
                <CommandItem
                  value="action:github"
                  keywords={["github", "code", "social"]}
                  onSelect={runAndClose(() =>
                    window.open(
                      socialLinks.github,
                      "_blank",
                      "noopener,noreferrer",
                    ),
                  )}
                  className="palette-item"
                >
                  <span className="palette-item-icon" aria-hidden="true">
                    <Github />
                  </span>
                  <span className="palette-item-label">GitHub</span>
                  <ArrowUpRight
                    className="palette-item-external"
                    aria-label={t.palette.opensInNewTab}
                  />
                </CommandItem>
              </CommandGroup>
            </CommandList>
            <div className="palette-footer">
              <span role="status" className="palette-status">
                {status}
              </span>
              <span className="palette-hints" aria-hidden="true">
                <kbd>↑</kbd>
                <kbd>↓</kbd> {t.palette.navigate} <kbd>↵</kbd> {t.palette.open}{" "}
                <kbd>esc</kbd> {t.palette.close}
              </span>
            </div>
          </Command>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

// Platform-aware shortcut label; starts as ⌘K so prerendered HTML and hydration agree.
export function useShortcutLabel() {
  const [label, setLabel] = useState("⌘K");
  useEffect(() => {
    if (!/Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent))
      setLabel("Ctrl K");
  }, []);
  return label;
}
