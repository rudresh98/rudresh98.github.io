import { QueryClient } from "@tanstack/react-query";
import { act, render, screen, within } from "@testing-library/react";
import {
  createMemoryHistory,
  createRootRoute,
  createRouter,
  RouterProvider,
} from "@tanstack/react-router";
import { existsSync } from "node:fs";
import { join } from "node:path";
import type { ReactNode } from "react";
import { describe, expect, it } from "vitest";

import { AppBand, AppDownload } from "@/components/portfolio/app-showcase";
import { navigation } from "@/lib/navigation";
import {
  canonicalUrl,
  llmsTxt,
  sitemapXml,
  softwareApplicationJsonLd,
} from "@/lib/seo";
import { snugbox } from "@/lib/snugbox";
import { snugboxScreenImages, snugboxScreenSizes } from "@/lib/snugbox-screens";
import { routeTree } from "@/routeTree.gen";
import { Route } from "@/routes/snugbox";

const SnugboxPage = Route.options.component!;

// Sections contain router Links, so render them as the root of a memory router.
async function renderInRouter(node: ReactNode) {
  const router = createRouter({
    routeTree: createRootRoute({ component: () => <>{node}</> }),
    history: createMemoryHistory({ initialEntries: ["/"] }),
  });
  await act(() => router.load());
  render(<RouterProvider router={router} />);
}

// The same app before its Google Play listing, when the APK was the only way to install it.
const { playStoreUrl, ...apkOnly } = snugbox;

describe("Snugbox download", () => {
  it("leads with the Google Play listing and keeps the APK as a second way in", () => {
    render(<AppDownload app={snugbox} />);
    const store = screen.getByRole("link", {
      name: /Get it on Google Play.*opens Google Play in a new tab/,
    });
    expect(store).toHaveAttribute("href", playStoreUrl);
    expect(store).toHaveAttribute("target", "_blank");
    expect(store).toHaveAttribute("rel", "noopener noreferrer");
    const apk = screen.getByRole("link", {
      name: /download the APK.*opens Google Drive in a new tab/,
    });
    expect(apk).toHaveAttribute("href", snugbox.apkUrl);
    expect(apk).toHaveAttribute("target", "_blank");
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });

  it("offers Google Play alone when there is no APK", () => {
    const { apkUrl, ...storeOnly } = snugbox;
    render(<AppDownload app={storeOnly} />);
    expect(screen.getAllByRole("link")).toHaveLength(1);
    expect(screen.getByRole("link")).toHaveAttribute("href", playStoreUrl);
  });

  it("stays a disabled coming-soon button until the app is published", () => {
    const { apkUrl, ...unpublished } = apkOnly;
    render(<AppDownload app={unpublished} />);
    const button = screen.getByRole("button", { name: /Download APK/ });
    expect(button).toBeDisabled();
    expect(button).toHaveTextContent(/Coming soon/i);
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
    expect(screen.getByText(/APK will be available here soon/)).toBeVisible();
  });

  it("becomes a real download once an APK URL is set", () => {
    render(
      <AppDownload app={{ ...apkOnly, apkUrl: "/downloads/snugbox.apk" }} />,
    );
    const link = screen.getByRole("link", { name: /Download APK/ });
    expect(link).toHaveAttribute("href", "/downloads/snugbox.apk");
    expect(link).toHaveAttribute("download", "Snugbox.apk");
    expect(link).not.toHaveAttribute("target");
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });

  it("opens an external file host in a new tab and says so", () => {
    const url = "https://drive.google.com/drive/folders/example";
    render(<AppDownload app={{ ...apkOnly, apkUrl: url }} />);
    const link = screen.getByRole("link", {
      name: /Download APK.*opens .+ in a new tab/,
    });
    expect(link).toHaveAttribute("href", url);
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
    expect(link).not.toHaveAttribute("download");
  });
});

describe("Snugbox page", () => {
  it("describes the app, every feature, and every screen", async () => {
    await renderInRouter(<SnugboxPage />);
    expect(await screen.findByRole("heading", { level: 1 })).toHaveTextContent(
      snugbox.name,
    );
    for (const feature of snugbox.features)
      expect(
        screen.getByRole("heading", { level: 3, name: feature.title }),
      ).toBeInTheDocument();
    for (const screenshot of snugbox.screens) {
      const image = screen.getByRole("img", { name: screenshot.alt });
      const size = snugboxScreenSizes[screenshot.id];
      expect(image).toHaveAttribute("width", String(size.width));
      expect(image).toHaveAttribute("height", String(size.height));
      expect(screen.getByText(screenshot.caption)).toBeInTheDocument();
    }
  });

  it("offers Google Play and the APK in the intro and the closing call to action", async () => {
    await renderInRouter(<SnugboxPage />);
    const stores = await screen.findAllByRole("link", {
      name: /Get it on Google Play/,
    });
    expect(stores).toHaveLength(2);
    for (const store of stores)
      expect(store).toHaveAttribute("href", playStoreUrl);
    const downloads = screen.getAllByRole("link", { name: /download the APK/ });
    expect(downloads).toHaveLength(2);
    for (const download of downloads)
      expect(download).toHaveAttribute("href", snugbox.apkUrl);
    expect(
      screen.getByText(/Install it from Google Play, or download the APK/),
    ).toBeVisible();
  });

  it("is reachable from the Projects page band", async () => {
    await renderInRouter(
      <AppBand
        app={snugbox}
        images={snugboxScreenImages}
        sizes={snugboxScreenSizes}
      />,
    );
    const band = await screen.findByRole("heading", { name: snugbox.name });
    const link = within(band.parentElement!.parentElement!).getByRole("link", {
      name: /See the app/,
    });
    expect(link).toHaveAttribute("href", "/snugbox");
  });
});

describe("Snugbox navigation and search", () => {
  it("routes /snugbox and lists it in the dock", () => {
    const router = createRouter({
      routeTree,
      context: { queryClient: new QueryClient() },
    });
    expect(router.matchRoutes("/snugbox").at(-1)?.routeId).toBe("/snugbox");
    expect(navigation.map((item) => item.to)).toContain("/snugbox");
  });

  it("names the store listing and the APK without inventing a price or rating", () => {
    const app = softwareApplicationJsonLd(snugbox);
    expect(app).toMatchObject({
      "@type": "SoftwareApplication",
      name: snugbox.name,
      operatingSystem: "Android",
      url: canonicalUrl("/snugbox"),
    });
    expect(app).toHaveProperty("installUrl", playStoreUrl);
    expect(app).toHaveProperty("downloadUrl", snugbox.apkUrl);
    expect(softwareApplicationJsonLd(apkOnly)).not.toHaveProperty("installUrl");
    expect(app).not.toHaveProperty("offers");
    expect(app).not.toHaveProperty("aggregateRating");
  });

  it("shows the app card, not the site card, when the page is shared", async () => {
    // The head reads the URL's language from the route context.
    const head = await Route.options.head!({
      match: { context: { locale: "en" } },
    } as never);
    const image = "https://rudresh98.github.io/snugbox-og.jpg";
    for (const tag of [
      { property: "og:image", content: image },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: snugbox.shareImage.alt },
      { name: "twitter:image", content: image },
      { name: "twitter:image:alt", content: snugbox.shareImage.alt },
    ])
      expect(head?.meta).toContainEqual(tag);
    expect(existsSync(join("public", snugbox.shareImage.path))).toBe(true);
  });

  it("gives search engines the app card and every screenshot", () => {
    const app = softwareApplicationJsonLd(snugbox, [
      "/assets/save-link.png",
      "https://cdn.example.com/home.png",
    ]);
    expect(app).toMatchObject({
      image: "https://rudresh98.github.io/snugbox-og.jpg",
      screenshot: [
        "https://rudresh98.github.io/assets/save-link.png",
        "https://cdn.example.com/home.png",
      ],
    });
    expect(softwareApplicationJsonLd(snugbox)).not.toHaveProperty("screenshot");
  });

  it("is in the sitemap and llms.txt", () => {
    expect(sitemapXml()).toContain(`<loc>${canonicalUrl("/snugbox")}</loc>`);
    expect(llmsTxt()).toContain(`[Snugbox](${canonicalUrl("/snugbox")})`);
  });
});
