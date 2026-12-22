// Regression test for the exported sitemap. Run after `pnpm build`:
//   node --test tests/seo/sitemap.test.mjs
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const OUT_DIR = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../../out",
);
const ORIGIN = "https://nabilfikrisp.pages.dev";

/** Exported HTML files relative to out/, excluding Next.js internal pages. */
function listExportedHtmlFiles() {
  return readdirSync(OUT_DIR, { recursive: true })
    .map((entry) => entry.split(path.sep).join("/"))
    .filter((entry) => entry.endsWith(".html"))
    .filter((entry) => !entry.startsWith("_next/"));
}

/** Maps an exported file to its public route: index.html -> "/", blogs.html -> "/blogs". */
function toRoutePath(htmlFile) {
  const withoutExtension = htmlFile.replace(/\.html$/, "");
  if (withoutExtension === "index") return "/";
  return "/" + withoutExtension.replace(/\/index$/, "");
}

function isNoIndex(html) {
  const meta = html.match(/<meta[^>]+name="robots"[^>]+content="([^"]*)"/i);
  return meta !== null && /\bnoindex\b/i.test(meta[1]);
}

/** Public routes whose exported page does not opt out of indexing with noindex. */
function discoverIndexableRoutes() {
  return listExportedHtmlFiles()
    .filter(
      (htmlFile) =>
        !isNoIndex(readFileSync(path.join(OUT_DIR, htmlFile), "utf8")),
    )
    .map(toRoutePath);
}

/** Reads the <loc> entries of a sitemap or sitemap index. */
function readSitemapLocations(fileName) {
  const xml = readFileSync(path.join(OUT_DIR, fileName), "utf8");
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
}

test("robots.txt points crawlers at the sitemap index", () => {
  const robots = readFileSync(path.join(OUT_DIR, "robots.txt"), "utf8");
  const sitemapUrls = [...robots.matchAll(/^Sitemap:\s*(\S+)\s*$/gm)].map(
    (match) => match[1],
  );
  assert.deepEqual(sitemapUrls, [`${ORIGIN}/sitemap.xml`]);
});

test("the sitemap index references the child sitemap", () => {
  assert.deepEqual(readSitemapLocations("sitemap.xml"), [
    `${ORIGIN}/sitemap-0.xml`,
  ]);
});

test("each indexable page appears in the child sitemap exactly once", () => {
  const expectedUrls = discoverIndexableRoutes()
    .map((route) => (route === "/" ? ORIGIN : `${ORIGIN}${route}`))
    .sort();
  const listedUrls = readSitemapLocations("sitemap-0.xml");

  assert.equal(
    new Set(listedUrls).size,
    listedUrls.length,
    `sitemap-0.xml contains duplicate URLs:\n${listedUrls.join("\n")}`,
  );
  assert.deepEqual([...listedUrls].sort(), expectedUrls);
});
