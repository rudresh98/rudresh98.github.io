import {
  act,
  cleanup,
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
import { LocaleProvider } from "@/components/portfolio/i18n";
import { Route as AccountRoute } from "@/routes/account";
import { SIGNED_IN_HINT_KEY } from "@/lib/auth";
import {
  ACTIVE_RESUME_STORAGE_KEY,
  activateSavedResume,
  listSavedResumes,
  readActiveResume,
  saveResumeSnapshot,
} from "@/lib/saved-resumes";
import { SAMPLE_RESUME } from "@/folio/lib/resume/sample";
import { enableFirebase } from "./firebase-env";
import { googleUser } from "./firebase-mock";

const firebase = await vi.hoisted(async () =>
  (await import("./firebase-mock")).createFirebaseMock(),
);
vi.mock("@/lib/firebase", () => firebase.module);
vi.mock("sonner", () => ({
  toast: Object.assign(vi.fn(), { success: vi.fn(), error: vi.fn() }),
}));

async function renderAccountPage() {
  const root = createRootRoute({
    component: () => (
      <LocaleProvider>
        <AuthProvider>
          <Outlet />
        </AuthProvider>
      </LocaleProvider>
    ),
  });
  const AccountComponent = AccountRoute.options.component!;
  const accountRoute = createRoute({
    getParentRoute: () => root,
    path: "/account",
    component: AccountComponent,
  });
  const editorRoute = createRoute({
    getParentRoute: () => root,
    path: "/resume-builder/editor",
    component: () => <div>Editor</div>,
  });
  const templatesRoute = createRoute({
    getParentRoute: () => root,
    path: "/resume-builder/templates",
    component: () => <div>Templates</div>,
  });
  const builderRoute = createRoute({
    getParentRoute: () => root,
    path: "/resume-builder",
    component: () => <div>Builder</div>,
  });

  const router = createRouter({
    routeTree: root.addChildren([
      accountRoute,
      editorRoute,
      templatesRoute,
      builderRoute,
    ]),
    history: createMemoryHistory({ initialEntries: ["/account"] }),
  });
  await act(() => router.load());
  render(<RouterProvider router={router} />);
  return router;
}

beforeEach(() => firebase.reset());
afterEach(() => localStorage.clear());

describe("Saved resumes storage", () => {
  it("reads the active Folio draft and manages saved snapshots per user", () => {
    expect(readActiveResume()).toBeNull();
    localStorage.setItem(
      ACTIVE_RESUME_STORAGE_KEY,
      JSON.stringify(SAMPLE_RESUME),
    );
    expect(readActiveResume()?.basics.name).toBe(SAMPLE_RESUME.basics.name);

    const saved = saveResumeSnapshot(
      { ...SAMPLE_RESUME, basics: { ...SAMPLE_RESUME.basics, name: "Ada" } },
      { ownerUid: "u-1", label: "Ada — Staff Engineer" },
    );
    expect(listSavedResumes("u-1").map((r) => r.label)).toEqual([
      "Ada — Staff Engineer",
    ]);
    expect(listSavedResumes("u-2")).toEqual([]);

    const activated = activateSavedResume(saved.id);
    expect(activated?.basics.name).toBe("Ada");
    expect(readActiveResume()?.basics.name).toBe("Ada");
  });
});

describe("Account page", () => {
  it("prompts signed-out visitors to sign in with Google", async () => {
    enableFirebase();
    await renderAccountPage();
    const button = await screen.findByRole("button", {
      name: "Sign in with Google",
    });
    fireEvent.click(button);
    expect(await screen.findByText("Ada Lovelace")).toBeInTheDocument();
    expect(firebase.sdk.signIn).toHaveBeenCalledTimes(1);
  });

  it("shows the signed-in user's profile and saved resumes", async () => {
    enableFirebase();
    localStorage.setItem(SIGNED_IN_HINT_KEY, "1");
    firebase.state.current = googleUser;
    localStorage.setItem(
      ACTIVE_RESUME_STORAGE_KEY,
      JSON.stringify({
        ...SAMPLE_RESUME,
        basics: {
          ...SAMPLE_RESUME.basics,
          name: "Ada Lovelace",
          title: "Principal Computing Engineer",
        },
      }),
    );

    await renderAccountPage();

    expect(
      await screen.findByRole("heading", { level: 2, name: "Ada Lovelace" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 3, name: "Ada Lovelace" }),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Principal Computing Engineer"),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /Save snapshot/ }));
    await waitFor(() =>
      expect(screen.getByRole("status")).toHaveTextContent(/Saved snapshot/),
    );
    expect(screen.getAllByText("Saved snapshot")).toHaveLength(1);
  });

  it("shows an empty state when the user has no saved resumes yet", async () => {
    enableFirebase();
    localStorage.setItem(SIGNED_IN_HINT_KEY, "1");
    firebase.state.current = googleUser;

    await renderAccountPage();

    expect(
      await screen.findByText("No saved resumes on this device yet"),
    ).toBeInTheDocument();
  });

  it("opens editor, triggers ?download=1, exports JSON, deletes snapshots, and signs out", async () => {
    enableFirebase();
    localStorage.setItem(SIGNED_IN_HINT_KEY, "1");
    firebase.state.current = googleUser;

    const createUrl = vi
      .spyOn(URL, "createObjectURL")
      .mockReturnValue("blob:resume-json");
    const revokeUrl = vi
      .spyOn(URL, "revokeObjectURL")
      .mockImplementation(() => {});
    const clickSpy = vi
      .spyOn(HTMLAnchorElement.prototype, "click")
      .mockImplementation(() => {});

    saveResumeSnapshot(
      {
        ...SAMPLE_RESUME,
        basics: { ...SAMPLE_RESUME.basics, name: "Grace Hopper" },
      },
      { ownerUid: googleUser.uid, label: "Grace — Compiler Architect" },
    );

    const router = await renderAccountPage();
    expect(
      await screen.findByRole("heading", {
        level: 3,
        name: "Grace — Compiler Architect",
      }),
    ).toBeInTheDocument();

    // Export JSON triggers download
    fireEvent.click(screen.getByRole("button", { name: /Export JSON/ }));
    expect(createUrl).toHaveBeenCalledTimes(1);
    expect(clickSpy).toHaveBeenCalledTimes(1);
    const jsonAnchor = clickSpy.mock.instances[0] as HTMLAnchorElement;
    expect(jsonAnchor.download).toBe(
      "grace-compiler-architect-folio-resume.json",
    );
    expect(revokeUrl).toHaveBeenCalledWith("blob:resume-json");

    // Download PDF activates snapshot and navigates to /resume-builder/editor?download=1
    fireEvent.click(screen.getByRole("button", { name: /Download PDF/ }));
    await waitFor(() =>
      expect(router.state.location.href).toBe(
        "/resume-builder/editor?download=1",
      ),
    );
    expect(readActiveResume()?.basics.name).toBe("Grace Hopper");

    // Re-render on /account and test Open in Editor & Delete & Sign out
    cleanup();
    const router2 = await renderAccountPage();
    const openButtons = await screen.findAllByRole("button", {
      name: /Open in Editor/,
    });
    fireEvent.click(openButtons[openButtons.length - 1]!);
    await waitFor(() =>
      expect(router2.state.location.pathname).toBe("/resume-builder/editor"),
    );

    cleanup();
    await renderAccountPage();
    const deleteButton = await screen.findByRole("button", {
      name: "Delete saved resume Grace — Compiler Architect",
    });
    fireEvent.click(deleteButton);
    await waitFor(() =>
      expect(screen.getByRole("status")).toHaveTextContent(/Removed/),
    );
    expect(listSavedResumes(googleUser.uid)).toEqual([]);

    fireEvent.click(screen.getByRole("button", { name: "Sign out" }));
    expect(
      await screen.findByRole("button", { name: "Sign in with Google" }),
    ).toBeInTheDocument();

    vi.restoreAllMocks();
  });
});
