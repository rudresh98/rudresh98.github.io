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

console.log(
  `Verified ${requiredFiles.length} prerendered routes/files and resume asset in dist/client.`,
);
