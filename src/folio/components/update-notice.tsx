import { useEffect, useState } from "react";

const BUILD_ID = import.meta.env.VITE_FOLIO_BUILD_ID;

// How often an open tab asks the server for a newer service worker, and the
// shortest gap between checks when the tab regains focus.
const CHECK_INTERVAL_MS = 15 * 60 * 1000;
const MIN_CHECK_GAP_MS = 60 * 1000;

function versionOf(worker: ServiceWorker) {
  return new Promise<string>((resolve) => {
    const channel = new MessageChannel();
    channel.port1.onmessage = (event) => resolve(String(event.data));
    worker.postMessage({ type: "GET_VERSION" }, [channel.port2]);
  });
}

/**
 * Registers the service worker (lib/service-worker.ts) and, when a newer deploy
 * has been installed behind this page, asks the user to refresh onto it.
 */
export function UpdateNotice() {
  const [waiting, setWaiting] = useState<ServiceWorker | null>(null);

  useEffect(() => {
    if (!("serviceWorker" in navigator)) return;
    const sw = navigator.serviceWorker;

    // A worker left over from a local production build would serve stale
    // chunks to the dev server, so development runs without one.
    if (!import.meta.env.PROD) {
      sw.getRegistrations().then((registrations) => {
        for (const registration of registrations) registration.unregister();
      });
      return;
    }

    let cancelled = false;
    let registration: ServiceWorkerRegistration | undefined;
    let lastCheck = Date.now();

    async function offer(worker: ServiceWorker) {
      // With no controller this is the first install, so there is nothing to replace.
      if (!sw.controller) return;
      if ((await versionOf(worker)) === BUILD_ID) {
        // This page already runs the new deploy; let the worker take over quietly.
        worker.postMessage({ type: "SKIP_WAITING" });
      } else if (!cancelled) {
        setWaiting(worker);
      }
    }

    function track(worker: ServiceWorker | null) {
      worker?.addEventListener("statechange", () => {
        if (worker.state === "installed") offer(worker);
      });
    }

    sw.register("/resume-builder/sw.js", {
      scope: "/resume-builder/",
      updateViaCache: "none",
    })
      .then((reg) => {
        registration = reg;
        if (reg.waiting) offer(reg.waiting);
        track(reg.installing);
        reg.addEventListener("updatefound", () => track(reg.installing));
      })
      .catch(() => {
        // No offline cache or update notices, but the app itself still works.
      });

    function check() {
      if (
        document.visibilityState !== "visible" ||
        Date.now() - lastCheck < MIN_CHECK_GAP_MS
      )
        return;
      lastCheck = Date.now();
      registration?.update().catch(() => {});
    }

    const timer = setInterval(check, CHECK_INTERVAL_MS);
    document.addEventListener("visibilitychange", check);
    window.addEventListener("online", check);
    return () => {
      cancelled = true;
      clearInterval(timer);
      document.removeEventListener("visibilitychange", check);
      window.removeEventListener("online", check);
    };
  }, []);

  function refresh() {
    // Another tab may have activated the new worker already.
    if (waiting?.state !== "installed") {
      location.reload();
      return;
    }
    navigator.serviceWorker.addEventListener(
      "controllerchange",
      () => location.reload(),
      {
        once: true,
      },
    );
    waiting.postMessage({ type: "SKIP_WAITING" });
  }

  // The live region stays mounted so screen readers announce the notice when it appears.
  return (
    <div role="status" className="print:hidden">
      {waiting ? (
        <div className="fixed inset-x-3 bottom-3 z-40 rounded-lg border border-line-strong bg-surface p-4 shadow-2xl transition-[opacity,translate] duration-300 ease-out starting:translate-y-2 starting:opacity-0 motion-reduce:transition-none sm:right-auto sm:bottom-5 sm:left-5 sm:w-[360px]">
          <p className="font-mono text-[0.7rem] font-medium tracking-[0.12em] text-accent uppercase">
            Update available
          </p>
          <p className="mt-1.5 text-sm leading-relaxed text-ink">
            A new version of Folio is ready. Refresh to start using it; your
            resume stays saved on this device.
          </p>
          <div className="mt-3.5 flex items-center justify-end gap-1.5">
            <button
              type="button"
              onClick={() => setWaiting(null)}
              className="inline-flex h-8 items-center rounded-md px-3 text-xs font-medium text-ink-muted transition-colors duration-150 hover:bg-paper-deep hover:text-ink"
            >
              Later
            </button>
            <button
              type="button"
              onClick={refresh}
              className="inline-flex h-8 items-center rounded-md bg-ink px-3.5 text-xs font-semibold text-paper transition-colors duration-150 hover:bg-accent"
            >
              Refresh
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
