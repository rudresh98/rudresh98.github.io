import { cleanup, render, screen, waitFor } from "@testing-library/react";
import { createMemoryHistory, RouterProvider } from "@tanstack/react-router";
import { afterEach, describe, expect, it } from "vitest";
import { getRouter } from "@/router";
import { messages } from "@/lib/messages/all";

// The real route tree and router (including the language-prefix rewrite) at a given public URL.
async function renderAt(url: string) {
  const router = await getRouter({
    history: createMemoryHistory({ initialEntries: [url] }),
  });
  await router.load();
  render(<RouterProvider router={router} />);
  return router;
}
afterEach(() => {
  cleanup();
  document.documentElement.removeAttribute("lang");
});

describe("Language routing", () => {
  it("serves the Japanese About page from /ja/about/ with Japanese chrome and links", async () => {
    const router = await renderAt("/ja/about/");
    // The prefix is removed before matching, so the one About route handles every language.
    expect(router.state.location.pathname).toBe("/about/");
    expect(
      await screen.findByRole("heading", {
        level: 1,
        name: messages.ja.about.title,
      }),
    ).toBeInTheDocument();
    await waitFor(() => expect(document.documentElement.lang).toBe("ja"));
    expect(
      screen.getByRole("link", { name: messages.ja.chrome.letsTalk }),
    ).toHaveAttribute("href", "/ja/contact/");
    expect(
      screen.getByRole("link", { name: messages.ja.nav["/projects"].label }),
    ).toHaveAttribute("href", "/ja/projects/");
    // The skip link is the first focusable element and uses the page language.
    expect(
      screen.getByRole("link", { name: messages.ja.chrome.skipToContent }),
    ).toHaveAttribute("href", "#main-content");
  });

  it("links to the same page in every other language from the footer", async () => {
    await renderAt("/de/contact/");
    const nav = await screen.findByRole("navigation", {
      name: messages.de.chrome.language,
    });
    const all = Array.from(nav.querySelectorAll("a"));
    // The site's own languages, then Google Translate links for extra languages.
    const isGoogle = (a: HTMLAnchorElement) =>
      a.href.includes(".translate.goog/");
    const links = all.filter((a) => !isGoogle(a));
    expect(links).toHaveLength(11);
    expect(links.find((a) => a.textContent === "हिन्दी")).toHaveAttribute(
      "href",
      "/hi/contact/",
    );
    const google = all.filter(isGoogle);
    expect(google.length).toBeGreaterThan(0);
    for (const a of google) {
      expect(a.getAttribute("href")).toMatch(
        /^https:\/\/[a-z0-9-]+\.translate\.goog\/contact\/\?_x_tr_sl=en&_x_tr_tl=/,
      );
    }
    expect(links.find((a) => a.textContent === "日本語")).toHaveAttribute(
      "href",
      "/ja/contact/",
    );
    expect(links.find((a) => a.textContent === "English")).toHaveAttribute(
      "href",
      "/contact/",
    );
    const german = links.find((a) => a.textContent === "Deutsch")!;
    expect(german).toHaveAttribute("aria-current", "true");
    expect(german).toHaveAttribute("lang", "de");
    // Each language is announced in its own language.
    expect(links.find((a) => a.textContent === "简体中文")).toHaveAttribute(
      "lang",
      "zh-Hans",
    );
  });

  it("keeps English URLs unprefixed", async () => {
    await renderAt("/about/");
    expect(
      await screen.findByRole("heading", {
        level: 1,
        name: messages.en.about.title,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: messages.en.chrome.letsTalk }),
    ).toHaveAttribute("href", "/contact/");
  });

  it("marks English-only case-study text on a translated page so screen readers switch voice", async () => {
    await renderAt("/ja/projects/");
    const heading = await screen.findByRole("heading", {
      level: 1,
      name: messages.ja.work.galleryHeading,
    });
    expect(heading).toBeInTheDocument();
    const card = await screen.findAllByText("AI Agent Platform");
    expect(card[0]).toHaveAttribute("lang", "en");
  });
});
