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
import { resumeSummary } from "@/lib/saved-resumes";
import { SAMPLE_RESUME } from "@/folio/lib/resume/sample";
import { enableFirebase } from "./firebase-env";
import { googleUser } from "./firebase-mock";

const firebase = await vi.hoisted(async () =>
  (await import("./firebase-mock")).createFirebaseMock(),
);
const firestoreMock = vi.hoisted(() => ({
  syncUserProfile: vi.fn(async () => {}),
  fetchResume: vi.fn(async () => null as typeof SAMPLE_RESUME | null),
  saveResume: vi.fn(async () => {}),
  deleteResume: vi.fn(async () => {}),
}));
vi.mock("@/lib/firebase", () => firebase.module);
vi.mock("@/lib/firestore", () => ({
  loadFirestore: vi.fn(async () => firestoreMock),
}));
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

describe("Resume summary", () => {
  it("extracts display metadata from a Folio resume", () => {
    const summary = resumeSummary(SAMPLE_RESUME);
    expect(summary.name).toBe(SAMPLE_RESUME.basics.name);
    expect(summary.template).toBe(SAMPLE_RESUME.design.template);
    expect(summary.paper).toBe(
      SAMPLE_RESUME.design.paper === "letter" ? "US Letter" : "A4",
    );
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

  it("shows the signed-in user's profile and cloud resume", async () => {
    enableFirebase();
    localStorage.setItem(SIGNED_IN_HINT_KEY, "1");
    firebase.state.current = googleUser;
    firestoreMock.fetchResume.mockResolvedValueOnce({
      ...SAMPLE_RESUME,
      basics: {
        ...SAMPLE_RESUME.basics,
        name: "Ada Lovelace",
        title: "Principal Computing Engineer",
      },
    });

    await renderAccountPage();

    expect(
      await screen.findByRole("heading", { level: 2, name: "Ada Lovelace" }),
    ).toBeInTheDocument();
    expect(
      await screen.findByRole("heading", { level: 3, name: "Ada Lovelace" }),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Principal Computing Engineer"),
    ).toBeInTheDocument();
    expect(screen.getByText("Cloud resume")).toBeInTheDocument();
  });

  it("shows an empty state when the user has no saved resume yet", async () => {
    enableFirebase();
    localStorage.setItem(SIGNED_IN_HINT_KEY, "1");
    firebase.state.current = googleUser;
    firestoreMock.fetchResume.mockResolvedValueOnce(null);

    await renderAccountPage();

    expect(
      await screen.findByText("No saved resume in your account yet"),
    ).toBeInTheDocument();
  });

  it("opens editor, triggers ?download=1, exports JSON, deletes cloud resume, and signs out", async () => {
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

    const graceResume = {
      ...SAMPLE_RESUME,
      basics: { ...SAMPLE_RESUME.basics, name: "Grace Hopper" },
    };
    firestoreMock.fetchResume.mockResolvedValue(graceResume);

    const router = await renderAccountPage();
    expect(
      await screen.findByRole("heading", {
        level: 3,
        name: "Grace Hopper",
      }),
    ).toBeInTheDocument();

    // Export JSON triggers download
    fireEvent.click(screen.getByRole("button", { name: /Export JSON/ }));
    expect(createUrl).toHaveBeenCalledTimes(1);
    expect(clickSpy).toHaveBeenCalledTimes(1);
    const jsonAnchor = clickSpy.mock.instances[0] as HTMLAnchorElement;
    expect(jsonAnchor.download).toBe("grace-hopper-folio-resume.json");
    expect(revokeUrl).toHaveBeenCalledWith("blob:resume-json");

    // Download PDF navigates to /resume-builder/editor?download=1
    fireEvent.click(screen.getByRole("button", { name: /Download PDF/ }));
    await waitFor(() =>
      expect(router.state.location.href).toBe(
        "/resume-builder/editor?download=1",
      ),
    );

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
      name: "Delete saved resume Grace Hopper",
    });
    fireEvent.click(deleteButton);
    await waitFor(() =>
      expect(screen.getByRole("status")).toHaveTextContent(/Removed/),
    );
    expect(firestoreMock.deleteResume).toHaveBeenCalledWith(googleUser.uid);

    fireEvent.click(screen.getByRole("button", { name: "Sign out" }));
    expect(
      await screen.findByRole("button", { name: "Sign in with Google" }),
    ).toBeInTheDocument();

    vi.restoreAllMocks();
  });
});
