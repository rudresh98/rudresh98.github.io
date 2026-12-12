import type { AuthUser, FirebaseWebConfig } from "./auth";
import type { Resume } from "@/folio/lib/resume/types";

export type FirestoreSdk = {
  syncUserProfile: (user: AuthUser) => Promise<void>;
  fetchResume: (uid: string) => Promise<Resume | null>;
  saveResume: (uid: string, resume: Resume) => Promise<void>;
  deleteResume: (uid: string) => Promise<void>;
};

let pending: Promise<FirestoreSdk> | null = null;

function isValidResume(value: unknown): value is Resume {
  if (!value || typeof value !== "object") return false;
  const r = value as Partial<Resume>;
  return (
    r.version === 1 &&
    typeof r.basics === "object" &&
    r.basics !== null &&
    typeof r.sections === "object" &&
    r.sections !== null &&
    Array.isArray(r.sectionOrder) &&
    typeof r.design === "object" &&
    r.design !== null
  );
}

// Firestore rejects `undefined` property values; round-tripping through JSON strips them safely.
function toFirestoreSafe<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

// Lazily loads firebase/firestore only in the browser when a visitor is signed in,
// keeping it out of the main bundle, prerender, and dock previews.
export function loadFirestore(
  config: FirebaseWebConfig,
): Promise<FirestoreSdk> {
  pending ??= Promise.all([
    import("firebase/app"),
    import("firebase/firestore"),
  ]).then(
    ([app, firestore]) => {
      const firebaseApp = app.getApps()[0] ?? app.initializeApp(config);
      const db = firestore.getFirestore(firebaseApp);

      return {
        async syncUserProfile(user: AuthUser) {
          const userRef = firestore.doc(db, "users", user.uid);
          const snap = await firestore.getDoc(userRef);
          const payload: Record<string, unknown> = {
            uid: user.uid,
            name: user.name,
            email: user.email,
            photoURL: user.photoURL,
            provider: "google",
            lastLoginAt: firestore.serverTimestamp(),
          };
          if (!snap.exists()) {
            payload.createdAt = firestore.serverTimestamp();
          }
          await firestore.setDoc(userRef, payload, { merge: true });
        },

        async fetchResume(uid: string) {
          const resumeRef = firestore.doc(
            db,
            "users",
            uid,
            "resumes",
            "default",
          );
          const snap = await firestore.getDoc(resumeRef);
          if (!snap.exists()) return null;
          const data = snap.data() as { resume?: unknown } | undefined;
          return isValidResume(data?.resume) ? data.resume : null;
        },

        async saveResume(uid: string, resume: Resume) {
          const resumeRef = firestore.doc(
            db,
            "users",
            uid,
            "resumes",
            "default",
          );
          await firestore.setDoc(
            resumeRef,
            {
              resume: toFirestoreSafe(resume),
              updatedAt: firestore.serverTimestamp(),
            },
            { merge: true },
          );
        },

        async deleteResume(uid: string) {
          const resumeRef = firestore.doc(
            db,
            "users",
            uid,
            "resumes",
            "default",
          );
          await firestore.deleteDoc(resumeRef);
        },
      };
    },
    (error: unknown) => {
      pending = null;
      throw error;
    },
  );
  return pending;
}
