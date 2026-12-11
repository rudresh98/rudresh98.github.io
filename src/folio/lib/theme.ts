export type Theme = "light" | "dark";

export const THEME_STORAGE_KEY = "folio-theme";

/**
 * Runs in <head> while the HTML is parsed, before first paint, so a saved dark
 * choice never flashes the light theme. Light is the default; the OS setting is
 * not followed. Mirrors `resolveTheme` below; keep the two in sync.
 */
export const THEME_SCRIPT = `(function(){try{var t=localStorage.getItem("${THEME_STORAGE_KEY}");if(t!=="light"&&t!=="dark")t="light";document.documentElement.dataset.theme=t}catch(e){}})()`;

export function readStoredTheme(): Theme | null {
  try {
    const stored = localStorage.getItem(THEME_STORAGE_KEY);
    return stored === "light" || stored === "dark" ? stored : null;
  } catch {
    return null;
  }
}

export function storeTheme(theme: Theme) {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Storage can be unavailable (private mode, blocked); the theme still applies for this visit.
  }
}

/** The saved choice, or light when the user has not picked one. */
export function resolveTheme(): Theme {
  return readStoredTheme() ?? "light";
}

export function currentTheme(): Theme {
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

export function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
}
