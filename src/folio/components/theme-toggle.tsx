import {
  useEffect,
  useLayoutEffect,
  useSyncExternalStore,
  type MouseEvent,
} from "react";
import { Moon, Sun } from "@/folio/components/icons";
import {
  applyTheme,
  currentTheme,
  readStoredTheme,
  resolveTheme,
  storeTheme,
  type Theme,
} from "@/folio/lib/theme";

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });
  return () => observer.disconnect();
}

// The server cannot know the theme; hydrate with null, then read the DOM.
const getServerSnapshot = (): Theme | null => null;

const REVEAL_MS = 640;

export function ThemeToggle({ className = "" }: { className?: string }) {
  const theme = useSyncExternalStore(
    subscribe,
    currentTheme,
    getServerSnapshot,
  );

  // Strict Mode's dev remount strips the attribute the <head> script set on
  // <html>; restore it before paint. A no-op in production.
  useLayoutEffect(() => {
    applyTheme(resolveTheme());
  }, []);

  // Follow the OS setting until the user picks a theme here.
  useEffect(() => {
    const media = matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => {
      if (!readStoredTheme()) applyTheme(media.matches ? "dark" : "light");
    };
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  function toggle(event: MouseEvent<HTMLButtonElement>) {
    const next: Theme = currentTheme() === "dark" ? "light" : "dark";
    storeTheme(next);

    const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!document.startViewTransition || reduceMotion) {
      applyTheme(next);
      return;
    }

    // Ink spreads out from the toggle until it covers the farthest corner.
    const rect = event.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const radius = Math.hypot(
      Math.max(x, innerWidth - x),
      Math.max(y, innerHeight - y),
    );

    const root = document.documentElement;
    root.dataset.themeSwitching = "";
    const transition = document.startViewTransition(() => applyTheme(next));
    transition.ready
      .then(() => {
        root.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${radius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: REVEAL_MS,
            easing: "cubic-bezier(0.65, 0, 0.35, 1)",
            pseudoElement: "::view-transition-new(root)",
          },
        );
      })
      .catch(() => {});
    const cleanUp = () => {
      delete root.dataset.themeSwitching;
    };
    transition.finished.then(cleanUp, cleanUp);
  }

  const label =
    theme === null
      ? "Toggle color theme"
      : theme === "dark"
        ? "Switch to light theme"
        : "Switch to dark theme";

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      className={`relative inline-flex items-center justify-center overflow-hidden ${className}`}
    >
      {/* Both icons stay mounted; the theme attribute on <html> drives which one shows. */}
      <Moon className="absolute size-[1.05em] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] dark:translate-y-3 dark:-rotate-90 dark:scale-50 dark:opacity-0" />
      <Sun className="absolute size-[1.15em] -translate-y-3 rotate-90 scale-50 opacity-0 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] dark:translate-y-0 dark:rotate-0 dark:scale-100 dark:opacity-100" />
    </button>
  );
}
