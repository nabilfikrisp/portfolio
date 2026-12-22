import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { parse } from "parse5";

const [baseline, candidate = "out"] = process.argv.slice(2);
if (!baseline)
  throw new Error("Usage: pnpm compare:exports <baseline-out> [candidate-out]");

function htmlFiles(directory) {
  return readdirSync(directory, { recursive: true })
    .filter((file) => file.endsWith(".html"))
    .sort();
}

// Ignore build-specific scripts, asset hashes, and CSS. Compare the content
// crawlers receive, including text inside headings and link destinations.
function readPage(file) {
  const page = {
    text: "",
    headings: [],
    links: [],
    images: [],
    metadata: [],
    schemas: [],
  };
  function visit(node) {
    const { tagName, childNodes = [] } = node;
    const attrs = Object.fromEntries(
      (node.attrs ?? []).map(({ name, value }) => [name, value]),
    );
    if (tagName === "script") {
      if (attrs.type === "application/ld+json")
        page.schemas.push(JSON.parse(childNodes[0].value));
      return "";
    }
    if (tagName === "style") return "";
    if (node.nodeName === "#text") return node.value;
    const text = childNodes.map(visit).join("");
    if (tagName === "body") page.text = text;
    if (/^h[1-6]$/.test(tagName)) page.headings.push([tagName, text]);
    if (tagName === "a")
      page.links.push([attrs.href, attrs["aria-label"], text]);
    if (tagName === "img")
      page.images.push([attrs.src, attrs.alt, attrs.title]);
    if (tagName === "title") page.metadata.push(["title", text]);
    if (tagName === "meta" && (attrs.name || attrs.property))
      page.metadata.push([attrs.name ?? attrs.property, attrs.content]);
    if (tagName === "link" && attrs.rel === "canonical")
      page.metadata.push(["canonical", attrs.href]);
    return text;
  }
  visit(parse(readFileSync(file, "utf8")));
  return page;
}

const files = htmlFiles(baseline);
assert(files.includes("index.html"), "Missing baseline homepage");
assert.deepEqual(htmlFiles(candidate), files, "Exported HTML routes changed");
for (const file of files) {
  const before = readPage(join(baseline, file));
  const after = readPage(join(candidate, file));
  for (const field of Object.keys(before)) {
    assert.deepEqual(after[field], before[field], `${file}: ${field} changed`);
  }
  console.log(`Matched ${file}`);
}
