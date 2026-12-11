import { useSyncExternalStore } from "react";

/** Chromium's install event, which the DOM typings do not include. */
interface BeforeInstallPromptEvent extends Event {
  prompt(): Promise<void>;
}

/**
 * How this browser lets someone install Folio:
 * - "prompt": Chromium handed over its install dialog.
 * - "ios": iPhone and iPad, through Share, then Add to Home Screen.
 * - "mac-safari": Safari 17+ on macOS, through File › Add to Dock.
 */
export type InstallMethod = "prompt" | "ios" | "mac-safari";

let deferred: BeforeInstallPromptEvent | null = null;
let installed = false;
let manual: InstallMethod | null | undefined;
const listeners = new Set<() => void>();

function emit() {
  for (const listener of listeners) listener();
}

// Chromium fires this once per page load, so it is held here rather than in a
// component that may mount later or unmount on navigation.
if (typeof window !== "undefined") {
  window.addEventListener("beforeinstallprompt", (event) => {
    // Keep the dialog for the install button instead of Chrome's own mini-infobar.
    event.preventDefault();
    deferred = event as BeforeInstallPromptEvent;
    emit();
  });
  window.addEventListener("appinstalled", () => {
    deferred = null;
    installed = true;
    emit();
  });
}

function manualMethod(): InstallMethod | null {
  const ua = navigator.userAgent;
  // iPadOS reports itself as a Mac; touch support gives it away.
  if (
    /iPhone|iPad|iPod/.test(ua) ||
    (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)
  ) {
    return "ios";
  }
  const safari = /Macintosh.+Version\/(\d+)[\d.]* Safari\//.exec(ua);
  return safari && Number(safari[1]) >= 17 ? "mac-safari" : null;
}

function isStandalone() {
  return (
    matchMedia("(display-mode: standalone)").matches ||
    (navigator as Navigator & { standalone?: boolean }).standalone === true
  );
}

function getSnapshot(): InstallMethod | null {
  if (installed || isStandalone()) return null;
  if (deferred) return "prompt";
  if (manual === undefined) manual = manualMethod();
  return manual;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/** null when Folio already runs as an installed app or this browser cannot install it. */
export function useInstallMethod(): InstallMethod | null {
  return useSyncExternalStore(subscribe, getSnapshot, () => null);
}

/** Opens Chromium's install dialog. Each held event can open it only once. */
export async function promptInstall() {
  const event = deferred;
  if (!event) return;
  deferred = null;
  emit();
  await event.prompt();
}
