// Tells Bing (and other IndexNow engines) which pages changed, so ChatGPT search, Copilot and
// DuckDuckGo see updates within hours. Run after a deploy: `yarn indexnow`.
// The key file lives at public/27421a066e70df29d3bbd07b813221b3.txt and must be live before this runs.
const host = "rudresh98.github.io";
const key = "27421a066e70df29d3bbd07b813221b3";
const sitemap = `https://${host}/sitemap.xml`;

const xml = await (await fetch(sitemap)).text();
const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
if (urlList.length === 0) throw new Error(`No URLs found in ${sitemap}`);

const response = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({
    host,
    key,
    keyLocation: `https://${host}/${key}.txt`,
    urlList,
  }),
});
console.log(
  `IndexNow: submitted ${urlList.length} URLs, HTTP ${response.status}`,
);
if (!response.ok && response.status !== 202) process.exitCode = 1;
