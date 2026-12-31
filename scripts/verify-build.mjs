import fs from "node:fs";
import path from "node:path";

const distDir = path.resolve(process.cwd(), "dist/client");

const requiredFiles = [
  "index.html",
  "404.html",
  "sitemap.xml",
  "llms.txt",
  "llms-full.txt",
  "account/index.html",
  "resume-builder/index.html",
  "resume-builder/editor/index.html",
  "resume-builder/templates/index.html",
  "resume-builder/sw.js",
  "blog/index.html",
  "blog/rss.xml",
  "blog/langgraph-idempotent-tool-calls/index.html",
  "blog/postgres-alter-table-lock-queue/index.html",
  "blog/webhook-signature-raw-body/index.html",
  "hire-remote-developer/index.html",
  // Region pages, one per market with its own delivered project.
  "hire-remote-developer-uk/index.html",
  "hire-remote-developer-canada/index.html",
  // Redirect pages for retired landing URLs.
  "hire-remote-developer-usa/index.html",
  "full-stack-developer-gujarat/index.html",
];

for (const rel of requiredFiles) {
  const full = path.join(distDir, rel);
  if (!fs.existsSync(full)) {
    console.error(`Missing build output: ${rel}`);
    process.exit(1);
  }
}

const assetsDir = path.join(distDir, "assets");
const assets = fs.existsSync(assetsDir) ? fs.readdirSync(assetsDir) : [];
const hasResumePdf = assets.some((file) =>
  /^rudresh-oza-resume.*\.pdf$/i.test(file),
);
if (!hasResumePdf) {
  console.error("Missing rudresh-oza-resume PDF in dist/client/assets");
  process.exit(1);
}

// Language-prefixed copies of English-only pages must stay out of the index: the English URL is the page.
// The lists mirror `localeCodes` and `translatedPaths` in src/lib/i18n.ts (this script runs without a bundler).
const languages = ["hi", "zh", "ja", "ms", "de", "fr", "es", "it", "nl", "sv"];
const translated = new Set([
  "",
  "about",
  "contact",
  "projects",
  "forward-deployed-engineer",
  "genai-developer",
  "full-stack-developer",
]);
function htmlFiles(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return htmlFiles(full);
    return entry.name === "index.html" ? [full] : [];
  });
}
let copies = 0;
for (const language of languages) {
  const root = path.join(distDir, language);
  if (!fs.existsSync(root)) {
    console.error(`Missing language build: ${language}/`);
    process.exit(1);
  }
  for (const file of htmlFiles(root)) {
    const page = path.relative(root, path.dirname(file));
    const html = fs.readFileSync(file, "utf8");
    const head = html.slice(0, html.indexOf("</head>"));
    const noindex = /<meta name="robots" content="noindex[^"]*"/.test(head);
    if (translated.has(page)) {
      if (noindex || !head.includes('rel="canonical"')) {
        console.error(`Translated page is not indexable: ${language}/${page}`);
        process.exit(1);
      }
      continue;
    }
    copies += 1;
    // A redirect page for a retired URL is noindex and names its target as canonical; every other copy
    // must have no canonical, so it never competes with the English page.
    const redirect = head.includes('http-equiv="refresh"');
    if (!noindex || (!redirect && head.includes('rel="canonical"'))) {
      console.error(
        `Untranslated copy must be noindex with no canonical: ${language}/${page}`,
      );
      process.exit(1);
    }
  }
}

console.log(
  `Verified ${copies} language copies of English-only pages are noindex.`,
);
console.log(
  `Verified ${requiredFiles.length} prerendered routes/files and resume asset in dist/client.`,
);
