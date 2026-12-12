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
});
