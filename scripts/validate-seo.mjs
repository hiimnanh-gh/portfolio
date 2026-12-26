import assert from "node:assert/strict";
import fs from "node:fs";
import { htmlFile, paths, sitemap } from "./portfolio-seo.mjs";
import { IDENTITY } from "../src/content/index.js";
import { resolveRouteMetadata } from "../src/app/routes/routeMetadata.js";

const read = file => fs.readFileSync("dist/" + file, "utf8");
const image = fs.readFileSync("dist/share-v2.png");
assert.equal(image.subarray(0, 8).toString("hex"), "89504e470d0a1a0a");
assert.deepEqual([image.readUInt32BE(16), image.readUInt32BE(20)], [1200, 630]);
assert.equal(read("sitemap.xml"), sitemap);
assert.equal(fs.readFileSync("public/sitemap.xml", "utf8").replaceAll("\r\n", "\n"), sitemap,
  "Refresh the development sitemap from dist/sitemap.xml");
const config = JSON.parse(fs.readFileSync("vercel.json", "utf8"));
assert.equal(config.cleanUrls, true);
assert.equal(config.trailingSlash, false);
assert.ok(read("robots.txt").includes(IDENTITY.siteUrl + "sitemap.xml"));
assert.equal(new Set(paths).size, paths.length);
const titles = new Set();
for (const route of paths) {
  const html = read(htmlFile(route));
  const { title, description, canonicalUrl } = resolveRouteMetadata({ pathname: route });
  const decode = text => text.replaceAll("&quot;", '"').replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">").replaceAll("&amp;", "&");
  const single = regex => {
    const matches = [...html.matchAll(regex)];
    assert.equal(matches.length, 1, route + " " + regex);
    return decode(matches[0][1]);
  };
  const tag = key => single(new RegExp('<meta [^>]*(?:name|property)="' + key + '" content="([^"]*)"', 'g'));
  assert.equal(single(/<title>(.*?)<\/title>/g), title);
  assert.equal(single(/<link [^>]*rel="canonical" href="([^"]+)"/g), new URL(route, IDENTITY.siteUrl).href);
  assert.equal(tag("robots"), "index, follow");
  assert.equal(tag("description"), description);
  assert.equal(tag("og:url"), canonicalUrl);
  assert.equal(tag("twitter:card"), "summary_large_image");
  for (const prefix of ["og:", "twitter:"]) {
    assert.equal(tag(prefix + "title"), title);
    assert.equal(tag(prefix + "description"), description);
    assert.equal(tag(prefix + "image"), IDENTITY.siteUrl + "share-v2.png");
  }
  const graph = JSON.parse(single(/<script [^>]*type="application\/ld\+json">(.*?)<\/script>/g))["@graph"];
  assert.equal(graph[0].name, IDENTITY.fullName);
  assert.equal(graph[2].url, canonicalUrl);
  assert.ok(html.includes("<noscript>"));
  assert.ok(!titles.has(title), route);
  titles.add(title);
}
assert.match(read("404.html"), /name="robots" content="noindex, follow"/);
assert.doesNotMatch(read("404.html"), /rel="canonical"|og:url|application\/ld\+json/);
assert.ok(!fs.existsSync("dist/Nguyen_Anh_CV.pdf"));
console.log("SEO passed for " + paths.length + " public pages, sitemap, share image and 404.");
