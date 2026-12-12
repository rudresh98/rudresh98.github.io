import { createFileRoute, Outlet } from "@tanstack/react-router";
import folioCss from "@/folio/styles.css?url";
import { THEME_SCRIPT } from "@/folio/lib/theme";
import { FolioLayout, FolioNotFound } from "@/folio/pages/layout";

// Folio, the resume builder, runs as its own app inside the portfolio: the root route leaves out
// the portfolio's stylesheet, icons, manifest, and chrome under /resume-builder, and this layout
// brings Folio's own, so the two designs never share CSS.
export const Route = createFileRoute("/resume-builder")({
  head: () => ({
    meta: [
      { name: "application-name", content: "Folio" },
      { name: "apple-mobile-web-app-title", content: "Folio" },
      { name: "apple-mobile-web-app-status-bar-style", content: "default" },
      { name: "mobile-web-app-capable", content: "yes" },
      // Matches --color-paper, so the installed app's title bar blends in.
      { name: "theme-color", content: "#fafaf7" },
    ],
    links: [
      { rel: "stylesheet", href: folioCss },
      { rel: "icon", href: "/resume-builder/favicon.ico", sizes: "32x32" },
      { rel: "apple-touch-icon", href: "/resume-builder/apple-icon.png" },
      { rel: "manifest", href: "/resume-builder/manifest.webmanifest" },
    ],
    // Sets data-theme on <html> before first paint, so a saved dark theme never flashes light.
    scripts: [{ children: THEME_SCRIPT }],
  }),
  component: () => (
    <FolioLayout>
      <Outlet />
    </FolioLayout>
  ),
  notFoundComponent: FolioNotFound,
});
