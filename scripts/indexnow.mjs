// Sends new and changed pages to IndexNow (Bing). Run by .github/workflows/indexnow.yml after each
// production deploy: node scripts/indexnow.mjs <commit of the previous production deploy>
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";

const site = "https://www.jianasuites.com";
const key = "fd41e4b01ae300ef47b8776a43644a07"; // public by design: also served at /<key>.txt
const datesFile = "lib/page-dates.json";
const previousCommit = process.argv[2];

let before = {};
try {
  before = JSON.parse(execFileSync("git", ["show", `${previousCommit}:${datesFile}`], { encoding: "utf8" }));
} catch {
  console.log("No page dates in the previous deploy, so every page counts as new.");
}
const now = JSON.parse(readFileSync(datesFile, "utf8"));

const sitemap = await fetch(`${site}/sitemap.xml`);
if (!sitemap.ok) throw new Error(`Sitemap returned ${sitemap.status}`);
const urlList = [...(await sitemap.text()).matchAll(/<loc>(.*?)<\/loc>/g)]
  .map((match) => match[1])
  .filter((url) => {
    const { pathname } = new URL(url);
    return now[pathname] !== before[pathname];
  });

if (urlList.length === 0) {
  console.log("No new or changed pages.");
} else {
  const response = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: new URL(site).host, key, keyLocation: `${site}/${key}.txt`, urlList }),
  });
  if (!response.ok) throw new Error(`IndexNow returned ${response.status}: ${await response.text()}`);
  console.log(`Sent ${urlList.length} pages:\n${urlList.join("\n")}`);
}
