import assert from "node:assert/strict";
import fs from "node:fs";
import { preview } from "vite";
import { htmlFile, paths } from "./portfolio-seo.mjs";

// Start an isolated loopback preview so an old dev server cannot pass the gate.
const server = await preview({ preview: { host: "127.0.0.1", port: 0, open: false } });
try {
  const base = "http://127.0.0.1:" + server.httpServer.address().port;
  async function check(url, file, mime, status = 200) {
    const response = await fetch(base + url, {
      redirect: "manual", headers: { Accept: "text/html,*/*" }, signal: AbortSignal.timeout(5000),
    });
    assert.equal(response.status, status, url);
    const bytes = Buffer.from(await response.arrayBuffer());
    if (file) {
      assert.match(response.headers.get("content-type") ?? "", mime, url);
      assert.ok(bytes.equals(fs.readFileSync("dist/" + file)), "Stale or incorrect response for " + url);
    }
  }

  for (const route of paths) await check(route, htmlFile(route), /^text\/html/);
  await check("/development?category=web", "development.html", /^text\/html/);
  await check("/unknown-page", "404.html", /^text\/html/, 404);
  await check("/projects/unknown-project", "404.html", /^text\/html/, 404);
  await check("/assets/missing.js", null, null, 404);
  await check("/Nguyen_Anh_CV.pdf", null, null, 404);
  await check("/sitemap.xml", "sitemap.xml", /xml/);
  await check("/robots.txt", "robots.txt", /^text\/plain/);
  await check("/share-v2.png", "share-v2.png", /^image\/png/);
  await check("/favicon.svg?v=4", "favicon.svg", /^image\/svg/);

  const assets = fs.readdirSync("dist/assets");
  for (const name of assets) {
    const mime = name.endsWith(".js") ? /javascript/ : name.endsWith(".css") ? /^text\/css/ : /.+/;
    await check("/assets/" + name, "assets/" + name, mime);
  }
  console.log(`Preview passed: ${paths.length} routes, ${assets.length} assets, query, public files and 404s.`);
} finally {
  await server.close();
}
