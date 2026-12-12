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
import { SiteFooter } from "@/folio/components/site/site-footer";
import { SiteHeader } from "@/folio/components/site/site-header";
import { SIGNED_IN_HINT_KEY } from "@/lib/auth";
import { profile } from "@/lib/portfolio";
import { enableFirebase } from "./firebase-env";
import { googleUser } from "./firebase-mock";

const firebase = await vi.hoisted(async () =>
  (await import("./firebase-mock")).createFirebaseMock(),
);
vi.mock("@/lib/firebase", () => firebase.module);
vi.mock("sonner", () => ({
  toast: Object.assign(vi.fn(), { success: vi.fn(), error: vi.fn() }),
}));

async function renderSiteHeader() {
  const root = createRootRoute({
    component: () => (
      <AuthProvider>
        <SiteHeader />
        <Outlet />
        <SiteFooter />
      </AuthProvider>
    ),
  });
  const routes = [
    "/",
    "/contact",
    "/projects/$projectId",
    "/resume-builder",
    "/resume-builder/templates",
    "/resume-builder/editor",
    "/account",
  ].map((path) =>
    createRoute({ getParentRoute: () => root, path, component: () => null }),
  );
  const router = createRouter({
    routeTree: root.addChildren(routes),
    history: createMemoryHistory({ initialEntries: ["/resume-builder/"] }),
  });
  await act(() => router.load());
  render(<RouterProvider router={router} />);
  return router;
}

beforeEach(() => firebase.reset());
afterEach(() => localStorage.clear());

describe("Folio SiteHeader login icon", () => {
  it("shows a link to /account when Firebase is disabled", async () => {
    await renderSiteHeader();
    expect(
      screen.getByRole("link", { name: "Account & saved resumes" }),
    ).toHaveAttribute("href", "/account");
  });

  it("shows the Google sign-in icon button on /resume-builder/ when signed out", async () => {
    enableFirebase();
    await renderSiteHeader();

    const button = await screen.findByRole("button", {
      name: "Sign in with Google",
    });
    fireEvent.click(button);

    expect(
      await screen.findByRole("button", { name: "Account: Ada Lovelace" }),
    ).toBeInTheDocument();
    expect(firebase.sdk.signIn).toHaveBeenCalledTimes(1);
  });

  it("opens account menu with /account link and sign out when signed in", async () => {
    enableFirebase();
    localStorage.setItem(SIGNED_IN_HINT_KEY, "1");
    firebase.state.current = googleUser;
    await renderSiteHeader();

    const accountBtn = await screen.findByRole("button", {
      name: "Account: Ada Lovelace",
    });
    fireEvent.click(accountBtn);

    const accountLink = screen.getByRole("menuitem", {
      name: "Account & saved resumes",
    });
    expect(accountLink).toHaveAttribute("href", "/account");

    fireEvent.click(screen.getByRole("menuitem", { name: "Sign out" }));
    await waitFor(() =>
      expect(
        screen.getByRole("button", { name: "Sign in with Google" }),
      ).toBeInTheDocument(),
    );
  });

  it("shows Developed by Rudresh Oza and portfolio/social links in SiteFooter", async () => {
    await renderSiteHeader();
    expect(screen.getByText(/Developed by/)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: profile.name })).toHaveAttribute(
      "href",
      "/",
    );
    expect(screen.getByRole("link", { name: "GitHub" })).toHaveAttribute(
      "href",
      profile.github,
    );
    expect(screen.getByRole("link", { name: "LinkedIn" })).toHaveAttribute(
      "href",
      profile.linkedin,
    );
    expect(screen.getByRole("link", { name: "Email" })).toHaveAttribute(
      "href",
      `mailto:${profile.email}`,
    );
    expect(screen.getByRole("link", { name: "Case Study" })).toHaveAttribute(
      "href",
      "/projects/resume-builder",
    );
  });
});
