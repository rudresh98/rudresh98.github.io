import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { SignInDialog } from "@/folio/components/editor/sign-in-dialog";
import { downloadNeedsSignIn } from "@/folio/lib/download-gate";

const props = {
  open: true,
  status: "signed-out" as const,
  pending: false,
  error: null,
  onSignIn: vi.fn(),
  onWarm: vi.fn(),
  onClose: vi.fn(),
};

describe("Folio download gate", () => {
  it("asks for a sign-in unless signed in, or when sign-in isn't configured", () => {
    expect(downloadNeedsSignIn("signed-out")).toBe(true);
    expect(downloadNeedsSignIn("unknown")).toBe(true);
    expect(downloadNeedsSignIn("signed-in")).toBe(false);
    expect(downloadNeedsSignIn("disabled")).toBe(false);
  });

  it("offers Google sign-in, says signing in saves a copy to the account, and can be closed", () => {
    render(<SignInDialog {...props} />);
    expect(screen.getByRole("dialog")).toHaveAccessibleName(
      /Sign in with Google to download/,
    );
    expect(
      screen.getByText(/saves a copy of your resume to your account/),
    ).toBeInTheDocument();
    fireEvent.click(
      screen.getByRole("button", { name: /Continue with Google/ }),
    );
    expect(props.onSignIn).toHaveBeenCalledTimes(1);
    fireEvent.keyDown(window, { key: "Escape" });
    expect(props.onClose).toHaveBeenCalledTimes(1);
  });

  it("waits while the saved session is checked and shows a failed sign-in", () => {
    const { rerender } = render(<SignInDialog {...props} status="unknown" />);
    expect(
      screen.getByRole("button", { name: /Checking your sign-in/ }),
    ).toBeDisabled();
    rerender(<SignInDialog {...props} error="Couldn't reach Google." />);
    expect(screen.getByRole("alert")).toHaveTextContent(
      "Couldn't reach Google",
    );
  });

  it("renders nothing while closed", () => {
    render(<SignInDialog {...props} open={false} />);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("offers a direct Download PDF button when already signed in", () => {
    const onDownload = vi.fn();
    const onClose = vi.fn();
    render(
      <SignInDialog
        {...props}
        status="signed-in"
        onDownload={onDownload}
        onClose={onClose}
      />,
    );
    const button = screen.getByRole("button", { name: "Download PDF" });
    fireEvent.click(button);
    expect(onDownload).toHaveBeenCalledTimes(1);
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});
