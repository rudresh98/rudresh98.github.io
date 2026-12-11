/// <reference types="vite/client" />

// Firebase web config for Google sign-in, inlined by Vite at build time; blank keys hide sign-in.
interface ImportMetaEnv {
  readonly VITE_FIREBASE_API_KEY?: string;
  readonly VITE_FIREBASE_AUTH_DOMAIN?: string;
  readonly VITE_FIREBASE_PROJECT_ID?: string;
  readonly VITE_FIREBASE_STORAGE_BUCKET?: string;
  readonly VITE_FIREBASE_MESSAGING_SENDER_ID?: string;
  readonly VITE_FIREBASE_APP_ID?: string;
  // One id per build, shared by Folio's client bundle and its service worker (vite.config.ts).
  readonly VITE_FOLIO_BUILD_ID?: string;
}
