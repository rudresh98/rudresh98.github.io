import {
  act,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import {
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
  Outlet,
  RouterProvider,
} from "@tanstack/react-router";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { AuthProvider } from "@/components/portfolio/auth";
import { Editor } from "@/folio/components/editor/editor";
import { SIGNED_IN_HINT_KEY } from "@/lib/auth";
import { enableFirebase } from "./firebase-env";
import { googleUser } from "./firebase-mock";

const firebase = await vi.hoisted(async () =>
  (await import("./firebase-mock")).createFirebaseMock(),
);
const firestoreMock = vi.hoisted(() => ({
  syncUserProfile: vi.fn(async () => {}),
  fetchResume: vi.fn(async () => null),
  saveResume: vi.fn(async () => {}),
  deleteResume: vi.fn(async () => {}),
}));
vi.mock("@/lib/firestore", () => ({
  loadFirestore: vi.fn(async () => firestoreMock),
}));
vi.mock("@/lib/firebase", () => firebase.module);
vi.mock("sonner", () => ({
  toast: Object.assign(vi.fn(), { success: vi.fn(), error: vi.fn() }),
}));

const exportPdfMock = vi.hoisted(() => ({
  downloadResumePdf: vi.fn(async () => {}),
}));
vi.mock("@/folio/lib/resume/export-pdf", async () => {
  const actual = await vi.importActual<
    typeof import("@/folio/lib/resume/export-pdf")
  >("@/folio/lib/resume/export-pdf");
  return {
    ...actual,
    downloadResumePdf: exportPdfMock.downloadResumePdf,
  };
});

async function renderEditor(initialPath = "/resume-builder/editor") {
  window.history.replaceState(null, "", initialPath);
  const root = createRootRoute({
    component: () => (
      <AuthProvider>
        <Outlet />
      </AuthProvider>
    ),
  });
  const editorRoute = createRoute({
    getParentRoute: () => root,
    path: "/resume-builder/editor",
    component: Editor,
  });
  const accountRoute = createRoute({
    getParentRoute: () => root,
    path: "/account",
    component: () => <div>Account Page</div>,
  });
  const builderRoute = createRoute({
    getParentRoute: () => root,
    path: "/resume-builder",
    component: () => <div>Folio Home</div>,
  });

  const router = createRouter({
    routeTree: root.addChildren([editorRoute, accountRoute, builderRoute]),
    history: createMemoryHistory({ initialEntries: [initialPath] }),
  });
  await act(() => router.load());
  render(<RouterProvider router={router} />);
  return router;
}

beforeEach(() => {
  firebase.reset();
  exportPdfMock.downloadResumePdf.mockClear();
  localStorage.setItem("folio:onboarding-tour:v1", "done");
  // Prevent ResizeObserver errors in jsdom PreviewPane.
  vi.stubGlobal(
    "ResizeObserver",
    class {
      observe() {}
      unobserve() {}
      disconnect() {}
    },
  );
});

afterEach(() => {
  localStorage.clear();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
  window.history.replaceState(null, "", "/");
});

describe("Folio editor download flows", () => {
  it("opens Google sign-in for signed-out users, downloads PDF directly after sign-in, and saves to account", async () => {
    enableFirebase();
    const printSpy = vi.spyOn(window, "print").mockImplementation(() => {});
    await renderEditor();

    const downloadBtn = await screen.findByRole("button", {
      name: /Download PDF/,
    });
    fireEvent.click(downloadBtn);

    const dialog = await screen.findByRole("dialog", {
      name: /Sign in with Google to download/,
    });
    expect(dialog).toBeInTheDocument();

    fireEvent.click(
      screen.getByRole("button", { name: /Continue with Google/ }),
    );

    await waitFor(() =>
      expect(exportPdfMock.downloadResumePdf).toHaveBeenCalledTimes(1),
    );
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument(),
    );
    expect(printSpy).not.toHaveBeenCalled();

    await waitFor(() =>
      expect(firestoreMock.saveResume).toHaveBeenCalledWith(
        googleUser.uid,
        expect.any(Object),
      ),
    );
  });

  it("downloads PDF directly without dialog when user is already signed in", async () => {
    enableFirebase();
    localStorage.setItem(SIGNED_IN_HINT_KEY, "1");
    firebase.state.current = googleUser;
    await renderEditor();

    await waitFor(() =>
      expect(
        screen.getByRole("button", { name: "Account: Ada Lovelace" }),
      ).toBeInTheDocument(),
    );

    fireEvent.click(screen.getByRole("button", { name: /Download PDF/ }));

    await waitFor(() =>
      expect(exportPdfMock.downloadResumePdf).toHaveBeenCalledTimes(1),
    );
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("allows direct PDF download when Firebase is not configured", async () => {
    await renderEditor();

    fireEvent.click(
      await screen.findByRole("button", { name: /Download PDF/ }),
    );

    await waitFor(() =>
      expect(exportPdfMock.downloadResumePdf).toHaveBeenCalledTimes(1),
    );
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("surfaces Google sign-in failures inside the dialog and stays open for retry", async () => {
    enableFirebase();
    firebase.sdk.signIn.mockRejectedValueOnce({
      code: "auth/network-request-failed",
    });
    await renderEditor();

    fireEvent.click(
      await screen.findByRole("button", { name: /Download PDF/ }),
    );
    const signInBtn = await screen.findByRole("button", {
      name: /Continue with Google/,
    });
    fireEvent.click(signInBtn);

    expect(await screen.findByRole("alert")).toHaveTextContent(
      /Couldn't reach Google/,
    );
    expect(exportPdfMock.downloadResumePdf).not.toHaveBeenCalled();
  });

  it("auto-downloads PDF when opened with ?download=1 for a signed-in user", async () => {
    enableFirebase();
    localStorage.setItem(SIGNED_IN_HINT_KEY, "1");
    firebase.state.current = googleUser;
    await renderEditor("/resume-builder/editor?download=1");

    await waitFor(() =>
      expect(exportPdfMock.downloadResumePdf).toHaveBeenCalledTimes(1),
    );
    expect(window.location.search).toBe("");
  });
});
