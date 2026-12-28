import type { AuthStatus } from "@/lib/auth";

/**
 * Downloading the PDF needs a Google sign-in. When Firebase isn't configured
 * ("disabled", e.g. a local build without VITE_FIREBASE_* values) there is no
 * way to sign in, so the download stays open rather than locking the app.
 * Browsing, editing, and import never need an account.
 */
export function downloadNeedsSignIn(status: AuthStatus): boolean {
  return status === "unknown" || status === "signed-out";
}

export const gateCopy = {
  eyebrow: "Sign in to download",
  title: "Sign in with Google to download your PDF",
  body: "Signing in unlocks the download and saves a copy of your resume to your account, so you can reopen it on another device. Your PDF opens right after you sign in.",
  button: "Continue with Google",
  checking: "Checking your sign-in…",
  readyEyebrow: "Signed in",
  readyTitle: "Your PDF is ready to download",
  readyBody:
    "Your resume stays on this device. Click below to download a selectable, ATS-readable PDF directly.",
  readyButton: "Download PDF",
  close: "Close sign-in dialog",
} as const;
