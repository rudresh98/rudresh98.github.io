import { useEffect, useRef } from "react";
import { useAuth } from "@/components/portfolio/auth";
import { firebaseConfig } from "@/lib/auth";
import { loadFirestore } from "@/lib/firestore";
import { SAMPLE_RESUME } from "./sample";
import { setResume, useResume } from "./store";

const SAVE_DEBOUNCE_MS = 1500;

/**
 * Syncs the active Folio resume with Firestore for signed-in visitors while
 * keeping localStorage as the immediate local cache and guest fallback.
 */
export function useResumeCloudSync() {
  const { status, user } = useAuth();
  const resume = useResume();
  const resumeRef = useRef(resume);
  resumeRef.current = resume;

  const loadedUid = useRef<string | null>(null);
  const lastSyncedJson = useRef<string | null>(null);
  const sampleJson = useRef<string>(JSON.stringify(SAMPLE_RESUME));

  useEffect(() => {
    const config = firebaseConfig();
    if (!config || status !== "signed-in" || !user) {
      if (status === "signed-out") {
        loadedUid.current = null;
        lastSyncedJson.current = null;
      }
      return;
    }

    if (loadedUid.current === user.uid) return;
    let cancelled = false;
    const uid = user.uid;

    loadFirestore(config)
      .then(async (db) => {
        const cloudResume = await db.fetchResume(uid);
        if (cancelled) return;
        loadedUid.current = uid;

        const currentJson = JSON.stringify(resumeRef.current);
        if (cloudResume) {
          const cloudJson = JSON.stringify(cloudResume);
          lastSyncedJson.current = cloudJson;
          // Only replace the local draft if the visitor hasn't customized it locally yet.
          if (currentJson === sampleJson.current && cloudJson !== currentJson) {
            setResume(cloudResume);
          } else if (currentJson !== cloudJson) {
            await db.saveResume(uid, resumeRef.current);
            if (!cancelled) lastSyncedJson.current = currentJson;
          }
        } else {
          await db.saveResume(uid, resumeRef.current);
          if (!cancelled) lastSyncedJson.current = currentJson;
        }
      })
      .catch(() => {
        // Keep local editing working if Firestore is unreachable.
      });

    return () => {
      cancelled = true;
    };
  }, [status, user]);

  useEffect(() => {
    const config = firebaseConfig();
    if (!config || status !== "signed-in" || !user) return;
    if (loadedUid.current !== user.uid) return;

    const currentJson = JSON.stringify(resume);
    if (currentJson === lastSyncedJson.current) return;

    const uid = user.uid;
    const timer = window.setTimeout(() => {
      loadFirestore(config)
        .then((db) => db.saveResume(uid, resume))
        .then(() => {
          lastSyncedJson.current = currentJson;
        })
        .catch(() => {
          // Keep localStorage intact; next edit will retry.
        });
    }, SAVE_DEBOUNCE_MS);

    return () => window.clearTimeout(timer);
  }, [resume, status, user]);
}
