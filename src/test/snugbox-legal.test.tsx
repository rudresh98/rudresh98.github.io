import { QueryClient } from "@tanstack/react-query";
import { act, render, screen } from "@testing-library/react";
import {
  createMemoryHistory,
  createRootRoute,
  createRouter,
  RouterProvider,
} from "@tanstack/react-router";
import type { ReactNode } from "react";
import { describe, expect, it } from "vitest";

import { SnugboxLegalPageView } from "@/components/portfolio/snugbox-legal";
import { profile } from "@/lib/portfolio";
import {
  canonicalUrl,
  llmsFullTxt,
  llmsTxt,
  pageSeo,
  sitemapXml,
} from "@/lib/seo";
import {
  snugboxLegalContact,
  snugboxLegalPages,
  snugboxLegalUpdated,
  supportMailto,
} from "@/lib/snugbox-legal";
import { routeTree } from "@/routeTree.gen";

// The pages contain router Links, so render them as the root of a memory router.
async function renderInRouter(node: ReactNode) {
  const router = createRouter({
    routeTree: createRootRoute({ component: () => <>{node}</> }),
    history: createMemoryHistory({ initialEntries: ["/"] }),
  });
  await act(() => router.load());
  render(<RouterProvider router={router} />);
}

describe("Snugbox legal pages", () => {
  it("route as their own pages without turning /snugbox into a layout", () => {
    const router = createRouter({
      routeTree,
      context: { queryClient: new QueryClient() },
    });
    expect(router.matchRoutes("/snugbox").at(-1)?.routeId).toBe("/snugbox");
    for (const page of snugboxLegalPages)
      expect(router.matchRoutes(page.path).at(-1)?.routeId).toBe(
        page.path.replace("/snugbox/", "/snugbox_/"),
      );
  });

  it("keep search text within the SEO limits and in the sitemap and llms files", () => {
    for (const page of snugboxLegalPages) {
      const seo = pageSeo[page.path];
      expect(seo.title.length).toBeLessThanOrEqual(60);
      expect(seo.description.length).toBeLessThanOrEqual(160);
      expect(sitemapXml()).toContain(`<loc>${canonicalUrl(page.path)}</loc>`);
      expect(llmsTxt()).toContain(canonicalUrl(page.path));
      expect(llmsFullTxt()).toContain(page.summary);
    }
    expect(sitemapXml()).toContain(`<lastmod>${snugboxLegalUpdated}</lastmod>`);
  });

  it("opens a prefilled mail draft for support instead of claiming a send", () => {
    const href = supportMailto();
    expect(href).toContain(`mailto:${profile.email}?subject=`);
    expect(decodeURIComponent(href)).toContain("Android version:");
    expect(snugboxLegalContact.email).toBe(profile.email);
  });

  it.each(snugboxLegalPages)("renders $label", async (page) => {
    await renderInRouter(<SnugboxLegalPageView id={page.id} />);
    expect(
      await screen.findByRole("heading", { level: 1, name: page.title }),
    ).toBeVisible();
    for (const section of page.sections)
      expect(
        screen.getByRole("heading", { level: 2, name: section.heading }),
      ).toBeVisible();
    expect(screen.getByText(/Last updated/)).toBeVisible();
    expect(screen.getByRole("link", { name: "About Snugbox" })).toHaveAttribute(
      "href",
      "/snugbox",
    );
    if (page.id === "support")
      expect(
        screen.getByRole("link", { name: /Email Snugbox support/ }),
      ).toHaveAttribute("href", supportMailto());
  });
});
