import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { AuthProvider, useAuth } from "@/components/portfolio/auth";
import { useResumeCloudSync } from "@/folio/lib/resume/cloud-sync";
import { SAMPLE_RESUME } from "@/folio/lib/resume/sample";
import { setResume, useResume } from "@/folio/lib/resume/store";
import { enableFirebase } from "./firebase-env";

const firebase = await vi.hoisted(async () =>
  (await import("./firebase-mock")).createFirebaseMock(),
);
const firestoreMock = vi.hoisted(() => ({
  syncUserProfile: vi.fn(async () => {}),
  fetchResume: vi.fn(async () => null as typeof SAMPLE_RESUME | null),
  saveResume: vi.fn(async () => {}),
}));
const loadFirestoreMock = vi.hoisted(() => vi.fn(async () => firestoreMock));

vi.mock("@/lib/firebase", () => firebase.module);
vi.mock("@/lib/firestore", () => ({ loadFirestore: loadFirestoreMock }));
vi.mock("sonner", () => ({
  toast: Object.assign(vi.fn(), { success: vi.fn(), error: vi.fn() }),
}));

function SyncHarness() {
  const { signIn, status, user } = useAuth();
  const resume = useResume();
  useResumeCloudSync();
  return (
    <div>
      <span data-testid="status">{status}</span>
      <span data-testid="uid">{user?.uid ?? ""}</span>
      <span data-testid="resume-name">{resume.basics.name}</span>
      <button type="button" onClick={signIn}>
        Sign in
      </button>
    </div>
  );
}

describe("Firestore user and resume sync", () => {
  beforeEach(() => {
    enableFirebase();
    firebase.reset();
    vi.clearAllMocks();
    window.localStorage.clear();
    setResume(SAMPLE_RESUME);
  });

  afterEach(() => {
    vi.useRealTimers();
    cleanup();
  });

  it("syncs the user profile and loads the cloud resume on Google sign-in", async () => {
    const cloudResume = {
      ...SAMPLE_RESUME,
      basics: { ...SAMPLE_RESUME.basics, name: "Cloud Ada" },
    };
    firestoreMock.fetchResume.mockResolvedValueOnce(cloudResume);

    render(
      <AuthProvider>
        <SyncHarness />
      </AuthProvider>,
    );

    fireEvent.click(screen.getByRole("button", { name: "Sign in" }));

    await waitFor(() => {
      expect(screen.getByTestId("status")).toHaveTextContent("signed-in");
    });

    await waitFor(() => {
      expect(firestoreMock.syncUserProfile).toHaveBeenCalledWith(
        expect.objectContaining({
          uid: "u1",
          email: "ada@example.com",
          name: "Ada Lovelace",
        }),
      );
      expect(firestoreMock.fetchResume).toHaveBeenCalledWith("u1");
      expect(screen.getByTestId("resume-name")).toHaveTextContent("Cloud Ada");
    });
  });

  it("debounces saving resume edits to Firestore while signed in", async () => {
    vi.useFakeTimers();
    firestoreMock.fetchResume.mockResolvedValueOnce(null);

    render(
      <AuthProvider>
        <SyncHarness />
      </AuthProvider>,
    );

    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: "Sign in" }));
      await Promise.resolve();
      await Promise.resolve();
      await Promise.resolve();
    });

    expect(firestoreMock.saveResume).toHaveBeenCalledTimes(1);

    act(() => {
      setResume((prev) => ({
        ...prev,
        basics: { ...prev.basics, name: "Updated Ada" },
      }));
    });

    // Not yet saved before debounce elapses.
    expect(firestoreMock.saveResume).toHaveBeenCalledTimes(1);

    await act(async () => {
      await vi.advanceTimersByTimeAsync(1600);
    });

    expect(firestoreMock.saveResume).toHaveBeenCalledTimes(2);
    expect(firestoreMock.saveResume).toHaveBeenLastCalledWith(
      "u1",
      expect.objectContaining({
        basics: expect.objectContaining({ name: "Updated Ada" }),
      }),
    );
  });
});
